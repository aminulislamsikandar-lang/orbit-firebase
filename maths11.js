// Class 11 Mathematics (NCERT, English medium). Question ids start with m11c<chapter>-. Ready answers: public/solutions/m11c<chapter>.js.
// Exercise questions are written in our own words; numbers match the NCERT book.
const Q = (id, no, label, text, extra = {}) => ({ id, no, label, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });

module.exports = {
  id: 'c11-maths',
  subject: 'Mathematics',
  class: 11,
  chapters: [
    {
      no: 1, title: 'Sets', kind: 'Chapter 1',
      context: "Class 11 Mathematics (NCERT) Chapter 1, Sets. A set is a well-defined collection. Roster and set-builder form; empty, finite, infinite and equal sets; subsets and proper subsets; a set of n elements has 2^n subsets; intervals (a,b), [a,b], [a,b), (a,b]; universal set; Venn diagrams; union, intersection, difference A-B, complement A'; De Morgan laws (A∪B)' = A'∩B' and (A∩B)' = A'∪B'; distributive laws. N, Z, Q, R, irrationals T.",
      sections: [
        sec("Exercise 1.1", 'sets class 11 maths exercise 1.1', [
          Q("m11c1-1-1", 1, "1.1 Q1", "Which of these collections are sets? Give reasons.", {"parts":["(i) Months of a year whose names begin with J","(ii) Ten most talented writers of India","(iii) A team of eleven best cricket batsmen of the world","(iv) All boys in your class","(v) All natural numbers less than 100","(vi) Novels written by Munshi Prem Chand","(vii) All even integers","(viii) Questions in this chapter","(ix) Most dangerous animals of the world"]}),
          Q("m11c1-1-2", 2, "1.1 Q2", "A = {1, 2, 3, 4, 5, 6}. Fill in each blank with ∈ or ∉: (i) 5 … A (ii) 8 … A (iii) 0 … A (iv) 4 … A (v) 2 … A (vi) 10 … A"),
          Q("m11c1-1-3", 3, "1.1 Q3", "Write these sets in roster form.", {"parts":["(i) A = {x : x is an integer and –3 ≤ x < 7}","(ii) B = {x : x is a natural number less than 6}","(iii) C = {x : x is a two-digit natural number whose digits add up to 8}","(iv) D = {x : x is a prime number which is a divisor of 60}","(v) E = the set of all letters in the word TRIGONOMETRY","(vi) F = the set of all letters in the word BETTER"]}),
          Q("m11c1-1-4", 4, "1.1 Q4", "Write these sets in set-builder form.", {"parts":["(i) {3, 6, 9, 12}","(ii) {2, 4, 8, 16, 32}","(iii) {5, 25, 125, 625}","(iv) {2, 4, 6, ...}","(v) {1, 4, 9, ..., 100}"]}),
          Q("m11c1-1-5", 5, "1.1 Q5", "List all the elements of these sets.", {"parts":["(i) A = {x : x is an odd natural number}","(ii) B = {x : x is an integer, –1/2 < x < 9/2}","(iii) C = {x : x is an integer, x² ≤ 4}","(iv) D = {x : x is a letter in the word \"LOYAL\"}","(v) E = {x : x is a month of a year not having 31 days}","(vi) F = {x : x is a consonant in the English alphabet which comes before k}"]}),
          Q("m11c1-1-6", 6, "1.1 Q6", "Match each set in roster form with the same set in set-builder form. (i) {1, 2, 3, 6} (ii) {2, 3} (iii) {M, A, T, H, E, I, C, S} (iv) {1, 3, 5, 7, 9} — (a) {x : x is a prime number and a divisor of 6} (b) {x : x is an odd natural number less than 10} (c) {x : x is a natural number and divisor of 6} (d) {x : x is a letter of the word MATHEMATICS}")
        ]),
        sec("Exercise 1.2", 'sets class 11 maths exercise 1.2', [
          Q("m11c1-2-1", 1, "1.2 Q1", "Which of these are examples of the null set?", {"parts":["(i) Set of odd natural numbers divisible by 2","(ii) Set of even prime numbers","(iii) {x : x is a natural number, x < 5 and x > 7}","(iv) {y : y is a point common to any two parallel lines}"]}),
          Q("m11c1-2-2", 2, "1.2 Q2", "Which of these sets are finite and which are infinite?", {"parts":["(i) The set of months of a year","(ii) {1, 2, 3, ...}","(iii) {1, 2, 3, ..., 99, 100}","(iv) The set of positive integers greater than 100","(v) The set of prime numbers less than 99"]}),
          Q("m11c1-2-3", 3, "1.2 Q3", "State whether each set is finite or infinite.", {"parts":["(i) The set of lines parallel to the x-axis","(ii) The set of letters in the English alphabet","(iii) The set of numbers which are multiples of 5","(iv) The set of animals living on the earth","(v) The set of circles passing through the origin (0, 0)"]}),
          Q("m11c1-2-4", 4, "1.2 Q4", "In each case, state whether A = B or not.", {"parts":["(i) A = {a, b, c, d}, B = {d, c, b, a}","(ii) A = {4, 8, 12, 16}, B = {8, 4, 16, 18}","(iii) A = {2, 4, 6, 8, 10}, B = {x : x is a positive even integer and x ≤ 10}","(iv) A = {x : x is a multiple of 10}, B = {10, 15, 20, 25, 30, ...}"]}),
          Q("m11c1-2-5", 5, "1.2 Q5", "Are the sets in each pair equal? Give reasons.", {"parts":["(i) A = {2, 3}, B = {x : x is a solution of x² + 5x + 6 = 0}","(ii) A = {x : x is a letter in the word FOLLOW}, B = {y : y is a letter in the word WOLF}"]}),
          Q("m11c1-2-6", 6, "1.2 Q6", "Pick out the equal sets: A = {2, 4, 8, 12}, B = {1, 2, 3, 4}, C = {4, 8, 12, 14}, D = {3, 1, 4, 2}, E = {–1, 1}, F = {0, a}, G = {1, –1}, H = {0, 1}")
        ]),
        sec("Exercise 1.3", 'sets class 11 maths exercise 1.3', [
          Q("m11c1-3-1", 1, "1.3 Q1", "Make correct statements by filling in ⊂ or ⊄.", {"parts":["(i) {2, 3, 4} … {1, 2, 3, 4, 5}","(ii) {a, b, c} … {b, c, d}","(iii) {x : x is a student of Class XI of your school} … {x : x is a student of your school}","(iv) {x : x is a circle in the plane} … {x : x is a circle in the same plane with radius 1 unit}","(v) {x : x is a triangle in a plane} … {x : x is a rectangle in the plane}","(vi) {x : x is an equilateral triangle in a plane} … {x : x is a triangle in the same plane}","(vii) {x : x is an even natural number} … {x : x is an integer}"]}),
          Q("m11c1-3-2", 2, "1.3 Q2", "Are these statements true or false?", {"parts":["(i) {a, b} ⊄ {b, c, a}","(ii) {a, e} ⊂ {x : x is a vowel in the English alphabet}","(iii) {1, 2, 3} ⊂ {1, 3, 5}","(iv) {a} ⊂ {a, b, c}","(v) {a} ∈ {a, b, c}","(vi) {x : x is an even natural number less than 6} ⊂ {x : x is a natural number which divides 36}"]}),
          Q("m11c1-3-3", 3, "1.3 Q3", "A = {1, 2, {3, 4}, 5}. Which of these statements are incorrect, and why? (i) {3, 4} ⊂ A (ii) {3, 4} ∈ A (iii) { {3, 4} } ⊂ A (iv) 1 ∈ A (v) 1 ⊂ A (vi) {1, 2, 5} ⊂ A (vii) {1, 2, 5} ∈ A (viii) {1, 2, 3} ⊂ A (ix) φ ∈ A (x) φ ⊂ A (xi) {φ} ⊂ A"),
          Q("m11c1-3-4", 4, "1.3 Q4", "Write all the subsets of these sets.", {"parts":["(i) {a}","(ii) {a, b}","(iii) {1, 2, 3}","(iv) φ"]}),
          Q("m11c1-3-5", 5, "1.3 Q5", "Write these sets as intervals.", {"parts":["(i) {x : x ∈ R, –4 < x ≤ 6}","(ii) {x : x ∈ R, –12 < x < –10}","(iii) {x : x ∈ R, 0 ≤ x < 7}","(iv) {x : x ∈ R, 3 ≤ x ≤ 4}"]}),
          Q("m11c1-3-6", 6, "1.3 Q6", "Write these intervals in set-builder form.", {"parts":["(i) (–3, 0)","(ii) [6, 12]","(iii) (6, 12]","(iv) [–23, 5)"]}),
          Q("m11c1-3-7", 7, "1.3 Q7", "Which universal set would you suggest for each of these?", {"parts":["(i) The set of right triangles","(ii) The set of isosceles triangles"]}),
          Q("m11c1-3-8", 8, "1.3 Q8", "A = {1, 3, 5}, B = {2, 4, 6}, C = {0, 2, 4, 6, 8}. Which of these can be a universal set for all three? (i) {0, 1, 2, 3, 4, 5, 6} (ii) φ (iii) {0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10} (iv) {1, 2, 3, 4, 5, 6, 7, 8}")
        ]),
        sec("Exercise 1.4", 'sets class 11 maths exercise 1.4', [
          Q("m11c1-4-1", 1, "1.4 Q1", "Find the union of each pair of sets.", {"parts":["(i) X = {1, 3, 5}, Y = {1, 2, 3}","(ii) A = {a, e, i, o, u}, B = {a, b, c}","(iii) A = {x : x is a natural number and multiple of 3}, B = {x : x is a natural number less than 6}","(iv) A = {x : x is a natural number, 1 < x ≤ 6}, B = {x : x is a natural number, 6 < x < 10}","(v) A = {1, 2, 3}, B = φ"]}),
          Q("m11c1-4-2", 2, "1.4 Q2", "A = {a, b}, B = {a, b, c}. Is A ⊂ B? What is A ∪ B?"),
          Q("m11c1-4-3", 3, "1.4 Q3", "If A ⊂ B, what is A ∪ B?"),
          Q("m11c1-4-4", 4, "1.4 Q4", "A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, C = {5, 6, 7, 8}, D = {7, 8, 9, 10}. Find: (i) A ∪ B (ii) A ∪ C (iii) B ∪ C (iv) B ∪ D (v) A ∪ B ∪ C (vi) A ∪ B ∪ D (vii) B ∪ C ∪ D"),
          Q("m11c1-4-5", 5, "1.4 Q5", "Find the intersection of each pair of sets given in Question 1 of this exercise."),
          Q("m11c1-4-6", 6, "1.4 Q6", "A = {3, 5, 7, 9, 11}, B = {7, 9, 11, 13}, C = {11, 13, 15}, D = {15, 17}. Find: (i) A ∩ B (ii) B ∩ C (iii) A ∩ C ∩ D (iv) A ∩ C (v) B ∩ D (vi) A ∩ (B ∪ C) (vii) A ∩ D (viii) A ∩ (B ∪ D) (ix) (A ∩ B) ∩ (B ∪ C) (x) (A ∪ D) ∩ (B ∪ C)"),
          Q("m11c1-4-7", 7, "1.4 Q7", "A = {x : x is a natural number}, B = {x : x is an even natural number}, C = {x : x is an odd natural number}, D = {x : x is a prime number}. Find: (i) A ∩ B (ii) A ∩ C (iii) A ∩ D (iv) B ∩ C (v) B ∩ D (vi) C ∩ D"),
          Q("m11c1-4-8", 8, "1.4 Q8", "Which of these pairs of sets are disjoint? (i) {1, 2, 3, 4} and {x : x is a natural number, 4 ≤ x ≤ 6} (ii) {a, e, i, o, u} and {c, d, e, f} (iii) {x : x is an even integer} and {x : x is an odd integer}"),
          Q("m11c1-4-9", 9, "1.4 Q9", "A = {3, 6, 9, 12, 15, 18, 21}, B = {4, 8, 12, 16, 20}, C = {2, 4, 6, 8, 10, 12, 14, 16}, D = {5, 10, 15, 20}. Find: (i) A – B (ii) A – C (iii) A – D (iv) B – A (v) C – A (vi) D – A (vii) B – C (viii) B – D (ix) C – B (x) D – B (xi) C – D (xii) D – C"),
          Q("m11c1-4-10", 10, "1.4 Q10", "X = {a, b, c, d}, Y = {f, b, d, g}. Find: (i) X – Y (ii) Y – X (iii) X ∩ Y"),
          Q("m11c1-4-11", 11, "1.4 Q11", "R is the set of real numbers and Q is the set of rational numbers. What is R – Q?"),
          Q("m11c1-4-12", 12, "1.4 Q12", "State true or false, with a reason.", {"parts":["(i) {2, 3, 4, 5} and {3, 6} are disjoint sets.","(ii) {a, e, i, o, u} and {a, b, c, d} are disjoint sets.","(iii) {2, 6, 10, 14} and {3, 7, 11, 15} are disjoint sets.","(iv) {2, 6, 10} and {3, 7, 11} are disjoint sets."]})
        ]),
        sec("Exercise 1.5", 'sets class 11 maths exercise 1.5', [
          Q("m11c1-5-1", 1, "1.5 Q1", "U = {1, 2, 3, 4, 5, 6, 7, 8, 9}, A = {1, 2, 3, 4}, B = {2, 4, 6, 8}, C = {3, 4, 5, 6}. Find: (i) A′ (ii) B′ (iii) (A ∪ C)′ (iv) (A ∪ B)′ (v) (A′)′ (vi) (B – C)′"),
          Q("m11c1-5-2", 2, "1.5 Q2", "U = {a, b, c, d, e, f, g, h}. Find the complements of: (i) A = {a, b, c} (ii) B = {d, e, f, g} (iii) C = {a, c, e, g} (iv) D = {f, g, h, a}"),
          Q("m11c1-5-3", 3, "1.5 Q3", "Taking the set of natural numbers as the universal set, write the complements of these sets.", {"parts":["(i) {x : x is an even natural number}","(ii) {x : x is an odd natural number}","(iii) {x : x is a positive multiple of 3}","(iv) {x : x is a prime number}","(v) {x : x is a natural number divisible by 3 and 5}","(vi) {x : x is a perfect square}","(vii) {x : x is a perfect cube}","(viii) {x : x + 5 = 8}","(ix) {x : 2x + 5 = 9}","(x) {x : x ≥ 7}","(xi) {x : x ∈ N and 2x + 1 > 10}"]}),
          Q("m11c1-5-4", 4, "1.5 Q4", "U = {1, 2, 3, 4, 5, 6, 7, 8, 9}, A = {2, 4, 6, 8}, B = {2, 3, 5, 7}. Verify De Morgan's laws.", {"parts":["(i) (A ∪ B)′ = A′ ∩ B′","(ii) (A ∩ B)′ = A′ ∪ B′"]}),
          Q("m11c1-5-5", 5, "1.5 Q5", "Draw a Venn diagram for each: (i) (A ∪ B)′ (ii) A′ ∩ B′ (iii) (A ∩ B)′ (iv) A′ ∪ B′", {"parts":["(i) (A ∪ B)′","(ii) A′ ∩ B′","(iii) (A ∩ B)′","(iv) A′ ∪ B′"],"fig":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"280\" height=\"170\" viewBox=\"0 0 280 170\" role=\"img\" aria-label=\"Universal set U with two overlapping sets A and B\" font-family=\"Arial, sans-serif\"><rect width=\"280\" height=\"170\" fill=\"#fff\"/><rect x=\"4\" y=\"4\" width=\"272\" height=\"162\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"2\"/><circle cx=\"110\" cy=\"90\" r=\"55\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"2\"/><circle cx=\"170\" cy=\"90\" r=\"55\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"2\"/><text x=\"18\" y=\"24\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\">U</text><text x=\"75\" y=\"40\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\">A</text><text x=\"205\" y=\"40\" font-size=\"15\" text-anchor=\"middle\" fill=\"#111\">B</text></svg>","figPub":true}),
          Q("m11c1-5-6", 6, "1.5 Q6", "U is the set of all triangles in a plane and A is the set of all triangles with at least one angle different from 60°. What is A′?"),
          Q("m11c1-5-7", 7, "1.5 Q7", "Fill in the blanks: (i) A ∪ A′ = … (ii) φ′ ∩ A = … (iii) A ∩ A′ = … (iv) U′ ∩ A = …")
        ]),
        sec("Miscellaneous Exercise", 'sets class 11 maths miscellaneous exercise', [
          Q("m11c1-m-1", 1, "M.1", "A = {x : x ∈ R and x² – 8x + 12 = 0}, B = {2, 4, 6}, C = {2, 4, 6, 8, ...}, D = {6}. Which of these sets are subsets of one another?"),
          Q("m11c1-m-2", 2, "M.2", "State true or false. If true, prove it; if false, give an example.", {"parts":["(i) If x ∈ A and A ∈ B, then x ∈ B","(ii) If A ⊂ B and B ∈ C, then A ∈ C","(iii) If A ⊂ B and B ⊂ C, then A ⊂ C","(iv) If A ⊄ B and B ⊄ C, then A ⊄ C","(v) If x ∈ A and A ⊄ B, then x ∈ B","(vi) If A ⊂ B and x ∉ B, then x ∉ A"]}),
          Q("m11c1-m-3", 3, "M.3", "A ∪ B = A ∪ C and A ∩ B = A ∩ C. Show that B = C."),
          Q("m11c1-m-4", 4, "M.4", "Show that these four conditions are equivalent: (i) A ⊂ B (ii) A – B = φ (iii) A ∪ B = B (iv) A ∩ B = A"),
          Q("m11c1-m-5", 5, "M.5", "Show that if A ⊂ B, then C – B ⊂ C – A."),
          Q("m11c1-m-6", 6, "M.6", "Show that for any sets A and B, A = (A ∩ B) ∪ (A – B) and A ∪ (B – A) = A ∪ B."),
          Q("m11c1-m-7", 7, "M.7", "Using properties of sets, show that (i) A ∪ (A ∩ B) = A (ii) A ∩ (A ∪ B) = A."),
          Q("m11c1-m-8", 8, "M.8", "Show that A ∩ B = A ∩ C does not necessarily mean B = C."),
          Q("m11c1-m-9", 9, "M.9", "A and B are sets. For some set X, A ∩ X = B ∩ X = φ and A ∪ X = B ∪ X. Show that A = B."),
          Q("m11c1-m-10", 10, "M.10", "Find sets A, B and C such that A ∩ B, B ∩ C and A ∩ C are non-empty but A ∩ B ∩ C = φ.")
        ])
      ]
    },
    {
      no: 2, title: "Relations and Functions", kind: 'Chapter 2',
      context: "Class 11 Mathematics (NCERT) Chapter 2, Relations and Functions. Ordered pairs are equal when corresponding elements are equal. A×B = {(a,b): a∈A, b∈B}, n(A×B) = pq. A relation from A to B is a subset of A×B; there are 2^(pq) relations. Domain, codomain, range. A function gives every element of A exactly one image in B. Real functions: identity, constant, polynomial, rational, modulus, signum, greatest integer; sum, difference, product and quotient of functions; graphs.",
      sections: [
        sec("Exercise 2.1", "relations and functions class 11 maths exercise 2.1", [
          Q("m11c2-1-1", 1, "2.1 Q1", "If (x/3 + 1, y – 2/3) = (5/3, 1/3), find the values of x and y."),
          Q("m11c2-1-2", 2, "2.1 Q2", "Set A has 3 elements and B = {3, 4, 5}. Find the number of elements in A × B."),
          Q("m11c2-1-3", 3, "2.1 Q3", "If G = {7, 8} and H = {5, 4, 2}, find G × H and H × G."),
          Q("m11c2-1-4", 4, "2.1 Q4", "State whether each statement is true or false. Correct the false ones.", {"parts":["(i) If P = {m, n} and Q = {n, m}, then P × Q = {(m, n), (n, m)}.","(ii) If A and B are non-empty sets, then A × B is a non-empty set of ordered pairs (x, y) with x ∈ A and y ∈ B.","(iii) If A = {1, 2}, B = {3, 4}, then A × (B ∩ φ) = φ."]}),
          Q("m11c2-1-5", 5, "2.1 Q5", "If A = {–1, 1}, find A × A × A."),
          Q("m11c2-1-6", 6, "2.1 Q6", "If A × B = {(a, x), (a, y), (b, x), (b, y)}, find A and B."),
          Q("m11c2-1-7", 7, "2.1 Q7", "Let A = {1, 2}, B = {1, 2, 3, 4}, C = {5, 6} and D = {5, 6, 7, 8}. Verify these results.", {"parts":["(i) A × (B ∩ C) = (A × B) ∩ (A × C)","(ii) A × C is a subset of B × D."]}),
          Q("m11c2-1-8", 8, "2.1 Q8", "Let A = {1, 2} and B = {3, 4}. Write A × B. How many subsets will A × B have? List them."),
          Q("m11c2-1-9", 9, "2.1 Q9", "n(A) = 3 and n(B) = 2. If (x, 1), (y, 2), (z, 1) are in A × B, where x, y, z are distinct, find A and B."),
          Q("m11c2-1-10", 10, "2.1 Q10", "A × A has 9 elements, two of which are (–1, 0) and (0, 1). Find A and the remaining elements of A × A.")
        ]),
        sec("Exercise 2.2", "relations and functions class 11 maths exercise 2.2", [
          Q("m11c2-2-1", 1, "2.2 Q1", "Let A = {1, 2, 3, ..., 14}. A relation R from A to A is R = {(x, y) : 3x – y = 0, x, y ∈ A}. Write its domain, codomain and range."),
          Q("m11c2-2-2", 2, "2.2 Q2", "R = {(x, y) : y = x + 5, x is a natural number less than 4; x, y ∈ N} is a relation on N. Write it in roster form and give its domain and range."),
          Q("m11c2-2-3", 3, "2.2 Q3", "A = {1, 2, 3, 5} and B = {4, 6, 9}. R = {(x, y) : the difference between x and y is odd; x ∈ A, y ∈ B}. Write R in roster form."),
          Q("m11c2-2-4", 4, "2.2 Q4", "The figure shows a relation between the sets P and Q. Write it (i) in set-builder form (ii) in roster form. What are its domain and range?", {"fig":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"280\" height=\"130\" viewBox=\"0 0 280 130\" role=\"img\" aria-label=\"Arrow diagram from P to Q\" font-family=\"Arial, sans-serif\"><rect width=\"280\" height=\"130\" fill=\"#fff\"/><ellipse cx=\"70\" cy=\"76\" rx=\"40\" ry=\"52\" fill=\"#e6f5ee\" stroke=\"#1d2b24\" stroke-width=\"1.5\"/><ellipse cx=\"210\" cy=\"76\" rx=\"40\" ry=\"52\" fill=\"#e6f5ee\" stroke=\"#1d2b24\" stroke-width=\"1.5\"/><text x=\"70\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">P</text><text x=\"210\" y=\"16\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">Q</text><line x1=\"82\" y1=\"45.3\" x2=\"196\" y2=\"45.3\" stroke=\"#14774a\" stroke-width=\"1.5\"/><polygon points=\"196,45.3 188.8,48.7 188.8,41.9\" fill=\"#14774a\"/><line x1=\"82\" y1=\"76\" x2=\"196\" y2=\"76\" stroke=\"#14774a\" stroke-width=\"1.5\"/><polygon points=\"196,76 188.8,79.4 188.8,72.6\" fill=\"#14774a\"/><line x1=\"82\" y1=\"106.7\" x2=\"196\" y2=\"106.7\" stroke=\"#14774a\" stroke-width=\"1.5\"/><polygon points=\"196,106.7 188.8,110.1 188.8,103.3\" fill=\"#14774a\"/><text x=\"68\" y=\"49.3\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">5</text><text x=\"68\" y=\"80\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">6</text><text x=\"68\" y=\"110.7\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">7</text><text x=\"214\" y=\"49.3\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">3</text><text x=\"214\" y=\"80\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">4</text><text x=\"214\" y=\"110.7\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">5</text></svg>","figPub":true}),
          Q("m11c2-2-5", 5, "2.2 Q5", "Let A = {1, 2, 3, 4, 6} and R = {(a, b) : a, b ∈ A, b is exactly divisible by a}.", {"parts":["(i) Write R in roster form.","(ii) Find the domain of R.","(iii) Find the range of R."]}),
          Q("m11c2-2-6", 6, "2.2 Q6", "Find the domain and range of R = {(x, x + 5) : x ∈ {0, 1, 2, 3, 4, 5} }."),
          Q("m11c2-2-7", 7, "2.2 Q7", "Write R = {(x, x³) : x is a prime number less than 10} in roster form."),
          Q("m11c2-2-8", 8, "2.2 Q8", "Let A = {x, y, z} and B = {1, 2}. Find the number of relations from A to B."),
          Q("m11c2-2-9", 9, "2.2 Q9", "R = {(a, b) : a, b ∈ Z, a – b is an integer} is a relation on Z. Find its domain and range.")
        ]),
        sec("Exercise 2.3", "relations and functions class 11 maths exercise 2.3", [
          Q("m11c2-3-1", 1, "2.3 Q1", "Which of these relations are functions? Give reasons. For each function, find its domain and range.", {"parts":["(i) {(2, 1), (5, 1), (8, 1), (11, 1), (14, 1), (17, 1)}","(ii) {(2, 1), (4, 2), (6, 3), (8, 4), (10, 5), (12, 6), (14, 7)}","(iii) {(1, 3), (1, 5), (2, 5)}"]}),
          Q("m11c2-3-2", 2, "2.3 Q2", "Find the domain and range of these real functions.", {"parts":["(i) f(x) = –|x|","(ii) f(x) = √(9 – x²)"]}),
          Q("m11c2-3-3", 3, "2.3 Q3", "For f(x) = 2x – 5, write the values of the following.", {"parts":["(i) f(0)","(ii) f(7)","(iii) f(–3)"]}),
          Q("m11c2-3-4", 4, "2.3 Q4", "The function t(C) = 9C/5 + 32 changes degrees Celsius into degrees Fahrenheit. Find the following.", {"parts":["(i) t(0)","(ii) t(28)","(iii) t(–10)","(iv) the value of C when t(C) = 212"]}),
          Q("m11c2-3-5", 5, "2.3 Q5", "Find the range of each function.", {"parts":["(i) f(x) = 2 – 3x, x ∈ R, x > 0","(ii) f(x) = x² + 2, x is a real number","(iii) f(x) = x, x is a real number"]})
        ]),
        sec("Miscellaneous Exercise", "relations and functions class 11 maths miscellaneous exercise", [
          Q("m11c2-m-1", 1, "M.1", "f(x) = x² for 0 ≤ x ≤ 3 and 3x for 3 ≤ x ≤ 10. g(x) = x² for 0 ≤ x ≤ 2 and 3x for 2 ≤ x ≤ 10. Show that f is a function and g is not."),
          Q("m11c2-m-2", 2, "M.2", "If f(x) = x², find (f(1.1) – f(1)) / (1.1 – 1)."),
          Q("m11c2-m-3", 3, "M.3", "Find the domain of f(x) = (x² + 2x + 1) / (x² – 8x + 12)."),
          Q("m11c2-m-4", 4, "M.4", "Find the domain and range of f(x) = √(x – 1)."),
          Q("m11c2-m-5", 5, "M.5", "Find the domain and range of f(x) = |x – 1|."),
          Q("m11c2-m-6", 6, "M.6", "Let f = {(x, x²/(1 + x²)) : x ∈ R} be a function from R to R. Find the range of f."),
          Q("m11c2-m-7", 7, "M.7", "f, g : R → R are defined by f(x) = x + 1 and g(x) = 2x – 3. Find f + g, f – g and f/g."),
          Q("m11c2-m-8", 8, "M.8", "f = {(1, 1), (2, 3), (0, –1), (–1, –3)} is a function from Z to Z given by f(x) = ax + b, where a, b are integers. Find a and b."),
          Q("m11c2-m-9", 9, "M.9", "R = {(a, b) : a, b ∈ N and a = b²} is a relation on N. Are these true? Give reasons.", {"parts":["(i) (a, a) ∈ R for all a ∈ N","(ii) (a, b) ∈ R implies (b, a) ∈ R","(iii) (a, b) ∈ R and (b, c) ∈ R implies (a, c) ∈ R"]}),
          Q("m11c2-m-10", 10, "M.10", "A = {1, 2, 3, 4}, B = {1, 5, 9, 11, 15, 16} and f = {(1, 5), (2, 9), (3, 1), (4, 5), (2, 11)}. Are these true? Give reasons. (i) f is a relation from A to B (ii) f is a function from A to B"),
          Q("m11c2-m-11", 11, "M.11", "f = {(ab, a + b) : a, b ∈ Z} is a subset of Z × Z. Is f a function from Z to Z? Give a reason."),
          Q("m11c2-m-12", 12, "M.12", "Let A = {9, 10, 11, 12, 13} and f : A → N be defined by f(n) = the highest prime factor of n. Find the range of f.")
        ])
      ]
    },
    {
      no: 3, title: "Trigonometric Functions", kind: 'Chapter 3',
      context: "Class 11 Mathematics (NCERT) Chapter 3, Trigonometric Functions. Angles in degrees and radians: π radian = 180°, l = rθ. Unit circle definitions of sin, cos, tan; signs in quadrants; periodicity; domain and range. Identities: cos(x±y), sin(x±y), tan(x±y), cot(x±y), double and triple angle formulas, sum to product and product to sum formulas, half angle values.",
      sections: [
        sec("Exercise 3.1", "trigonometric functions class 11 maths exercise 3.1", [
          Q("m11c3-1-1", 1, "3.1 Q1", "Find the radian measure of each of these angles.", {"parts":["(i) 25°","(ii) –47° 30′","(iii) 240°","(iv) 520°"]}),
          Q("m11c3-1-2", 2, "3.1 Q2", "Find the degree measure of each of these radian measures. (Use π = 22/7.)", {"parts":["(i) 11/16","(ii) –4","(iii) 5π/3","(iv) 7π/6"]}),
          Q("m11c3-1-3", 3, "3.1 Q3", "A wheel makes 360 revolutions in one minute. Through how many radians does it turn in one second?"),
          Q("m11c3-1-4", 4, "3.1 Q4", "Find the degree measure of the angle subtended at the centre of a circle of radius 100 cm by an arc of length 22 cm. (Use π = 22/7.)", {"fig":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"215\" viewBox=\"0 0 240 215\" role=\"img\" aria-label=\"Circle with centre O and arc AB\" font-family=\"Arial, sans-serif\"><rect width=\"240\" height=\"215\" fill=\"#fff\"/><circle cx=\"120\" cy=\"110\" r=\"80\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"110\" x2=\"160\" y2=\"40.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"110\" x2=\"99.3\" y2=\"32.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><path d=\"M160,40.7 A80 80 0 0 0 99.3,32.7\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"4\"/><path d=\"M129,94.4 A18 18 0 0 0 115.3,92.6\" fill=\"none\" stroke=\"#b3541e\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"110\" r=\"3.5\" fill=\"#1d2b24\"/><text x=\"120\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">O</text><text x=\"167\" y=\"28.6\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">A</text><text x=\"95.7\" y=\"19.2\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">B</text><text x=\"124.7\" y=\"74.3\" font-size=\"13\" text-anchor=\"middle\" fill=\"#b3541e\">θ</text><text x=\"132.5\" y=\"14.8\" font-size=\"13\" text-anchor=\"middle\" fill=\"#14774a\">22 cm</text><text x=\"162\" y=\"81.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#111\">100 cm</text></svg>","figPub":true}),
          Q("m11c3-1-5", 5, "3.1 Q5", "In a circle of diameter 40 cm, a chord is 20 cm long. Find the length of the minor arc of the chord.", {"fig":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"215\" viewBox=\"0 0 240 215\" role=\"img\" aria-label=\"Circle with centre O and arc AB\" font-family=\"Arial, sans-serif\"><rect width=\"240\" height=\"215\" fill=\"#fff\"/><circle cx=\"120\" cy=\"110\" r=\"80\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"110\" x2=\"160\" y2=\"40.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"110\" x2=\"80\" y2=\"40.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><path d=\"M160,40.7 A80 80 0 0 0 80,40.7\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"4\"/><path d=\"M129,94.4 A18 18 0 0 0 111,94.4\" fill=\"none\" stroke=\"#b3541e\" stroke-width=\"2\"/><circle cx=\"120\" cy=\"110\" r=\"3.5\" fill=\"#1d2b24\"/><text x=\"120\" y=\"128\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">O</text><text x=\"167\" y=\"28.6\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">A</text><text x=\"73\" y=\"28.6\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">B</text><text x=\"120\" y=\"74\" font-size=\"13\" text-anchor=\"middle\" fill=\"#b3541e\"></text><text x=\"120\" y=\"14\" font-size=\"13\" text-anchor=\"middle\" fill=\"#14774a\">?</text><text x=\"162\" y=\"81.4\" font-size=\"12\" text-anchor=\"middle\" fill=\"#111\">20 cm</text><line x1=\"160\" y1=\"40.7\" x2=\"80\" y2=\"40.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><text x=\"120\" y=\"54.7\" font-size=\"12\" text-anchor=\"middle\" fill=\"#111\">20 cm</text></svg>","figPub":true}),
          Q("m11c3-1-6", 6, "3.1 Q6", "In two circles, arcs of the same length subtend angles of 60° and 75° at the centres. Find the ratio of their radii.", {"fig":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"300\" height=\"170\" viewBox=\"0 0 300 170\" role=\"img\" aria-label=\"Two circles with arcs of equal length\" font-family=\"Arial, sans-serif\"><rect width=\"300\" height=\"170\" fill=\"#fff\"/><circle cx=\"75\" cy=\"90\" r=\"65\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"75\" y1=\"90\" x2=\"107.5\" y2=\"33.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"75\" y1=\"90\" x2=\"42.5\" y2=\"33.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><path d=\"M107.5,33.7 A65 65 0 0 0 42.5,33.7\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"4\"/><circle cx=\"75\" cy=\"90\" r=\"3.5\" fill=\"#1d2b24\"/><text x=\"75\" y=\"68\" font-size=\"12\" text-anchor=\"middle\" fill=\"#b3541e\">60°</text><text x=\"79\" y=\"110\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">r₁</text><text x=\"75\" y=\"18\" font-size=\"13\" text-anchor=\"middle\" fill=\"#14774a\">l</text><circle cx=\"220\" cy=\"90\" r=\"52\" fill=\"none\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"220\" y1=\"90\" x2=\"251.7\" y2=\"48.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"220\" y1=\"90\" x2=\"188.3\" y2=\"48.7\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><path d=\"M251.7,48.7 A52 52 0 0 0 188.3,48.7\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"4\"/><circle cx=\"220\" cy=\"90\" r=\"3.5\" fill=\"#1d2b24\"/><text x=\"220\" y=\"68\" font-size=\"12\" text-anchor=\"middle\" fill=\"#b3541e\">75°</text><text x=\"224\" y=\"110\" font-size=\"13\" text-anchor=\"middle\" fill=\"#111\">r₂</text><text x=\"220\" y=\"31\" font-size=\"13\" text-anchor=\"middle\" fill=\"#14774a\">l</text></svg>","figPub":true}),
          Q("m11c3-1-7", 7, "3.1 Q7", "A pendulum is 75 cm long. Find the angle in radians through which it swings if its tip describes an arc of the given length.", {"parts":["(i) 10 cm","(ii) 15 cm","(iii) 21 cm"],"fig":"<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"240\" height=\"215\" viewBox=\"0 0 240 215\" role=\"img\" aria-label=\"Pendulum swinging through an angle\" font-family=\"Arial, sans-serif\"><rect width=\"240\" height=\"215\" fill=\"#fff\"/><line x1=\"60\" y1=\"20\" x2=\"180\" y2=\"20\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"20\" x2=\"68.7\" y2=\"161\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><line x1=\"120\" y1=\"20\" x2=\"171.3\" y2=\"161\" stroke=\"#1d2b24\" stroke-width=\"1.8\"/><path d=\"M68.7,161 A150 150 0 0 0 171.3,161\" fill=\"none\" stroke=\"#14774a\" stroke-width=\"4\"/><path d=\"M108.4,51.9 A34 34 0 0 0 131.6,51.9\" fill=\"none\" stroke=\"#b3541e\" stroke-width=\"2\"/><circle cx=\"68.7\" cy=\"161\" r=\"3.5\" fill=\"#1d2b24\"/><circle cx=\"171.3\" cy=\"161\" r=\"3.5\" fill=\"#1d2b24\"/><text x=\"120\" y=\"68\" font-size=\"13\" text-anchor=\"middle\" fill=\"#b3541e\">θ</text><text x=\"120\" y=\"196\" font-size=\"13\" text-anchor=\"middle\" fill=\"#14774a\">arc l</text><text x=\"176\" y=\"100\" font-size=\"12\" text-anchor=\"middle\" fill=\"#111\">75 cm</text></svg>","figPub":true})
        ]),
        sec("Exercise 3.2", "trigonometric functions class 11 maths exercise 3.2", [
          Q("m11c3-2-1", 1, "3.2 Q1", "cos x = –1/2 and x lies in the third quadrant. Find the other five trigonometric functions."),
          Q("m11c3-2-2", 2, "3.2 Q2", "sin x = 3/5 and x lies in the second quadrant. Find the other five trigonometric functions."),
          Q("m11c3-2-3", 3, "3.2 Q3", "cot x = 3/4 and x lies in the third quadrant. Find the other five trigonometric functions."),
          Q("m11c3-2-4", 4, "3.2 Q4", "sec x = 13/5 and x lies in the fourth quadrant. Find the other five trigonometric functions."),
          Q("m11c3-2-5", 5, "3.2 Q5", "tan x = –5/12 and x lies in the second quadrant. Find the other five trigonometric functions."),
          Q("m11c3-2-6", 6, "3.2 Q6", "Find the value of sin 765°."),
          Q("m11c3-2-7", 7, "3.2 Q7", "Find the value of cosec (–1410°)."),
          Q("m11c3-2-8", 8, "3.2 Q8", "Find the value of tan (19π/3)."),
          Q("m11c3-2-9", 9, "3.2 Q9", "Find the value of sin (–11π/3)."),
          Q("m11c3-2-10", 10, "3.2 Q10", "Find the value of cot (–15π/4).")
        ]),
        sec("Exercise 3.3", "trigonometric functions class 11 maths exercise 3.3", [
          Q("m11c3-3-1", 1, "3.3 Q1", "Prove that sin²(π/6) + cos²(π/3) – tan²(π/4) = –1/2."),
          Q("m11c3-3-2", 2, "3.3 Q2", "Prove that 2 sin²(π/6) + cosec²(7π/6) cos²(π/3) = 3/2."),
          Q("m11c3-3-3", 3, "3.3 Q3", "Prove that cot²(π/6) + cosec(5π/6) + 3 tan²(π/6) = 6."),
          Q("m11c3-3-4", 4, "3.3 Q4", "Prove that 2 sin²(3π/4) + 2 cos²(π/4) + 2 sec²(π/3) = 10."),
          Q("m11c3-3-5", 5, "3.3 Q5", "Find the value of each of the following.", {"parts":["(i) sin 75°","(ii) tan 15°"]}),
          Q("m11c3-3-6", 6, "3.3 Q6", "Prove that cos(π/4 – x) cos(π/4 – y) – sin(π/4 – x) sin(π/4 – y) = sin(x + y)."),
          Q("m11c3-3-7", 7, "3.3 Q7", "Prove that tan(π/4 + x) / tan(π/4 – x) = ((1 + tan x) / (1 – tan x))²."),
          Q("m11c3-3-8", 8, "3.3 Q8", "Prove that cos(π + x) cos(–x) / [sin(π – x) cos(π/2 + x)] = cot²x."),
          Q("m11c3-3-9", 9, "3.3 Q9", "Prove that cos(3π/2 + x) cos(2π + x) [cot(3π/2 – x) + cot(2π + x)] = 1."),
          Q("m11c3-3-10", 10, "3.3 Q10", "Prove that sin(n + 1)x sin(n + 2)x + cos(n + 1)x cos(n + 2)x = cos x."),
          Q("m11c3-3-11", 11, "3.3 Q11", "Prove that cos(3π/4 + x) – cos(3π/4 – x) = –√2 sin x."),
          Q("m11c3-3-12", 12, "3.3 Q12", "Prove that sin²6x – sin²4x = sin 2x sin 10x."),
          Q("m11c3-3-13", 13, "3.3 Q13", "Prove that cos²2x – cos²6x = sin 4x sin 8x."),
          Q("m11c3-3-14", 14, "3.3 Q14", "Prove that sin 2x + 2 sin 4x + sin 6x = 4 cos²x sin 4x."),
          Q("m11c3-3-15", 15, "3.3 Q15", "Prove that cot 4x (sin 5x + sin 3x) = cot x (sin 5x – sin 3x)."),
          Q("m11c3-3-16", 16, "3.3 Q16", "Prove that (cos 9x – cos 5x) / (sin 17x – sin 3x) = –sin 2x / cos 10x."),
          Q("m11c3-3-17", 17, "3.3 Q17", "Prove that (sin 5x + sin 3x) / (cos 5x + cos 3x) = tan 4x."),
          Q("m11c3-3-18", 18, "3.3 Q18", "Prove that (sin x – sin y) / (cos x + cos y) = tan((x – y)/2)."),
          Q("m11c3-3-19", 19, "3.3 Q19", "Prove that (sin x + sin 3x) / (cos x + cos 3x) = tan 2x."),
          Q("m11c3-3-20", 20, "3.3 Q20", "Prove that (sin x – sin 3x) / (sin²x – cos²x) = 2 sin x."),
          Q("m11c3-3-21", 21, "3.3 Q21", "Prove that (cos 4x + cos 3x + cos 2x) / (sin 4x + sin 3x + sin 2x) = cot 3x."),
          Q("m11c3-3-22", 22, "3.3 Q22", "Prove that cot x cot 2x – cot 2x cot 3x – cot 3x cot x = 1."),
          Q("m11c3-3-23", 23, "3.3 Q23", "Prove that tan 4x = 4 tan x (1 – tan²x) / (1 – 6 tan²x + tan⁴x)."),
          Q("m11c3-3-24", 24, "3.3 Q24", "Prove that cos 4x = 1 – 8 sin²x cos²x."),
          Q("m11c3-3-25", 25, "3.3 Q25", "Prove that cos 6x = 32 cos⁶x – 48 cos⁴x + 18 cos²x – 1.")
        ]),
        sec("Miscellaneous Exercise", "trigonometric functions class 11 maths miscellaneous exercise", [
          Q("m11c3-m-1", 1, "M.1", "Prove that 2 cos(π/13) cos(9π/13) + cos(3π/13) + cos(5π/13) = 0."),
          Q("m11c3-m-2", 2, "M.2", "Prove that (sin 3x + sin x) sin x + (cos 3x – cos x) cos x = 0."),
          Q("m11c3-m-3", 3, "M.3", "Prove that (cos x + cos y)² + (sin x – sin y)² = 4 cos²((x + y)/2)."),
          Q("m11c3-m-4", 4, "M.4", "Prove that (cos x – cos y)² + (sin x – sin y)² = 4 sin²((x – y)/2)."),
          Q("m11c3-m-5", 5, "M.5", "Prove that sin x + sin 3x + sin 5x + sin 7x = 4 cos x cos 2x sin 4x."),
          Q("m11c3-m-6", 6, "M.6", "Prove that [(sin 7x + sin 5x) + (sin 9x + sin 3x)] / [(cos 7x + cos 5x) + (cos 9x + cos 3x)] = tan 6x."),
          Q("m11c3-m-7", 7, "M.7", "Prove that sin 3x + sin 2x – sin x = 4 sin x cos(x/2) cos(3x/2)."),
          Q("m11c3-m-8", 8, "M.8", "tan x = –4/3 and x lies in the second quadrant. Find sin(x/2), cos(x/2) and tan(x/2)."),
          Q("m11c3-m-9", 9, "M.9", "cos x = –1/3 and x lies in the third quadrant. Find sin(x/2), cos(x/2) and tan(x/2)."),
          Q("m11c3-m-10", 10, "M.10", "sin x = 1/4 and x lies in the second quadrant. Find sin(x/2), cos(x/2) and tan(x/2).")
        ])
      ]
    },
    {
      no: 4, title: "Complex Numbers and Quadratic Equations", kind: 'Chapter 4',
      context: "Class 11 Mathematics (NCERT) Chapter 4, Complex Numbers and Quadratic Equations. z = a + ib, i² = –1, powers of i repeat with period 4. Addition, multiplication, division; square roots of negative numbers; identities. Conjugate a – ib, modulus √(a² + b²), z z̄ = |z|², multiplicative inverse z̄/|z|². |z1 z2| = |z1||z2|, |z1/z2| = |z1|/|z2|. Argand plane.",
      sections: [
        sec("Exercise 4.1", "complex numbers class 11 maths exercise 4.1", [
          Q("m11c4-1-1", 1, "4.1 Q1", "Express (5i)(–3i/5) in the form a + ib."),
          Q("m11c4-1-2", 2, "4.1 Q2", "Express i⁹ + i¹⁹ in the form a + ib."),
          Q("m11c4-1-3", 3, "4.1 Q3", "Express i⁻³⁹ in the form a + ib."),
          Q("m11c4-1-4", 4, "4.1 Q4", "Express 3(7 + i7) + i(7 + i7) in the form a + ib."),
          Q("m11c4-1-5", 5, "4.1 Q5", "Express (1 – i) – (–1 + i6) in the form a + ib."),
          Q("m11c4-1-6", 6, "4.1 Q6", "Express (1/5 + i 2/5) – (4 + i 5/2) in the form a + ib."),
          Q("m11c4-1-7", 7, "4.1 Q7", "Express [(1/3 + i 7/3) + (4 + i 1/3)] – (–4/3 + i) in the form a + ib."),
          Q("m11c4-1-8", 8, "4.1 Q8", "Express (1 – i)⁴ in the form a + ib."),
          Q("m11c4-1-9", 9, "4.1 Q9", "Express (1/3 + 3i)³ in the form a + ib."),
          Q("m11c4-1-10", 10, "4.1 Q10", "Express (–2 – i/3)³ in the form a + ib."),
          Q("m11c4-1-11", 11, "4.1 Q11", "Find the multiplicative inverse of 4 – 3i."),
          Q("m11c4-1-12", 12, "4.1 Q12", "Find the multiplicative inverse of √5 + 3i."),
          Q("m11c4-1-13", 13, "4.1 Q13", "Find the multiplicative inverse of –i."),
          Q("m11c4-1-14", 14, "4.1 Q14", "Express (3 + i√5)(3 – i√5) / [(√3 + √2 i) – (√3 – i√2)] in the form a + ib.")
        ]),
        sec("Miscellaneous Exercise", "complex numbers class 11 maths miscellaneous exercise", [
          Q("m11c4-m-1", 1, "M.1", "Evaluate [i¹⁸ + (1/i)²⁵]³."),
          Q("m11c4-m-2", 2, "M.2", "For any two complex numbers z₁ and z₂, prove that Re(z₁z₂) = Re z₁ Re z₂ – Im z₁ Im z₂."),
          Q("m11c4-m-3", 3, "M.3", "Reduce [1/(1 – 4i) – 2/(1 + i)] × [(3 – 4i)/(5 + i)] to the standard form."),
          Q("m11c4-m-4", 4, "M.4", "If x – iy = √[(a – ib)/(c – id)], prove that (x² + y²)² = (a² + b²)/(c² + d²)."),
          Q("m11c4-m-5", 5, "M.5", "If z₁ = 2 – i and z₂ = 1 + i, find |(z₁ + z₂ + 1)/(z₁ – z₂ + 1)|."),
          Q("m11c4-m-6", 6, "M.6", "If a + ib = (x + i)²/(2x² + 1), prove that a² + b² = (x² + 1)²/(2x² + 1)²."),
          Q("m11c4-m-7", 7, "M.7", "Let z₁ = 2 – i and z₂ = –2 + i. Find the following.", {"parts":["(i) Re(z₁z₂ / z̄₁)","(ii) Im(1 / z₁z̄₁)"]}),
          Q("m11c4-m-8", 8, "M.8", "Find the real numbers x and y if (x – iy)(3 + 5i) is the conjugate of –6 – 24i."),
          Q("m11c4-m-9", 9, "M.9", "Find the modulus of (1 + i)/(1 – i) – (1 – i)/(1 + i)."),
          Q("m11c4-m-10", 10, "M.10", "If (x + iy)³ = u + iv, show that u/x + v/y = 4(x² – y²)."),
          Q("m11c4-m-11", 11, "M.11", "If α and β are different complex numbers with |β| = 1, find |(β – α)/(1 – ᾱβ)|."),
          Q("m11c4-m-12", 12, "M.12", "Find the number of non-zero integral solutions of |1 – i|ˣ = 2ˣ."),
          Q("m11c4-m-13", 13, "M.13", "If (a + ib)(c + id)(e + if)(g + ih) = A + iB, show that (a² + b²)(c² + d²)(e² + f²)(g² + h²) = A² + B²."),
          Q("m11c4-m-14", 14, "M.14", "If [(1 + i)/(1 – i)]ᵐ = 1, find the least positive integer m.")
        ])
      ]
    },
    {
      no: 5, title: "Linear Inequalities", kind: 'Chapter 5',
      context: "Class 11 Mathematics (NCERT) Chapter 5, Linear Inequalities. Strict (<, >) and slack (≤, ≥) inequalities. The same number may be added to or subtracted from both sides; multiplying or dividing by a positive number keeps the sign, by a negative number reverses it. Solutions of linear inequalities in one variable, double inequalities and systems, their graphs on the number line (open circle for < and >, filled circle for ≤ and ≥), and word problems.",
      sections: [
        sec("Exercise 5.1", "linear inequalities class 11 maths exercise 5.1", [
          Q("m11c5-1-1", 1, "5.1 Q1", "Solve 24x < 100 when x is (i) a natural number, (ii) an integer.", {"parts":["(i) x is a natural number","(ii) x is an integer"]}),
          Q("m11c5-1-2", 2, "5.1 Q2", "Solve –12x > 30 when x is (i) a natural number, (ii) an integer.", {"parts":["(i) x is a natural number","(ii) x is an integer"]}),
          Q("m11c5-1-3", 3, "5.1 Q3", "Solve 5x – 3 < 7 when x is (i) an integer, (ii) a real number.", {"parts":["(i) x is an integer","(ii) x is a real number"]}),
          Q("m11c5-1-4", 4, "5.1 Q4", "Solve 3x + 8 > 2 when x is (i) an integer, (ii) a real number.", {"parts":["(i) x is an integer","(ii) x is a real number"]}),
          Q("m11c5-1-5", 5, "5.1 Q5", "Solve the inequality for real x: 4x + 3 < 5x + 7"),
          Q("m11c5-1-6", 6, "5.1 Q6", "Solve the inequality for real x: 3x – 7 > 5x – 1"),
          Q("m11c5-1-7", 7, "5.1 Q7", "Solve the inequality for real x: 3(x – 1) ≤ 2(x – 3)"),
          Q("m11c5-1-8", 8, "5.1 Q8", "Solve the inequality for real x: 3(2 – x) ≥ 2(1 – x)"),
          Q("m11c5-1-9", 9, "5.1 Q9", "Solve the inequality for real x: x + x/2 + x/3 < 11"),
          Q("m11c5-1-10", 10, "5.1 Q10", "Solve the inequality for real x: x/3 > x/2 + 1"),
          Q("m11c5-1-11", 11, "5.1 Q11", "Solve the inequality for real x: 3(x – 2)/5 ≤ 5(2 – x)/3"),
          Q("m11c5-1-12", 12, "5.1 Q12", "Solve the inequality for real x: (1/2)(3x/5 + 4) ≥ (1/3)(x – 6)"),
          Q("m11c5-1-13", 13, "5.1 Q13", "Solve the inequality for real x: 2(2x + 3) – 10 < 6(x – 2)"),
          Q("m11c5-1-14", 14, "5.1 Q14", "Solve the inequality for real x: 37 – (3x + 5) ≥ 9x – 8(x – 3)"),
          Q("m11c5-1-15", 15, "5.1 Q15", "Solve the inequality for real x: x/4 < (5x – 2)/3 – (7x – 3)/5"),
          Q("m11c5-1-16", 16, "5.1 Q16", "Solve the inequality for real x: (2x – 1)/3 ≥ (3x – 2)/4 – (2 – x)/5"),
          Q("m11c5-1-17", 17, "5.1 Q17", "Solve 3x – 2 < 2x + 1 and show the solution on a number line."),
          Q("m11c5-1-18", 18, "5.1 Q18", "Solve 5x – 3 ≥ 3x – 5 and show the solution on a number line."),
          Q("m11c5-1-19", 19, "5.1 Q19", "Solve 3(1 – x) < 2(x + 4) and show the solution on a number line."),
          Q("m11c5-1-20", 20, "5.1 Q20", "Solve x/2 ≥ (5x – 2)/3 – (7x – 3)/5 and show the solution on a number line."),
          Q("m11c5-1-21", 21, "5.1 Q21", "Ravi scored 70 and 75 marks in the first two unit tests. Find the least marks he should get in the third test to average at least 60."),
          Q("m11c5-1-22", 22, "5.1 Q22", "For grade A, the average of five examinations (100 marks each) must be 90 or more. Sunita scored 87, 92, 94 and 95 in four. Find the least marks she needs in the fifth."),
          Q("m11c5-1-23", 23, "5.1 Q23", "Find all pairs of consecutive odd positive integers, both smaller than 10, whose sum is more than 11."),
          Q("m11c5-1-24", 24, "5.1 Q24", "Find all pairs of consecutive even positive integers, both larger than 5, whose sum is less than 23."),
          Q("m11c5-1-25", 25, "5.1 Q25", "The longest side of a triangle is 3 times the shortest side and the third side is 2 cm shorter than the longest. If the perimeter is at least 61 cm, find the least length of the shortest side."),
          Q("m11c5-1-26", 26, "5.1 Q26", "Three lengths are cut from a 91 cm board. The second is 3 cm longer than the shortest and the third is twice the shortest. If the third is at least 5 cm longer than the second, what can the shortest length be?")
        ]),
        sec("Miscellaneous Exercise", "linear inequalities class 11 maths miscellaneous exercise", [
          Q("m11c5-m-1", 1, "M.1", "Solve: 2 ≤ 3x – 4 ≤ 5"),
          Q("m11c5-m-2", 2, "M.2", "Solve: 6 ≤ –3(2x – 4) < 12"),
          Q("m11c5-m-3", 3, "M.3", "Solve: –3 ≤ 4 – 7x/2 ≤ 18"),
          Q("m11c5-m-4", 4, "M.4", "Solve: –15 < 3(x – 2)/5 ≤ 0"),
          Q("m11c5-m-5", 5, "M.5", "Solve: –12 < 4 – 3x/(–5) ≤ 2"),
          Q("m11c5-m-6", 6, "M.6", "Solve: 7 ≤ (3x + 11)/2 ≤ 11"),
          Q("m11c5-m-7", 7, "M.7", "Solve 5x + 1 > –24 and 5x – 1 < 24 and show the solution on a number line."),
          Q("m11c5-m-8", 8, "M.8", "Solve 2(x – 1) < x + 5 and 3(x + 2) > 2 – x and show the solution on a number line."),
          Q("m11c5-m-9", 9, "M.9", "Solve 3x – 7 > 2(x – 6) and 6 – x > 11 – 2x and show the solution on a number line."),
          Q("m11c5-m-10", 10, "M.10", "Solve 5(2x – 7) – 3(2x + 3) ≤ 0 and 2x + 19 ≤ 6x + 47 and show the solution on a number line."),
          Q("m11c5-m-11", 11, "M.11", "A solution is to be kept between 68° F and 77° F. Find the range of temperature in degree Celsius, given F = (9/5)C + 32."),
          Q("m11c5-m-12", 12, "M.12", "An 8% boric acid solution is diluted with a 2% solution so that the mixture is more than 4% but less than 6% boric acid. With 640 litres of the 8% solution, how many litres of the 2% solution must be added?"),
          Q("m11c5-m-13", 13, "M.13", "How many litres of water must be added to 1125 litres of a 45% acid solution so that the mixture has more than 25% but less than 30% acid?"),
          Q("m11c5-m-14", 14, "M.14", "IQ = (MA/CA) × 100, where MA is mental age and CA is chronological age. If 80 ≤ IQ ≤ 140 for a group of 12-year-old children, find the range of their mental age.")
        ])
      ]
    },
    {
      no: 6, title: "Permutations and Combinations", kind: 'Chapter 6',
      context: "Class 11 Mathematics (NCERT) Chapter 6, Permutations and Combinations. Fundamental principle of counting (multiplication). Factorial n!. Permutations nPr = n!/(n – r)! (order matters); with repetition n^r; with identical objects n!/(p1! p2! ...). Combinations nCr = n!/(r!(n – r)!) (order does not matter), nCr = nC(n–r).",
      sections: [
        sec("Exercise 6.1", "permutations and combinations class 11 maths exercise 6.1", [
          Q("m11c6-1-1", 1, "6.1 Q1", "How many 3-digit numbers can be formed from the digits 1, 2, 3, 4 and 5 if (i) repetition is allowed, (ii) repetition is not allowed?", {"parts":["(i) Repetition allowed","(ii) Repetition not allowed"]}),
          Q("m11c6-1-2", 2, "6.1 Q2", "How many 3-digit even numbers can be formed from the digits 1, 2, 3, 4, 5, 6 if digits can be repeated?"),
          Q("m11c6-1-3", 3, "6.1 Q3", "How many 4-letter codes can be formed using the first 10 letters of the English alphabet if no letter is repeated?"),
          Q("m11c6-1-4", 4, "6.1 Q4", "How many 5-digit telephone numbers can be made with the digits 0 to 9 if each number starts with 67 and no digit appears more than once?"),
          Q("m11c6-1-5", 5, "6.1 Q5", "A coin is tossed 3 times and the outcomes are recorded. How many outcomes are possible?"),
          Q("m11c6-1-6", 6, "6.1 Q6", "Given 5 flags of different colours, how many signals can be made if each signal uses 2 flags, one below the other?")
        ]),
        sec("Exercise 6.2", "permutations and combinations class 11 maths exercise 6.2", [
          Q("m11c6-2-1", 1, "6.2 Q1", "Evaluate: (i) 8! (ii) 4! – 3!", {"parts":["(i) 8!","(ii) 4! – 3!"]}),
          Q("m11c6-2-2", 2, "6.2 Q2", "Is 3! + 4! = 7!?"),
          Q("m11c6-2-3", 3, "6.2 Q3", "Compute 8!/(6! × 2!)."),
          Q("m11c6-2-4", 4, "6.2 Q4", "If 1/6! + 1/7! = x/8!, find x."),
          Q("m11c6-2-5", 5, "6.2 Q5", "Evaluate n!/(n – r)! when (i) n = 6, r = 2 (ii) n = 9, r = 5.", {"parts":["(i) n = 6, r = 2","(ii) n = 9, r = 5"]})
        ]),
        sec("Exercise 6.3", "permutations and combinations class 11 maths exercise 6.3", [
          Q("m11c6-3-1", 1, "6.3 Q1", "How many 3-digit numbers can be formed using the digits 1 to 9 if no digit is repeated?"),
          Q("m11c6-3-2", 2, "6.3 Q2", "How many 4-digit numbers are there with no digit repeated?"),
          Q("m11c6-3-3", 3, "6.3 Q3", "How many 3-digit even numbers can be made using the digits 1, 2, 3, 4, 6, 7 if no digit is repeated?"),
          Q("m11c6-3-4", 4, "6.3 Q4", "Find the number of 4-digit numbers that can be formed using the digits 1, 2, 3, 4, 5 with no digit repeated. How many of these are even?", {"parts":["All 4-digit numbers","Even numbers"]}),
          Q("m11c6-3-5", 5, "6.3 Q5", "From a committee of 8 persons, in how many ways can a chairman and a vice chairman be chosen if one person cannot hold both posts?"),
          Q("m11c6-3-6", 6, "6.3 Q6", "Find n if ⁿ⁻¹P₃ : ⁿP₄ = 1 : 9."),
          Q("m11c6-3-7", 7, "6.3 Q7", "Find r if (i) ⁵Pᵣ = 2 ⁶Pᵣ₋₁ (ii) ⁵Pᵣ = ⁶Pᵣ₋₁.", {"parts":["(i) ⁵Pᵣ = 2 ⁶Pᵣ₋₁","(ii) ⁵Pᵣ = ⁶Pᵣ₋₁"]}),
          Q("m11c6-3-8", 8, "6.3 Q8", "How many words, with or without meaning, can be formed using all the letters of EQUATION exactly once?"),
          Q("m11c6-3-9", 9, "6.3 Q9", "How many words can be made from the letters of MONDAY with no letter repeated, if (i) 4 letters are used at a time, (ii) all letters are used, (iii) all letters are used and the first letter is a vowel?", {"parts":["(i) 4 letters at a time","(ii) All letters","(iii) First letter a vowel"]}),
          Q("m11c6-3-10", 10, "6.3 Q10", "In how many of the distinct permutations of the letters of MISSISSIPPI do the four I’s not come together?"),
          Q("m11c6-3-11", 11, "6.3 Q11", "In how many ways can the letters of PERMUTATIONS be arranged if (i) words start with P and end with S, (ii) the vowels are all together, (iii) there are always 4 letters between P and S?", {"parts":["(i) Start with P, end with S","(ii) Vowels together","(iii) 4 letters between P and S"]})
        ]),
        sec("Exercise 6.4", "permutations and combinations class 11 maths exercise 6.4", [
          Q("m11c6-4-1", 1, "6.4 Q1", "If ⁿC₈ = ⁿC₂, find ⁿC₂."),
          Q("m11c6-4-2", 2, "6.4 Q2", "Find n if (i) ²ⁿC₃ : ⁿC₃ = 12 : 1 (ii) ²ⁿC₃ : ⁿC₃ = 11 : 1.", {"parts":["(i) Ratio 12 : 1","(ii) Ratio 11 : 1"]}),
          Q("m11c6-4-3", 3, "6.4 Q3", "How many chords can be drawn through 21 points on a circle?"),
          Q("m11c6-4-4", 4, "6.4 Q4", "In how many ways can a team of 3 boys and 3 girls be selected from 5 boys and 4 girls?"),
          Q("m11c6-4-5", 5, "6.4 Q5", "Find the number of ways of selecting 9 balls from 6 red, 5 white and 5 blue balls if 3 balls of each colour are chosen."),
          Q("m11c6-4-6", 6, "6.4 Q6", "Find the number of 5-card combinations from a deck of 52 cards with exactly one ace."),
          Q("m11c6-4-7", 7, "6.4 Q7", "In how many ways can a cricket team of 11 be selected from 17 players, of whom only 5 can bowl, if the team must have exactly 4 bowlers?"),
          Q("m11c6-4-8", 8, "6.4 Q8", "A bag has 5 black and 6 red balls. In how many ways can 2 black and 3 red balls be selected?"),
          Q("m11c6-4-9", 9, "6.4 Q9", "In how many ways can a student choose 5 courses from 9 if 2 specific courses are compulsory?")
        ]),
        sec("Miscellaneous Exercise", "permutations and combinations class 11 maths miscellaneous exercise", [
          Q("m11c6-m-1", 1, "M.1", "How many words of 2 vowels and 3 consonants each can be formed from the letters of DAUGHTER?"),
          Q("m11c6-m-2", 2, "M.2", "How many words can be formed using all the letters of EQUATION if the vowels occur together and the consonants occur together?"),
          Q("m11c6-m-3", 3, "M.3", "A committee of 7 is to be formed from 9 boys and 4 girls. In how many ways can it have (i) exactly 3 girls, (ii) at least 3 girls, (iii) at most 3 girls?", {"parts":["(i) Exactly 3 girls","(ii) At least 3 girls","(iii) At most 3 girls"]}),
          Q("m11c6-m-4", 4, "M.4", "All the permutations of the letters of EXAMINATION are listed as in a dictionary. How many words come before the first word starting with E?"),
          Q("m11c6-m-5", 5, "M.5", "How many 6-digit numbers divisible by 10 can be formed from 0, 1, 3, 5, 7, 9 with no digit repeated?"),
          Q("m11c6-m-6", 6, "M.6", "The English alphabet has 5 vowels and 21 consonants. How many words with 2 different vowels and 2 different consonants can be formed?"),
          Q("m11c6-m-7", 7, "M.7", "A question paper has 12 questions: 5 in Part I and 7 in Part II. A student must attempt 8, at least 3 from each part. In how many ways can the questions be selected?"),
          Q("m11c6-m-8", 8, "M.8", "Find the number of 5-card combinations from a deck of 52 cards with exactly one king."),
          Q("m11c6-m-9", 9, "M.9", "5 men and 4 women are to be seated in a row so that the women sit in the even places. How many arrangements are possible?"),
          Q("m11c6-m-10", 10, "M.10", "From 25 students, 10 are chosen for an excursion. 3 students decide that either all of them join or none joins. In how many ways can the party be chosen?"),
          Q("m11c6-m-11", 11, "M.11", "In how many ways can the letters of ASSASSINATION be arranged so that all the S’s are together?")
        ])
      ]
    },
    {
      no: 7, title: "Binomial Theorem", kind: 'Chapter 7',
      context: "Class 11 Mathematics (NCERT) Chapter 7, Binomial Theorem. For a positive integer n, (a + b)^n = nC0 a^n + nC1 a^(n-1) b + ... + nCn b^n, with n + 1 terms. The powers of a fall and the powers of b rise, and in each term they add to n. The coefficients form Pascal’s triangle.",
      sections: [
        sec("Exercise 7.1", "binomial theorem class 11 maths exercise 7.1", [
          Q("m11c7-1-1", 1, "7.1 Q1", "Expand (1 – 2x)⁵."),
          Q("m11c7-1-2", 2, "7.1 Q2", "Expand (2/x – x/2)⁵."),
          Q("m11c7-1-3", 3, "7.1 Q3", "Expand (2x – 3)⁶."),
          Q("m11c7-1-4", 4, "7.1 Q4", "Expand (x/3 + 1/x)⁵."),
          Q("m11c7-1-5", 5, "7.1 Q5", "Expand (x + 1/x)⁶."),
          Q("m11c7-1-6", 6, "7.1 Q6", "Using the binomial theorem, evaluate (96)³."),
          Q("m11c7-1-7", 7, "7.1 Q7", "Using the binomial theorem, evaluate (102)⁵."),
          Q("m11c7-1-8", 8, "7.1 Q8", "Using the binomial theorem, evaluate (101)⁴."),
          Q("m11c7-1-9", 9, "7.1 Q9", "Using the binomial theorem, evaluate (99)⁵."),
          Q("m11c7-1-10", 10, "7.1 Q10", "Using the binomial theorem, state which is larger: (1.1)¹⁰⁰⁰⁰ or 1000."),
          Q("m11c7-1-11", 11, "7.1 Q11", "Find (a + b)⁴ – (a – b)⁴. Hence evaluate (√3 + √2)⁴ – (√3 – √2)⁴."),
          Q("m11c7-1-12", 12, "7.1 Q12", "Find (x + 1)⁶ + (x – 1)⁶. Hence evaluate (√2 + 1)⁶ + (√2 – 1)⁶."),
          Q("m11c7-1-13", 13, "7.1 Q13", "Show that 9ⁿ⁺¹ – 8n – 9 is divisible by 64 for every positive integer n."),
          Q("m11c7-1-14", 14, "7.1 Q14", "Prove that the sum of 3ʳ ⁿCᵣ, taken for r = 0 to n, equals 4ⁿ.")
        ]),
        sec("Miscellaneous Exercise", "binomial theorem class 11 maths miscellaneous exercise", [
          Q("m11c7-m-1", 1, "M.1", "If a and b are distinct integers, prove that a – b is a factor of aⁿ – bⁿ for every positive integer n."),
          Q("m11c7-m-2", 2, "M.2", "Evaluate (√3 + √2)⁶ – (√3 – √2)⁶."),
          Q("m11c7-m-3", 3, "M.3", "Find the value of (a² + √(a² – 1))⁴ + (a² – √(a² – 1))⁴."),
          Q("m11c7-m-4", 4, "M.4", "Find an approximate value of (0.99)⁵ using the first three terms of its expansion."),
          Q("m11c7-m-5", 5, "M.5", "Expand (1 + x/2 – 2/x)⁴, x ≠ 0, using the binomial theorem."),
          Q("m11c7-m-6", 6, "M.6", "Expand (3x² – 2ax + 3a²)³ using the binomial theorem.")
        ])
      ]
    },
    {
      no: 8, title: "Sequences and Series", kind: 'Chapter 8',
      context: "Class 11 Mathematics (NCERT) Chapter 8, Sequences and Series. A sequence is a list of numbers in a definite order; a series is their sum. Geometric progression a, ar, ar^2, ...; nth term ar^(n-1); sum of n terms a(r^n - 1)/(r - 1) for r ≠ 1, and na for r = 1. Geometric mean √(ab); A.M. ≥ G.M. for positive numbers.",
      sections: [
        sec("Exercise 8.1", "sequences and series class 11 maths exercise 8.1", [
          Q("m11c8-1-1", 1, "8.1 Q1", "Write the first five terms of the sequence whose nth term is aₙ = n(n + 2)."),
          Q("m11c8-1-2", 2, "8.1 Q2", "Write the first five terms of the sequence whose nth term is aₙ = n/(n + 1)."),
          Q("m11c8-1-3", 3, "8.1 Q3", "Write the first five terms of the sequence whose nth term is aₙ = 2ⁿ."),
          Q("m11c8-1-4", 4, "8.1 Q4", "Write the first five terms of the sequence whose nth term is aₙ = (2n – 3)/6."),
          Q("m11c8-1-5", 5, "8.1 Q5", "Write the first five terms of the sequence whose nth term is aₙ = (–1)ⁿ⁻¹ 5ⁿ⁺¹."),
          Q("m11c8-1-6", 6, "8.1 Q6", "Write the first five terms of the sequence whose nth term is aₙ = n(n² + 5)/4."),
          Q("m11c8-1-7", 7, "8.1 Q7", "Find a₁₇ and a₂₄ for aₙ = 4n – 3."),
          Q("m11c8-1-8", 8, "8.1 Q8", "Find a₇ for aₙ = n²/2ⁿ."),
          Q("m11c8-1-9", 9, "8.1 Q9", "Find a₉ for aₙ = (–1)ⁿ⁻¹ n³."),
          Q("m11c8-1-10", 10, "8.1 Q10", "Find a₂₀ for aₙ = n(n – 2)/(n + 3)."),
          Q("m11c8-1-11", 11, "8.1 Q11", "Write the first five terms of the sequence and the corresponding series: a₁ = 3, aₙ = 3aₙ₋₁ + 2 for n > 1."),
          Q("m11c8-1-12", 12, "8.1 Q12", "Write the first five terms of the sequence and the corresponding series: a₁ = –1, aₙ = aₙ₋₁/n for n ≥ 2."),
          Q("m11c8-1-13", 13, "8.1 Q13", "Write the first five terms of the sequence and the corresponding series: a₁ = a₂ = 2, aₙ = aₙ₋₁ – 1 for n > 2."),
          Q("m11c8-1-14", 14, "8.1 Q14", "The Fibonacci sequence is given by a₁ = a₂ = 1 and aₙ = aₙ₋₁ + aₙ₋₂ for n > 2. Find aₙ₊₁/aₙ for n = 1, 2, 3, 4, 5.")
        ]),
        sec("Exercise 8.2", "sequences and series class 11 maths exercise 8.2", [
          Q("m11c8-2-1", 1, "8.2 Q1", "Find the 20th and nth terms of the G.P. 5/2, 5/4, 5/8, …"),
          Q("m11c8-2-2", 2, "8.2 Q2", "Find the 12th term of a G.P. whose 8th term is 192 and common ratio is 2."),
          Q("m11c8-2-3", 3, "8.2 Q3", "The 5th, 8th and 11th terms of a G.P. are p, q and s. Show that q² = ps."),
          Q("m11c8-2-4", 4, "8.2 Q4", "The 4th term of a G.P. is the square of its 2nd term and the first term is –3. Find the 7th term."),
          Q("m11c8-2-5", 5, "8.2 Q5", "Which term of the G.P. is the given number? (a) 2, 2√2, 4, … is 128 (b) √3, 3, 3√3, … is 729 (c) 1/3, 1/9, 1/27, … is 1/19683.", {"parts":["(a) 2, 2√2, 4, … = 128","(b) √3, 3, 3√3, … = 729","(c) 1/3, 1/9, … = 1/19683"]}),
          Q("m11c8-2-6", 6, "8.2 Q6", "For what values of x are the numbers –2/7, x, –7/2 in G.P.?"),
          Q("m11c8-2-7", 7, "8.2 Q7", "Find the sum of 20 terms of the G.P. 0.15, 0.015, 0.0015, …"),
          Q("m11c8-2-8", 8, "8.2 Q8", "Find the sum of n terms of the G.P. √7, √21, 3√7, …"),
          Q("m11c8-2-9", 9, "8.2 Q9", "Find the sum of n terms of 1, –a, a², –a³, … (a ≠ –1)."),
          Q("m11c8-2-10", 10, "8.2 Q10", "Find the sum of n terms of x³, x⁵, x⁷, … (x ≠ ±1)."),
          Q("m11c8-2-11", 11, "8.2 Q11", "Evaluate the sum of (2 + 3ᵏ) for k = 1 to 11."),
          Q("m11c8-2-12", 12, "8.2 Q12", "The sum of the first three terms of a G.P. is 39/10 and their product is 1. Find the common ratio and the terms."),
          Q("m11c8-2-13", 13, "8.2 Q13", "How many terms of the G.P. 3, 3², 3³, … are needed to give the sum 120?"),
          Q("m11c8-2-14", 14, "8.2 Q14", "The sum of the first three terms of a G.P. is 16 and the sum of the next three is 128. Find the first term, the common ratio and the sum of n terms."),
          Q("m11c8-2-15", 15, "8.2 Q15", "For a G.P. with a = 729 and 7th term 64, find S₇."),
          Q("m11c8-2-16", 16, "8.2 Q16", "Find a G.P. in which the sum of the first two terms is –4 and the fifth term is 4 times the third."),
          Q("m11c8-2-17", 17, "8.2 Q17", "The 4th, 10th and 16th terms of a G.P. are x, y and z. Prove that x, y, z are in G.P."),
          Q("m11c8-2-18", 18, "8.2 Q18", "Find the sum of n terms of the sequence 8, 88, 888, 8888, …"),
          Q("m11c8-2-19", 19, "8.2 Q19", "Find the sum of the products of the corresponding terms of 2, 4, 8, 16, 32 and 128, 32, 8, 2, 1/2."),
          Q("m11c8-2-20", 20, "8.2 Q20", "Show that the products of corresponding terms of a, ar, ar², …, arⁿ⁻¹ and A, AR, AR², …, ARⁿ⁻¹ form a G.P., and find its common ratio."),
          Q("m11c8-2-21", 21, "8.2 Q21", "Find four numbers in G.P. in which the third is greater than the first by 9 and the second is greater than the fourth by 18."),
          Q("m11c8-2-22", 22, "8.2 Q22", "If the pth, qth and rth terms of a G.P. are a, b and c, prove that a^(q – r) b^(r – p) c^(p – q) = 1."),
          Q("m11c8-2-23", 23, "8.2 Q23", "The first and nth terms of a G.P. are a and b, and P is the product of n terms. Prove that P² = (ab)ⁿ."),
          Q("m11c8-2-24", 24, "8.2 Q24", "Show that the ratio of the sum of the first n terms of a G.P. to the sum of the terms from the (n + 1)th to the (2n)th is 1/rⁿ."),
          Q("m11c8-2-25", 25, "8.2 Q25", "If a, b, c, d are in G.P., show that (a² + b² + c²)(b² + c² + d²) = (ab + bc + cd)²."),
          Q("m11c8-2-26", 26, "8.2 Q26", "Insert two numbers between 3 and 81 so that the sequence is a G.P."),
          Q("m11c8-2-27", 27, "8.2 Q27", "Find n so that (aⁿ⁺¹ + bⁿ⁺¹)/(aⁿ + bⁿ) is the geometric mean of a and b (a ≠ b)."),
          Q("m11c8-2-28", 28, "8.2 Q28", "The sum of two numbers is 6 times their geometric mean. Show that the numbers are in the ratio (3 + 2√2) : (3 – 2√2)."),
          Q("m11c8-2-29", 29, "8.2 Q29", "If A and G are the A.M. and G.M. of two positive numbers, prove that the numbers are A ± √((A + G)(A – G))."),
          Q("m11c8-2-30", 30, "8.2 Q30", "The number of bacteria in a culture doubles every hour. If there were 30 at first, how many are there at the end of the 2nd, 4th and nth hour?"),
          Q("m11c8-2-31", 31, "8.2 Q31", "What will ₹500 amount to in 10 years at 10% interest compounded annually?"),
          Q("m11c8-2-32", 32, "8.2 Q32", "The A.M. and G.M. of the roots of a quadratic equation are 8 and 5. Find the equation.")
        ]),
        sec("Miscellaneous Exercise", "sequences and series class 11 maths miscellaneous exercise", [
          Q("m11c8-m-1", 1, "M.1", "f satisfies f(x + y) = f(x) f(y) for all natural x, y, f(1) = 3 and the sum of f(x) for x = 1 to n is 120. Find n."),
          Q("m11c8-m-2", 2, "M.2", "The sum of some terms of a G.P. with first term 5 and ratio 2 is 315. Find the last term and the number of terms."),
          Q("m11c8-m-3", 3, "M.3", "The first term of a G.P. is 1 and the sum of its third and fifth terms is 90. Find the common ratio."),
          Q("m11c8-m-4", 4, "M.4", "The sum of three numbers in G.P. is 56. Subtracting 1, 7 and 21 from them in order gives an A.P. Find the numbers."),
          Q("m11c8-m-5", 5, "M.5", "A G.P. has an even number of terms. The sum of all terms is 5 times the sum of the terms in odd places. Find the common ratio."),
          Q("m11c8-m-6", 6, "M.6", "If (a + bx)/(a – bx) = (b + cx)/(b – cx) = (c + dx)/(c – dx), x ≠ 0, show that a, b, c, d are in G.P."),
          Q("m11c8-m-7", 7, "M.7", "S is the sum, P the product and R the sum of reciprocals of n terms of a G.P. Prove that P²Rⁿ = Sⁿ."),
          Q("m11c8-m-8", 8, "M.8", "If a, b, c, d are in G.P., prove that aⁿ + bⁿ, bⁿ + cⁿ, cⁿ + dⁿ are in G.P."),
          Q("m11c8-m-9", 9, "M.9", "a, b are roots of x² – 3x + p = 0 and c, d are roots of x² – 12x + q = 0, where a, b, c, d are in G.P. Prove that (q + p) : (q – p) = 17 : 15."),
          Q("m11c8-m-10", 10, "M.10", "The ratio of the A.M. and G.M. of two positive numbers a and b is m : n. Show that a : b = (m + √(m² – n²)) : (m – √(m² – n²))."),
          Q("m11c8-m-11", 11, "M.11", "Find the sum of n terms: (i) 5 + 55 + 555 + … (ii) 0.6 + 0.66 + 0.666 + …", {"parts":["(i) 5 + 55 + 555 + …","(ii) 0.6 + 0.66 + 0.666 + …"]}),
          Q("m11c8-m-12", 12, "M.12", "Find the 20th term of the series 2 × 4 + 4 × 6 + 6 × 8 + … + n terms."),
          Q("m11c8-m-13", 13, "M.13", "A farmer buys a used tractor for ₹12000. He pays ₹6000 cash and the balance in yearly instalments of ₹500 plus 12% interest on the unpaid amount. What does the tractor cost him?"),
          Q("m11c8-m-14", 14, "M.14", "Shamshad Ali buys a scooter for ₹22000. He pays ₹4000 cash and the balance in yearly instalments of ₹1000 plus 10% interest on the unpaid amount. What does the scooter cost him?"),
          Q("m11c8-m-15", 15, "M.15", "A person writes to four friends, asking each to copy the letter and post it to four others, and so on. If one letter costs 50 paise to post, find the total postage when the 8th set of letters is posted."),
          Q("m11c8-m-16", 16, "M.16", "A man deposits ₹10000 at 5% simple interest a year. Find the amount in the 15th year and the total amount after 20 years."),
          Q("m11c8-m-17", 17, "M.17", "A machine costing ₹15625 loses 20% of its value each year. Find its value after 5 years."),
          Q("m11c8-m-18", 18, "M.18", "150 workers were engaged to finish a job in a certain number of days. 4 dropped out on the second day, 4 more on the third day and so on. The work took 8 more days. In how many days was it completed?")
        ])
      ]
    },
    {
      no: 9, title: "Straight Lines", kind: 'Chapter 9',
      context: "Class 11 Mathematics (NCERT) Chapter 9, Straight Lines. Slope m = tan θ = (y2 – y1)/(x2 – x1); parallel lines m1 = m2, perpendicular m1 m2 = –1; angle between lines tan θ = |(m2 – m1)/(1 + m1 m2)|. Point-slope, two-point, slope-intercept and intercept forms; general form Ax + By + C = 0. Distance of a point from a line |Ax1 + By1 + C|/√(A² + B²); distance between parallel lines |C1 – C2|/√(A² + B²).",
      sections: [
        sec("Exercise 9.1", "straight lines class 11 maths exercise 9.1", [
          Q("m11c9-1-1", 1, "9.1 Q1", "Draw a quadrilateral with vertices (–4, 5), (0, 7), (5, –5) and (–4, –2) and find its area."),
          Q("m11c9-1-2", 2, "9.1 Q2", "The base of an equilateral triangle of side 2a lies along the y-axis with its mid-point at the origin. Find the vertices."),
          Q("m11c9-1-3", 3, "9.1 Q3", "Find the distance between P(x₁, y₁) and Q(x₂, y₂) when (i) PQ is parallel to the y-axis, (ii) PQ is parallel to the x-axis.", {"parts":["(i) PQ parallel to the y-axis","(ii) PQ parallel to the x-axis"]}),
          Q("m11c9-1-4", 4, "9.1 Q4", "Find the point on the x-axis which is equidistant from (7, 6) and (3, 4)."),
          Q("m11c9-1-5", 5, "9.1 Q5", "Find the slope of the line through the origin and the mid-point of the segment joining P(0, –4) and B(8, 0)."),
          Q("m11c9-1-6", 6, "9.1 Q6", "Without using the Pythagoras theorem, show that (4, 4), (3, 5) and (–1, –1) are vertices of a right-angled triangle."),
          Q("m11c9-1-7", 7, "9.1 Q7", "Find the slope of the line which makes an angle of 30° with the positive direction of the y-axis, measured anticlockwise."),
          Q("m11c9-1-8", 8, "9.1 Q8", "Without using the distance formula, show that (–2, –1), (4, 0), (3, 3) and (–3, 2) are vertices of a parallelogram."),
          Q("m11c9-1-9", 9, "9.1 Q9", "Find the angle between the x-axis and the line joining (3, –1) and (4, –2)."),
          Q("m11c9-1-10", 10, "9.1 Q10", "The slope of one line is double that of another. If the tangent of the angle between them is 1/3, find the slopes."),
          Q("m11c9-1-11", 11, "9.1 Q11", "A line passes through (x₁, y₁) and (h, k). If its slope is m, show that k – y₁ = m(h – x₁).")
        ]),
        sec("Exercise 9.2", "straight lines class 11 maths exercise 9.2", [
          Q("m11c9-2-1", 1, "9.2 Q1", "Write the equations of the x-axis and the y-axis."),
          Q("m11c9-2-2", 2, "9.2 Q2", "Find the equation of the line through (–4, 3) with slope 1/2."),
          Q("m11c9-2-3", 3, "9.2 Q3", "Find the equation of the line through (0, 0) with slope m."),
          Q("m11c9-2-4", 4, "9.2 Q4", "Find the equation of the line through (2, 2√3) inclined at 75° to the x-axis."),
          Q("m11c9-2-5", 5, "9.2 Q5", "Find the equation of the line which meets the x-axis 3 units to the left of the origin and has slope –2."),
          Q("m11c9-2-6", 6, "9.2 Q6", "Find the equation of the line which meets the y-axis 2 units above the origin and makes 30° with the positive x-axis."),
          Q("m11c9-2-7", 7, "9.2 Q7", "Find the equation of the line through (–1, 1) and (2, –4)."),
          Q("m11c9-2-8", 8, "9.2 Q8", "The vertices of △PQR are P(2, 1), Q(–2, 3) and R(4, 5). Find the equation of the median through R."),
          Q("m11c9-2-9", 9, "9.2 Q9", "Find the equation of the line through (–3, 5) perpendicular to the line through (2, 5) and (–3, 6)."),
          Q("m11c9-2-10", 10, "9.2 Q10", "A line perpendicular to the segment joining (1, 0) and (2, 3) divides it in the ratio 1 : n. Find its equation."),
          Q("m11c9-2-11", 11, "9.2 Q11", "Find the equation of the line through (2, 3) that cuts off equal intercepts on the axes."),
          Q("m11c9-2-12", 12, "9.2 Q12", "Find the equation of the line through (2, 2) cutting off intercepts on the axes whose sum is 9."),
          Q("m11c9-2-13", 13, "9.2 Q13", "Find the equation of the line through (0, 2) making an angle 2π/3 with the positive x-axis. Also find the parallel line that crosses the y-axis 2 units below the origin."),
          Q("m11c9-2-14", 14, "9.2 Q14", "The perpendicular from the origin meets a line at (–2, 9). Find the equation of the line."),
          Q("m11c9-2-15", 15, "9.2 Q15", "The length L (cm) of a copper rod is a linear function of its Celsius temperature C. L = 124.942 when C = 20 and L = 125.134 when C = 110. Express L in terms of C."),
          Q("m11c9-2-16", 16, "9.2 Q16", "A milk store sells 980 litres a week at ₹14 a litre and 1220 litres at ₹16 a litre. With a linear relation, how many litres could it sell weekly at ₹17?"),
          Q("m11c9-2-17", 17, "9.2 Q17", "P(a, b) is the mid-point of a line segment between the axes. Show that the equation of the line is x/a + y/b = 2."),
          Q("m11c9-2-18", 18, "9.2 Q18", "R(h, k) divides a line segment between the axes in the ratio 1 : 2. Find the equation of the line."),
          Q("m11c9-2-19", 19, "9.2 Q19", "Using the equation of a line, prove that (3, 0), (–2, –2) and (8, 2) are collinear.")
        ]),
        sec("Exercise 9.3", "straight lines class 11 maths exercise 9.3", [
          Q("m11c9-3-1", 1, "9.3 Q1", "Reduce to slope-intercept form and find the slope and y-intercept: (i) x + 7y = 0 (ii) 6x + 3y – 5 = 0 (iii) y = 0.", {"parts":["(i) x + 7y = 0","(ii) 6x + 3y – 5 = 0","(iii) y = 0"]}),
          Q("m11c9-3-2", 2, "9.3 Q2", "Reduce to intercept form and find the intercepts: (i) 3x + 2y – 12 = 0 (ii) 4x – 3y = 6 (iii) 3y + 2 = 0.", {"parts":["(i) 3x + 2y – 12 = 0","(ii) 4x – 3y = 6","(iii) 3y + 2 = 0"]}),
          Q("m11c9-3-3", 3, "9.3 Q3", "Find the distance of (–1, 1) from the line 12(x + 6) = 5(y – 2)."),
          Q("m11c9-3-4", 4, "9.3 Q4", "Find the points on the x-axis whose distance from x/3 + y/4 = 1 is 4 units."),
          Q("m11c9-3-5", 5, "9.3 Q5", "Find the distance between the parallel lines: (i) 15x + 8y – 34 = 0 and 15x + 8y + 31 = 0 (ii) l(x + y) + p = 0 and l(x + y) – r = 0.", {"parts":["(i)","(ii)"]}),
          Q("m11c9-3-6", 6, "9.3 Q6", "Find the equation of the line parallel to 3x – 4y + 2 = 0 through (–2, 3)."),
          Q("m11c9-3-7", 7, "9.3 Q7", "Find the equation of the line perpendicular to x – 7y + 5 = 0 with x-intercept 3."),
          Q("m11c9-3-8", 8, "9.3 Q8", "Find the angles between the lines √3x + y = 1 and x + √3y = 1."),
          Q("m11c9-3-9", 9, "9.3 Q9", "The line through (h, 3) and (4, 1) meets 7x – 9y – 19 = 0 at right angles. Find h."),
          Q("m11c9-3-10", 10, "9.3 Q10", "Prove that the line through (x₁, y₁) parallel to Ax + By + C = 0 is A(x – x₁) + B(y – y₁) = 0."),
          Q("m11c9-3-11", 11, "9.3 Q11", "Two lines through (2, 3) meet at 60°. If one has slope 2, find the equation of the other."),
          Q("m11c9-3-12", 12, "9.3 Q12", "Find the equation of the right bisector of the segment joining (3, 4) and (–1, 2)."),
          Q("m11c9-3-13", 13, "9.3 Q13", "Find the foot of the perpendicular from (–1, 3) to the line 3x – 4y – 16 = 0."),
          Q("m11c9-3-14", 14, "9.3 Q14", "The perpendicular from the origin to y = mx + c meets it at (–1, 2). Find m and c."),
          Q("m11c9-3-15", 15, "9.3 Q15", "p and q are the lengths of the perpendiculars from the origin to x cos θ – y sin θ = k cos 2θ and x sec θ + y cosec θ = k. Prove that p² + 4q² = k²."),
          Q("m11c9-3-16", 16, "9.3 Q16", "In △ABC with A(2, 3), B(4, –1), C(1, 2), find the equation and length of the altitude from A."),
          Q("m11c9-3-17", 17, "9.3 Q17", "p is the length of the perpendicular from the origin to the line with intercepts a and b. Show that 1/p² = 1/a² + 1/b².")
        ]),
        sec("Miscellaneous Exercise", "straight lines class 11 maths miscellaneous exercise", [
          Q("m11c9-m-1", 1, "M.1", "Find k for which (k – 3)x – (4 – k²)y + k² – 7k + 6 = 0 is (a) parallel to the x-axis, (b) parallel to the y-axis, (c) through the origin.", {"parts":["(a) Parallel to the x-axis","(b) Parallel to the y-axis","(c) Through the origin"]}),
          Q("m11c9-m-2", 2, "M.2", "Find the equations of the lines whose intercepts on the axes have sum 1 and product –6."),
          Q("m11c9-m-3", 3, "M.3", "Which points on the y-axis are 4 units from the line x/3 + y/4 = 1?"),
          Q("m11c9-m-4", 4, "M.4", "Find the perpendicular distance from the origin to the line joining (cos θ, sin θ) and (cos φ, sin φ)."),
          Q("m11c9-m-5", 5, "M.5", "Find the line parallel to the y-axis through the point of intersection of x – 7y + 5 = 0 and 3x + y = 0."),
          Q("m11c9-m-6", 6, "M.6", "Find the line perpendicular to x/4 + y/6 = 1 through the point where it meets the y-axis."),
          Q("m11c9-m-7", 7, "M.7", "Find the area of the triangle formed by y – x = 0, x + y = 0 and x – k = 0."),
          Q("m11c9-m-8", 8, "M.8", "Find p so that 3x + y – 2 = 0, px + 2y – 3 = 0 and 2x – y – 3 = 0 meet at one point."),
          Q("m11c9-m-9", 9, "M.9", "If y = m₁x + c₁, y = m₂x + c₂ and y = m₃x + c₃ are concurrent, show that m₁(c₂ – c₃) + m₂(c₃ – c₁) + m₃(c₁ – c₂) = 0."),
          Q("m11c9-m-10", 10, "M.10", "Find the lines through (3, 2) making 45° with x – 2y = 3."),
          Q("m11c9-m-11", 11, "M.11", "Find the line through the intersection of 4x + 7y – 3 = 0 and 2x – 3y + 1 = 0 that has equal intercepts on the axes."),
          Q("m11c9-m-12", 12, "M.12", "Show that the line through the origin making an angle θ with y = mx + c is y/x = (m ± tan θ)/(1 ∓ m tan θ)."),
          Q("m11c9-m-13", 13, "M.13", "In what ratio does x + y = 4 divide the line joining (–1, 1) and (5, 7)?"),
          Q("m11c9-m-14", 14, "M.14", "Find the distance of the line 4x + 7y + 5 = 0 from (1, 2) measured along the line 2x – y = 0."),
          Q("m11c9-m-15", 15, "M.15", "In which direction must a line be drawn through (–1, 2) so that it meets x + y = 4 at a distance of 3 units from this point?"),
          Q("m11c9-m-16", 16, "M.16", "The hypotenuse of a right triangle has ends (1, 3) and (–4, 1). Find equations of the legs that are parallel to the axes."),
          Q("m11c9-m-17", 17, "M.17", "Find the image of (3, 8) in the line x + 3y = 7, taken as a plane mirror."),
          Q("m11c9-m-18", 18, "M.18", "If y = 3x + 1 and 2y = x + 3 are equally inclined to y = mx + 4, find m."),
          Q("m11c9-m-19", 19, "M.19", "The sum of the perpendicular distances of P(x, y) from x + y – 5 = 0 and 3x – 2y + 7 = 0 is always 10. Show that P moves on a line."),
          Q("m11c9-m-20", 20, "M.20", "Find the line equidistant from the parallel lines 9x + 6y – 7 = 0 and 3x + 2y + 6 = 0."),
          Q("m11c9-m-21", 21, "M.21", "A ray through (1, 2) reflects on the x-axis at A and passes through (5, 3). Find A."),
          Q("m11c9-m-22", 22, "M.22", "Prove that the product of the perpendiculars from (√(a² – b²), 0) and (–√(a² – b²), 0) to (x/a) cos θ + (y/b) sin θ = 1 is b²."),
          Q("m11c9-m-23", 23, "M.23", "A person at the junction of 2x – 3y + 4 = 0 and 3x + 4y – 5 = 0 wants to reach the path 6x – 7y + 8 = 0 in the least time. Find the equation of the path to follow.")
        ])
      ]
    },
    {
      no: 10, title: "Conic Sections", kind: 'Chapter 10',
      context: "Class 11 Mathematics (NCERT) Chapter 10, Conic Sections. Circle (x – h)² + (y – k)² = r². Parabola y² = 4ax, x² = 4ay: focus, directrix, latus rectum 4a. Ellipse x²/a² + y²/b² = 1 with c² = a² – b², e = c/a < 1, latus rectum 2b²/a. Hyperbola x²/a² – y²/b² = 1 with c² = a² + b², e > 1, latus rectum 2b²/a.",
      sections: [
        sec("Exercise 10.1", "conic sections class 11 maths exercise 10.1", [
          Q("m11c10-1-1", 1, "10.1 Q1", "Find the equation of the circle with centre (0, 2) and radius 2."),
          Q("m11c10-1-2", 2, "10.1 Q2", "Find the equation of the circle with centre (–2, 3) and radius 4."),
          Q("m11c10-1-3", 3, "10.1 Q3", "Find the equation of the circle with centre (1/2, 1/4) and radius 1/12."),
          Q("m11c10-1-4", 4, "10.1 Q4", "Find the equation of the circle with centre (1, 1) and radius √2."),
          Q("m11c10-1-5", 5, "10.1 Q5", "Find the equation of the circle with centre (–a, –b) and radius √(a² – b²)."),
          Q("m11c10-1-6", 6, "10.1 Q6", "Find the centre and radius of the circle (x + 5)² + (y – 3)² = 36."),
          Q("m11c10-1-7", 7, "10.1 Q7", "Find the centre and radius of the circle x² + y² – 4x – 8y – 45 = 0."),
          Q("m11c10-1-8", 8, "10.1 Q8", "Find the centre and radius of the circle x² + y² – 8x + 10y – 12 = 0."),
          Q("m11c10-1-9", 9, "10.1 Q9", "Find the centre and radius of the circle 2x² + 2y² – x = 0."),
          Q("m11c10-1-10", 10, "10.1 Q10", "Find the circle through (4, 1) and (6, 5) with centre on 4x + y = 16."),
          Q("m11c10-1-11", 11, "10.1 Q11", "Find the circle through (2, 3) and (–1, 1) with centre on x – 3y – 11 = 0."),
          Q("m11c10-1-12", 12, "10.1 Q12", "Find the circles of radius 5 with centre on the x-axis and passing through (2, 3)."),
          Q("m11c10-1-13", 13, "10.1 Q13", "Find the circle through (0, 0) making intercepts a and b on the coordinate axes."),
          Q("m11c10-1-14", 14, "10.1 Q14", "Find the circle with centre (2, 2) passing through (4, 5)."),
          Q("m11c10-1-15", 15, "10.1 Q15", "Does the point (–2.5, 3.5) lie inside, outside or on the circle x² + y² = 25?")
        ]),
        sec("Exercise 10.2", "conic sections class 11 maths exercise 10.2", [
          Q("m11c10-2-1", 1, "10.2 Q1", "Find the focus, axis, directrix and length of the latus rectum of y² = 12x."),
          Q("m11c10-2-2", 2, "10.2 Q2", "Find the focus, axis, directrix and length of the latus rectum of x² = 6y."),
          Q("m11c10-2-3", 3, "10.2 Q3", "Find the focus, axis, directrix and length of the latus rectum of y² = –8x."),
          Q("m11c10-2-4", 4, "10.2 Q4", "Find the focus, axis, directrix and length of the latus rectum of x² = –16y."),
          Q("m11c10-2-5", 5, "10.2 Q5", "Find the focus, axis, directrix and length of the latus rectum of y² = 10x."),
          Q("m11c10-2-6", 6, "10.2 Q6", "Find the focus, axis, directrix and length of the latus rectum of x² = –9y."),
          Q("m11c10-2-7", 7, "10.2 Q7", "Find the equation of the parabola with focus (6, 0) and directrix x = –6."),
          Q("m11c10-2-8", 8, "10.2 Q8", "Find the equation of the parabola with focus (0, –3) and directrix y = 3."),
          Q("m11c10-2-9", 9, "10.2 Q9", "Find the equation of the parabola with vertex (0, 0) and focus (3, 0)."),
          Q("m11c10-2-10", 10, "10.2 Q10", "Find the equation of the parabola with vertex (0, 0) and focus (–2, 0)."),
          Q("m11c10-2-11", 11, "10.2 Q11", "Find the equation of the parabola with vertex (0, 0), passing through (2, 3), axis along the x-axis."),
          Q("m11c10-2-12", 12, "10.2 Q12", "Find the equation of the parabola with vertex (0, 0), passing through (5, 2), symmetric about the y-axis.")
        ]),
        sec("Exercise 10.3", "conic sections class 11 maths exercise 10.3", [
          Q("m11c10-3-1", 1, "10.3 Q1", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse x²/36 + y²/16 = 1."),
          Q("m11c10-3-2", 2, "10.3 Q2", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse x²/4 + y²/25 = 1."),
          Q("m11c10-3-3", 3, "10.3 Q3", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse x²/16 + y²/9 = 1."),
          Q("m11c10-3-4", 4, "10.3 Q4", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse x²/25 + y²/100 = 1."),
          Q("m11c10-3-5", 5, "10.3 Q5", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse x²/49 + y²/36 = 1."),
          Q("m11c10-3-6", 6, "10.3 Q6", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse x²/100 + y²/400 = 1."),
          Q("m11c10-3-7", 7, "10.3 Q7", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse 36x² + 4y² = 144."),
          Q("m11c10-3-8", 8, "10.3 Q8", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse 16x² + y² = 16."),
          Q("m11c10-3-9", 9, "10.3 Q9", "Find the foci, vertices, lengths of the axes, eccentricity and latus rectum of the ellipse 4x² + 9y² = 36."),
          Q("m11c10-3-10", 10, "10.3 Q10", "Find the equation of the ellipse with vertices (±5, 0) and foci (±4, 0)."),
          Q("m11c10-3-11", 11, "10.3 Q11", "Find the equation of the ellipse with vertices (0, ±13) and foci (0, ±5)."),
          Q("m11c10-3-12", 12, "10.3 Q12", "Find the equation of the ellipse with vertices (±6, 0) and foci (±4, 0)."),
          Q("m11c10-3-13", 13, "10.3 Q13", "Find the equation of the ellipse with ends of the major axis (±3, 0) and ends of the minor axis (0, ±2)."),
          Q("m11c10-3-14", 14, "10.3 Q14", "Find the equation of the ellipse with ends of the major axis (0, ±√5) and ends of the minor axis (±1, 0)."),
          Q("m11c10-3-15", 15, "10.3 Q15", "Find the equation of the ellipse with major axis of length 26 and foci (±5, 0)."),
          Q("m11c10-3-16", 16, "10.3 Q16", "Find the equation of the ellipse with minor axis of length 16 and foci (0, ±6)."),
          Q("m11c10-3-17", 17, "10.3 Q17", "Find the equation of the ellipse with foci (±3, 0) and a = 4."),
          Q("m11c10-3-18", 18, "10.3 Q18", "Find the equation of the ellipse with b = 3, c = 4, centre at the origin and foci on the x-axis."),
          Q("m11c10-3-19", 19, "10.3 Q19", "Find the equation of the ellipse with centre (0, 0), major axis on the y-axis, passing through (3, 2) and (1, 6)."),
          Q("m11c10-3-20", 20, "10.3 Q20", "Find the equation of the ellipse with major axis on the x-axis, passing through (4, 3) and (6, 2).")
        ]),
        sec("Exercise 10.4", "conic sections class 11 maths exercise 10.4", [
          Q("m11c10-4-1", 1, "10.4 Q1", "Find the foci, vertices, eccentricity and latus rectum of the hyperbola x²/16 – y²/9 = 1."),
          Q("m11c10-4-2", 2, "10.4 Q2", "Find the foci, vertices, eccentricity and latus rectum of the hyperbola y²/9 – x²/27 = 1."),
          Q("m11c10-4-3", 3, "10.4 Q3", "Find the foci, vertices, eccentricity and latus rectum of the hyperbola 9y² – 4x² = 36."),
          Q("m11c10-4-4", 4, "10.4 Q4", "Find the foci, vertices, eccentricity and latus rectum of the hyperbola 16x² – 9y² = 576."),
          Q("m11c10-4-5", 5, "10.4 Q5", "Find the foci, vertices, eccentricity and latus rectum of the hyperbola 5y² – 9x² = 36."),
          Q("m11c10-4-6", 6, "10.4 Q6", "Find the foci, vertices, eccentricity and latus rectum of the hyperbola 49y² – 16x² = 784."),
          Q("m11c10-4-7", 7, "10.4 Q7", "Find the equation of the hyperbola with vertices (±2, 0) and foci (±3, 0)."),
          Q("m11c10-4-8", 8, "10.4 Q8", "Find the equation of the hyperbola with vertices (0, ±5) and foci (0, ±8)."),
          Q("m11c10-4-9", 9, "10.4 Q9", "Find the equation of the hyperbola with vertices (0, ±3) and foci (0, ±5)."),
          Q("m11c10-4-10", 10, "10.4 Q10", "Find the equation of the hyperbola with foci (±5, 0) and transverse axis of length 8."),
          Q("m11c10-4-11", 11, "10.4 Q11", "Find the equation of the hyperbola with foci (0, ±13) and conjugate axis of length 24."),
          Q("m11c10-4-12", 12, "10.4 Q12", "Find the equation of the hyperbola with foci (±3√5, 0) and latus rectum of length 8."),
          Q("m11c10-4-13", 13, "10.4 Q13", "Find the equation of the hyperbola with foci (±4, 0) and latus rectum of length 12."),
          Q("m11c10-4-14", 14, "10.4 Q14", "Find the equation of the hyperbola with vertices (±7, 0) and e = 4/3."),
          Q("m11c10-4-15", 15, "10.4 Q15", "Find the equation of the hyperbola with foci (0, ±√10), passing through (2, 3).")
        ]),
        sec("Miscellaneous Exercise", "conic sections class 11 maths miscellaneous exercise", [
          Q("m11c10-m-1", 1, "M.1", "A parabolic reflector is 20 cm in diameter and 5 cm deep. Find the focus."),
          Q("m11c10-m-2", 2, "M.2", "A parabolic arch with a vertical axis is 10 m high and 5 m wide at the base. How wide is it 2 m below its vertex?"),
          Q("m11c10-m-3", 3, "M.3", "The cable of a suspension bridge is a parabola. The horizontal roadway is 100 m long, the longest supporting wire is 30 m and the shortest 6 m. Find the wire 18 m from the middle."),
          Q("m11c10-m-4", 4, "M.4", "A semi-elliptical arch is 8 m wide and 2 m high at the centre. Find its height 1.5 m from one end."),
          Q("m11c10-m-5", 5, "M.5", "A rod 12 cm long moves with its ends on the coordinate axes. Find the locus of the point P on it 3 cm from the end on the x-axis."),
          Q("m11c10-m-6", 6, "M.6", "Find the area of the triangle formed by joining the vertex of x² = 12y to the ends of its latus rectum."),
          Q("m11c10-m-7", 7, "M.7", "A man running a racecourse notes that the sum of his distances from two flag posts is always 10 m and the posts are 8 m apart. Find the equation of the path he traces."),
          Q("m11c10-m-8", 8, "M.8", "An equilateral triangle is inscribed in y² = 4ax with one vertex at the vertex of the parabola. Find the side of the triangle.")
        ])
      ]
    },
    {
      no: 11, title: "Introduction to Three Dimensional Geometry", kind: 'Chapter 11',
      context: "Class 11 Mathematics (NCERT) Chapter 11, Introduction to Three Dimensional Geometry. Three axes, three coordinate planes, eight octants. Distance PQ = √[(x₂ – x₁)² + (y₂ – y₁)² + (z₂ – z₁)²].",
      sections: [
        sec("Exercise 11.1", "three dimensional geometry class 11 maths exercise 11.1", [
          Q("m11c11-1-1", 1, "11.1 Q1", "A point lies on the x-axis. What are its y-coordinate and z-coordinate?"),
          Q("m11c11-1-2", 2, "11.1 Q2", "A point lies in the XZ-plane. What can you say about its y-coordinate?"),
          Q("m11c11-1-3", 3, "11.1 Q3", "Name the octants in which these points lie: (1, 2, 3), (4, –2, 3), (4, –2, –5), (4, 2, –5), (–4, 2, –5), (–4, 2, 5), (–3, –1, 6), (–2, –4, –7)."),
          Q("m11c11-1-4", 4, "11.1 Q4", "Fill in the blanks: (i) The x-axis and y-axis together determine a plane called ____. (ii) Coordinates of points in the XY-plane are of the form ____. (iii) The coordinate planes divide space into ____ octants.")
        ]),
        sec("Exercise 11.2", "three dimensional geometry class 11 maths exercise 11.2", [
          Q("m11c11-2-1", 1, "11.2 Q1", "Find the distance between the pairs of points: (i) (2, 3, 5) and (4, 3, 1) (ii) (–3, 7, 2) and (2, 4, –1) (iii) (–1, 3, –4) and (1, –3, 4) (iv) (2, –1, 3) and (–2, 1, 3).", {"parts":["(i)","(ii)","(iii)","(iv)"]}),
          Q("m11c11-2-2", 2, "11.2 Q2", "Show that the points (–2, 3, 5), (1, 2, 3) and (7, 0, –1) are collinear."),
          Q("m11c11-2-3", 3, "11.2 Q3", "Verify: (i) (0, 7, –10), (1, 6, –6) and (4, 9, –6) are the vertices of an isosceles triangle. (ii) (0, 7, 10), (–1, 6, 6) and (–4, 9, 6) are the vertices of a right angled triangle. (iii) (–1, 2, 1), (1, –2, 5), (4, –7, 8) and (2, –3, 4) are the vertices of a parallelogram.", {"parts":["(i)","(ii)","(iii)"]}),
          Q("m11c11-2-4", 4, "11.2 Q4", "Find the equation of the set of points equidistant from (1, 2, 3) and (3, 2, –1)."),
          Q("m11c11-2-5", 5, "11.2 Q5", "Find the equation of the set of points P, the sum of whose distances from A(4, 0, 0) and B(–4, 0, 0) is equal to 10.")
        ]),
        sec("Miscellaneous Exercise", "three dimensional geometry class 11 maths miscellaneous exercise", [
          Q("m11c11-m-1", 1, "M.1", "Three vertices of a parallelogram ABCD are A(3, –1, 2), B(1, 2, –4) and C(–1, 1, 2). Find the fourth vertex."),
          Q("m11c11-m-2", 2, "M.2", "Find the lengths of the medians of the triangle with vertices A(0, 0, 6), B(0, 4, 0) and C(6, 0, 0)."),
          Q("m11c11-m-3", 3, "M.3", "The origin is the centroid of triangle PQR with P(2a, 2, 6), Q(–4, 3b, –10) and R(8, 14, 2c). Find a, b and c."),
          Q("m11c11-m-4", 4, "M.4", "If A and B are the points (3, 4, 5) and (–1, 3, –7), find the equation of the set of points P such that PA² + PB² = k², where k is a constant.")
        ])
      ]
    },
    {
      no: 12, title: "Limits and Derivatives", kind: 'Chapter 12',
      context: "Class 11 Mathematics (NCERT) Chapter 12, Limits and Derivatives. Left and right limits; lim (xⁿ – aⁿ)/(x – a) = naⁿ⁻¹; lim sin x/x = 1; derivative f′(x) = lim (h → 0) [f(x + h) – f(x)]/h; product and quotient rules.",
      sections: [
        sec("Exercise 12.1", "limits and derivatives class 11 maths exercise 12.1", [
          Q("m11c12-1-1", 1, "12.1 Q1", "Evaluate: lim (x → 3) of x + 3."),
          Q("m11c12-1-2", 2, "12.1 Q2", "Evaluate: lim (x → π) of x – 22/7."),
          Q("m11c12-1-3", 3, "12.1 Q3", "Evaluate: lim (r → 1) of πr²."),
          Q("m11c12-1-4", 4, "12.1 Q4", "Evaluate: lim (x → 4) of (4x + 3)/(x – 2)."),
          Q("m11c12-1-5", 5, "12.1 Q5", "Evaluate: lim (x → –1) of (x¹⁰ + x⁵ + 1)/(x – 1)."),
          Q("m11c12-1-6", 6, "12.1 Q6", "Evaluate: lim (x → 0) of [(x + 1)⁵ – 1]/x."),
          Q("m11c12-1-7", 7, "12.1 Q7", "Evaluate: lim (x → 2) of (3x² – x – 10)/(x² – 4)."),
          Q("m11c12-1-8", 8, "12.1 Q8", "Evaluate: lim (x → 3) of (x⁴ – 81)/(2x² – 5x – 3)."),
          Q("m11c12-1-9", 9, "12.1 Q9", "Evaluate: lim (x → 0) of (ax + b)/(cx + 1)."),
          Q("m11c12-1-10", 10, "12.1 Q10", "Evaluate: lim (z → 1) of (z^(1/3) – 1)/(z^(1/6) – 1)."),
          Q("m11c12-1-11", 11, "12.1 Q11", "Evaluate: lim (x → 1) of (ax² + bx + c)/(cx² + bx + a), a + b + c ≠ 0."),
          Q("m11c12-1-12", 12, "12.1 Q12", "Evaluate: lim (x → –2) of (1/x + 1/2)/(x + 2)."),
          Q("m11c12-1-13", 13, "12.1 Q13", "Evaluate: lim (x → 0) of sin ax/(bx)."),
          Q("m11c12-1-14", 14, "12.1 Q14", "Evaluate: lim (x → 0) of sin ax/sin bx, a, b ≠ 0."),
          Q("m11c12-1-15", 15, "12.1 Q15", "Evaluate: lim (x → π) of sin(π – x)/[π(π – x)]."),
          Q("m11c12-1-16", 16, "12.1 Q16", "Evaluate: lim (x → 0) of cos x/(π – x)."),
          Q("m11c12-1-17", 17, "12.1 Q17", "Evaluate: lim (x → 0) of (cos 2x – 1)/(cos x – 1)."),
          Q("m11c12-1-18", 18, "12.1 Q18", "Evaluate: lim (x → 0) of (ax + x cos x)/(b sin x)."),
          Q("m11c12-1-19", 19, "12.1 Q19", "Evaluate: lim (x → 0) of x sec x."),
          Q("m11c12-1-20", 20, "12.1 Q20", "Evaluate: lim (x → 0) of (sin ax + bx)/(ax + sin bx), a, b, a + b ≠ 0."),
          Q("m11c12-1-21", 21, "12.1 Q21", "Evaluate: lim (x → 0) of (cosec x – cot x)."),
          Q("m11c12-1-22", 22, "12.1 Q22", "Evaluate: lim (x → π/2) of tan 2x/(x – π/2)."),
          Q("m11c12-1-23", 23, "12.1 Q23", "Find lim (x → 0) f(x) and lim (x → 1) f(x), where f(x) = 2x + 3 for x ≤ 0 and f(x) = 3(x + 1) for x > 0."),
          Q("m11c12-1-24", 24, "12.1 Q24", "Find lim (x → 1) f(x), where f(x) = x² – 1 for x ≤ 1 and f(x) = –x² – 1 for x > 1."),
          Q("m11c12-1-25", 25, "12.1 Q25", "Evaluate lim (x → 0) f(x), where f(x) = |x|/x for x ≠ 0 and f(0) = 0."),
          Q("m11c12-1-26", 26, "12.1 Q26", "Find lim (x → 0) f(x), where f(x) = x/|x| for x ≠ 0 and f(0) = 0."),
          Q("m11c12-1-27", 27, "12.1 Q27", "Find lim (x → 5) f(x), where f(x) = |x| – 5."),
          Q("m11c12-1-28", 28, "12.1 Q28", "Suppose f(x) = a + bx for x < 1, f(1) = 4 and f(x) = b – ax for x > 1. If lim (x → 1) f(x) = f(1), what are the possible values of a and b?"),
          Q("m11c12-1-29", 29, "12.1 Q29", "Let a₁, a₂, ..., aₙ be fixed real numbers and f(x) = (x – a₁)(x – a₂)...(x – aₙ). What is lim (x → a₁) f(x)? For some a ≠ a₁, a₂, ..., aₙ, compute lim (x → a) f(x)."),
          Q("m11c12-1-30", 30, "12.1 Q30", "If f(x) = x + 1 for x < 0, f(0) = 0 and f(x) = x – 1 for x > 0, for what value(s) of a does lim (x → a) f(x) exist?"),
          Q("m11c12-1-31", 31, "12.1 Q31", "If f(x) satisfies lim (x → 1) [f(x) – 2]/(x² – 1) = π, evaluate lim (x → 1) f(x)."),
          Q("m11c12-1-32", 32, "12.1 Q32", "If f(x) = mx² + n for x < 0, f(x) = nx + m for 0 ≤ x ≤ 1 and f(x) = nx³ + m for x > 1, for what integers m and n do both lim (x → 0) f(x) and lim (x → 1) f(x) exist?")
        ]),
        sec("Exercise 12.2", "limits and derivatives class 11 maths exercise 12.2", [
          Q("m11c12-2-1", 1, "12.2 Q1", "Find the derivative of x² – 2 at x = 10."),
          Q("m11c12-2-2", 2, "12.2 Q2", "Find the derivative of x at x = 1."),
          Q("m11c12-2-3", 3, "12.2 Q3", "Find the derivative of 99x at x = 100."),
          Q("m11c12-2-4", 4, "12.2 Q4", "Find the derivative from first principle: (i) x³ – 27 (ii) (x – 1)(x – 2) (iii) 1/x² (iv) (x + 1)/(x – 1).", {"parts":["(i)","(ii)","(iii)","(iv)"]}),
          Q("m11c12-2-5", 5, "12.2 Q5", "For f(x) = x¹⁰⁰/100 + x⁹⁹/99 + ... + x²/2 + x + 1, prove that f′(1) = 100 f′(0)."),
          Q("m11c12-2-6", 6, "12.2 Q6", "Find the derivative of xⁿ + axⁿ⁻¹ + a²xⁿ⁻² + ... + aⁿ⁻¹x + aⁿ for a fixed real number a."),
          Q("m11c12-2-7", 7, "12.2 Q7", "For constants a and b, find the derivative of: (i) (x – a)(x – b) (ii) (ax² + b)² (iii) (x – a)/(x – b).", {"parts":["(i)","(ii)","(iii)"]}),
          Q("m11c12-2-8", 8, "12.2 Q8", "Find the derivative of (xⁿ – aⁿ)/(x – a) for a constant a."),
          Q("m11c12-2-9", 9, "12.2 Q9", "Find the derivative of: (i) 2x – 3/4 (ii) (5x³ + 3x – 1)(x – 1) (iii) x⁻³(5 + 3x) (iv) x⁵(3 – 6x⁻⁹) (v) x⁻⁴(3 – 4x⁻⁵) (vi) 2/(x + 1) – x²/(3x – 1).", {"parts":["(i)","(ii)","(iii)","(iv)","(v)","(vi)"]}),
          Q("m11c12-2-10", 10, "12.2 Q10", "Find the derivative of cos x from first principle."),
          Q("m11c12-2-11", 11, "12.2 Q11", "Find the derivative of: (i) sin x cos x (ii) sec x (iii) 5 sec x + 4 cos x (iv) cosec x (v) 3 cot x + 5 cosec x (vi) 5 sin x – 6 cos x + 7 (vii) 2 tan x – 7 sec x.", {"parts":["(i)","(ii)","(iii)","(iv)","(v)","(vi)","(vii)"]})
        ]),
        sec("Miscellaneous Exercise", "limits and derivatives class 11 maths miscellaneous exercise", [
          Q("m11c12-m-1", 1, "M.1", "Find the derivative from first principle: (i) –x (ii) (–x)⁻¹ (iii) sin(x + 1) (iv) cos(x – π/8).", {"parts":["(i)","(ii)","(iii)","(iv)"]}),
          Q("m11c12-m-2", 2, "M.2", "Find the derivative of (x + a)."),
          Q("m11c12-m-3", 3, "M.3", "Find the derivative of (px + q)(r/x + s)."),
          Q("m11c12-m-4", 4, "M.4", "Find the derivative of (ax + b)(cx + d)²."),
          Q("m11c12-m-5", 5, "M.5", "Find the derivative of (ax + b)/(cx + d)."),
          Q("m11c12-m-6", 6, "M.6", "Find the derivative of (1 + 1/x)/(1 – 1/x)."),
          Q("m11c12-m-7", 7, "M.7", "Find the derivative of 1/(ax² + bx + c)."),
          Q("m11c12-m-8", 8, "M.8", "Find the derivative of (ax + b)/(px² + qx + r)."),
          Q("m11c12-m-9", 9, "M.9", "Find the derivative of (px² + qx + r)/(ax + b)."),
          Q("m11c12-m-10", 10, "M.10", "Find the derivative of a/x⁴ – b/x² + cos x."),
          Q("m11c12-m-11", 11, "M.11", "Find the derivative of 4√x – 2."),
          Q("m11c12-m-12", 12, "M.12", "Find the derivative of (ax + b)ⁿ."),
          Q("m11c12-m-13", 13, "M.13", "Find the derivative of (ax + b)ⁿ(cx + d)ᵐ."),
          Q("m11c12-m-14", 14, "M.14", "Find the derivative of sin(x + a)."),
          Q("m11c12-m-15", 15, "M.15", "Find the derivative of cosec x cot x."),
          Q("m11c12-m-16", 16, "M.16", "Find the derivative of cos x/(1 + sin x)."),
          Q("m11c12-m-17", 17, "M.17", "Find the derivative of (sin x + cos x)/(sin x – cos x)."),
          Q("m11c12-m-18", 18, "M.18", "Find the derivative of (sec x – 1)/(sec x + 1)."),
          Q("m11c12-m-19", 19, "M.19", "Find the derivative of sinⁿ x."),
          Q("m11c12-m-20", 20, "M.20", "Find the derivative of (a + b sin x)/(c + d cos x)."),
          Q("m11c12-m-21", 21, "M.21", "Find the derivative of sin(x + a)/cos x."),
          Q("m11c12-m-22", 22, "M.22", "Find the derivative of x⁴(5 sin x – 3 cos x)."),
          Q("m11c12-m-23", 23, "M.23", "Find the derivative of (x² + 1) cos x."),
          Q("m11c12-m-24", 24, "M.24", "Find the derivative of (ax² + sin x)(p + q cos x)."),
          Q("m11c12-m-25", 25, "M.25", "Find the derivative of (x + cos x)(x – tan x)."),
          Q("m11c12-m-26", 26, "M.26", "Find the derivative of (4x + 5 sin x)/(3x + 7 cos x)."),
          Q("m11c12-m-27", 27, "M.27", "Find the derivative of x² cos(π/4)/sin x."),
          Q("m11c12-m-28", 28, "M.28", "Find the derivative of x/(1 + tan x)."),
          Q("m11c12-m-29", 29, "M.29", "Find the derivative of (x + sec x)(x – tan x)."),
          Q("m11c12-m-30", 30, "M.30", "Find the derivative of x/sinⁿ x.")
        ])
      ]
    },
    {
      no: 13, title: "Statistics", kind: 'Chapter 13',
      context: "Class 11 Mathematics (NCERT) Chapter 13, Statistics. Mean deviation about mean or median = Σf|x – a|/N. Median of grouped data = l + (N/2 – C)/f × h. Variance σ² = Σf(x – x̄)²/N; standard deviation σ = √σ².",
      sections: [
        sec("Exercise 13.1", "statistics class 11 maths exercise 13.1", [
          Q("m11c13-1-1", 1, "13.1 Q1", "Find the mean deviation about the mean for the data: 4, 7, 8, 9, 10, 12, 13, 17."),
          Q("m11c13-1-2", 2, "13.1 Q2", "Find the mean deviation about the mean for the data: 38, 70, 48, 40, 42, 55, 63, 46, 54, 44."),
          Q("m11c13-1-3", 3, "13.1 Q3", "Find the mean deviation about the median for the data: 13, 17, 16, 14, 11, 13, 10, 16, 11, 18, 12, 17."),
          Q("m11c13-1-4", 4, "13.1 Q4", "Find the mean deviation about the median for the data: 36, 72, 46, 42, 60, 45, 53, 46, 51, 49."),
          Q("m11c13-1-5", 5, "13.1 Q5", "Find the mean deviation about the mean for the data: xᵢ: 5, 10, 15, 20, 25; fᵢ: 7, 4, 6, 3, 5."),
          Q("m11c13-1-6", 6, "13.1 Q6", "Find the mean deviation about the mean for the data: xᵢ: 10, 30, 50, 70, 90; fᵢ: 4, 24, 28, 16, 8."),
          Q("m11c13-1-7", 7, "13.1 Q7", "Find the mean deviation about the median for the data: xᵢ: 5, 7, 9, 10, 12, 15; fᵢ: 8, 6, 2, 2, 2, 6."),
          Q("m11c13-1-8", 8, "13.1 Q8", "Find the mean deviation about the median for the data: xᵢ: 15, 21, 27, 30, 35; fᵢ: 3, 5, 6, 7, 8."),
          Q("m11c13-1-9", 9, "13.1 Q9", "Find the mean deviation about the mean for the data. Income per day (in ₹): 0–100, 100–200, 200–300, 300–400, 400–500, 500–600, 600–700, 700–800; Number of persons: 4, 8, 9, 10, 7, 5, 4, 3."),
          Q("m11c13-1-10", 10, "13.1 Q10", "Find the mean deviation about the mean for the data. Height (in cm): 95–105, 105–115, 115–125, 125–135, 135–145, 145–155; Number of boys: 9, 13, 26, 30, 12, 10."),
          Q("m11c13-1-11", 11, "13.1 Q11", "Find the mean deviation about the median for the data. Marks: 0–10, 10–20, 20–30, 30–40, 40–50, 50–60; Number of girls: 6, 8, 14, 16, 4, 2."),
          Q("m11c13-1-12", 12, "13.1 Q12", "Calculate the mean deviation about the median age for 100 persons. Age (in years): 16–20, 21–25, 26–30, 31–35, 36–40, 41–45, 46–50, 51–55; Number: 5, 6, 12, 14, 26, 12, 16, 9.")
        ]),
        sec("Exercise 13.2", "statistics class 11 maths exercise 13.2", [
          Q("m11c13-2-1", 1, "13.2 Q1", "Find the mean and variance for the data 6, 7, 10, 12, 13, 4, 8, 12."),
          Q("m11c13-2-2", 2, "13.2 Q2", "Find the mean and variance of the first n natural numbers."),
          Q("m11c13-2-3", 3, "13.2 Q3", "Find the mean and variance for the first 10 multiples of 3."),
          Q("m11c13-2-4", 4, "13.2 Q4", "Find the mean and variance for the data: xᵢ: 6, 10, 14, 18, 24, 28, 30; fᵢ: 2, 4, 7, 12, 8, 4, 3."),
          Q("m11c13-2-5", 5, "13.2 Q5", "Find the mean and variance for the data: xᵢ: 92, 93, 97, 98, 102, 104, 109; fᵢ: 3, 2, 3, 2, 6, 3, 3."),
          Q("m11c13-2-6", 6, "13.2 Q6", "Find the mean and standard deviation using the short-cut method: xᵢ: 60, 61, 62, 63, 64, 65, 66, 67, 68; fᵢ: 2, 1, 12, 29, 25, 12, 10, 4, 5."),
          Q("m11c13-2-7", 7, "13.2 Q7", "Find the mean and variance. Classes: 0–30, 30–60, 60–90, 90–120, 120–150, 150–180, 180–210; frequencies: 2, 3, 5, 10, 3, 5, 2."),
          Q("m11c13-2-8", 8, "13.2 Q8", "Find the mean and variance. Classes: 0–10, 10–20, 20–30, 30–40, 40–50; frequencies: 5, 8, 15, 16, 6."),
          Q("m11c13-2-9", 9, "13.2 Q9", "Find the mean, variance and standard deviation by the short-cut method. Height (in cm): 70–75, 75–80, 80–85, 85–90, 90–95, 95–100, 100–105, 105–110, 110–115; number of children: 3, 4, 7, 7, 15, 9, 6, 6, 3."),
          Q("m11c13-2-10", 10, "13.2 Q10", "The diameters of circles (in mm) are: 33–36, 37–40, 41–44, 45–48, 49–52; number of circles: 15, 17, 21, 22, 25. Calculate the standard deviation and mean diameter.")
        ]),
        sec("Miscellaneous Exercise", "statistics class 11 maths miscellaneous exercise", [
          Q("m11c13-m-1", 1, "M.1", "The mean and variance of eight observations are 9 and 9.25. Six of them are 6, 7, 10, 12, 12, 13. Find the remaining two."),
          Q("m11c13-m-2", 2, "M.2", "The mean and variance of 7 observations are 8 and 16. Five of them are 2, 4, 10, 12, 14. Find the remaining two."),
          Q("m11c13-m-3", 3, "M.3", "The mean and standard deviation of six observations are 8 and 4. If each observation is multiplied by 3, find the new mean and new standard deviation."),
          Q("m11c13-m-4", 4, "M.4", "Given that x̄ is the mean and σ² is the variance of n observations x₁, x₂, ..., xₙ, prove that the mean and variance of ax₁, ax₂, ..., axₙ are ax̄ and a²σ² (a ≠ 0)."),
          Q("m11c13-m-5", 5, "M.5", "The mean and standard deviation of 20 observations are 10 and 2. On rechecking, the observation 8 was found to be incorrect. Find the correct mean and standard deviation if (i) the wrong item is omitted (ii) it is replaced by 12.", {"parts":["(i)","(ii)"]}),
          Q("m11c13-m-6", 6, "M.6", "The mean and standard deviation of 100 observations were found to be 20 and 3. Later three observations, recorded as 21, 21 and 18, were found to be incorrect. Find the mean and standard deviation if these are omitted.")
        ])
      ]
    },
    {
      no: 14, title: "Probability", kind: 'Chapter 14',
      context: "Class 11 Mathematics (NCERT) Chapter 14, Probability. Events as subsets of the sample space; mutually exclusive and exhaustive events; P(A ∪ B) = P(A) + P(B) – P(A ∩ B); P(not A) = 1 – P(A).",
      sections: [
        sec("Exercise 14.1", "probability class 11 maths exercise 14.1", [
          Q("m11c14-1-1", 1, "14.1 Q1", "A die is rolled. Let E be the event \"die shows 4\" and F be the event \"die shows even number\". Are E and F mutually exclusive?"),
          Q("m11c14-1-2", 2, "14.1 Q2", "A die is thrown. Describe the events: (i) A: a number less than 7 (ii) B: a number greater than 7 (iii) C: a multiple of 3 (iv) D: a number less than 4 (v) E: an even number greater than 4 (vi) F: a number not less than 3. Also find A ∪ B, A ∩ B, B ∪ C, E ∩ F, D ∩ E, A – C, D – E, E ∩ F′, F′.", {"parts":["(i)","(ii)","(iii)","(iv)","(v)","(vi)"]}),
          Q("m11c14-1-3", 3, "14.1 Q3", "A pair of dice is rolled. A: the sum is greater than 8; B: 2 occurs on either die; C: the sum is at least 7 and a multiple of 3. Which pairs of these events are mutually exclusive?"),
          Q("m11c14-1-4", 4, "14.1 Q4", "Three coins are tossed once. A: three heads show; B: two heads and one tail show; C: three tails show; D: a head shows on the first coin. Which events are (i) mutually exclusive (ii) simple (iii) compound?"),
          Q("m11c14-1-5", 5, "14.1 Q5", "Three coins are tossed. Describe: (i) two events which are mutually exclusive (ii) three events which are mutually exclusive and exhaustive (iii) two events which are not mutually exclusive (iv) two events which are mutually exclusive but not exhaustive (v) three events which are mutually exclusive but not exhaustive.", {"parts":["(i)","(ii)","(iii)","(iv)","(v)"]}),
          Q("m11c14-1-6", 6, "14.1 Q6", "Two dice are thrown. A: an even number on the first die; B: an odd number on the first die; C: the sum of the numbers is at most 5. Describe the events (i) A′ (ii) not B (iii) A or B (iv) A and B (v) A but not C (vi) B or C (vii) B and C (viii) A ∩ B′ ∩ C′.", {"parts":["(i)","(ii)","(iii)","(iv)","(v)","(vi)","(vii)","(viii)"]}),
          Q("m11c14-1-7", 7, "14.1 Q7", "With the events of question 6, state true or false with reason: (i) A and B are mutually exclusive (ii) A and B are mutually exclusive and exhaustive (iii) A = B′ (iv) A and C are mutually exclusive (v) A and B′ are mutually exclusive (vi) A′, B′, C are mutually exclusive and exhaustive.")
        ]),
        sec("Exercise 14.2", "probability class 11 maths exercise 14.2", [
          Q("m11c14-2-1", 1, "14.2 Q1", "Which of the following cannot be valid assignments of probabilities for the outcomes ω₁ to ω₇ of a sample space S? (a) 0.1, 0.01, 0.05, 0.03, 0.01, 0.2, 0.6 (b) 1/7 each (c) 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7 (d) –0.1, 0.2, 0.3, 0.4, –0.2, 0.1, 0.3 (e) 1/14, 2/14, 3/14, 4/14, 5/14, 6/14, 15/14.", {"parts":["(a)","(b)","(c)","(d)","(e)"]}),
          Q("m11c14-2-2", 2, "14.2 Q2", "A coin is tossed twice. What is the probability that at least one tail occurs?"),
          Q("m11c14-2-3", 3, "14.2 Q3", "A die is thrown. Find the probability of: (i) a prime number (ii) a number greater than or equal to 3 (iii) a number less than or equal to 1 (iv) a number more than 6 (v) a number less than 6.", {"parts":["(i)","(ii)","(iii)","(iv)","(v)"]}),
          Q("m11c14-2-4", 4, "14.2 Q4", "A card is selected from a pack of 52 cards. (a) How many points are there in the sample space? (b) Find the probability that the card is an ace of spades. (c) Find the probability that the card is (i) an ace (ii) a black card.", {"parts":["(a)","(b)","(c)(i)","(c)(ii)"]}),
          Q("m11c14-2-5", 5, "14.2 Q5", "A fair coin with 1 marked on one face and 6 on the other, and a fair die, are tossed together. Find the probability that the sum of the numbers is (i) 3 (ii) 12.", {"parts":["(i)","(ii)"]}),
          Q("m11c14-2-6", 6, "14.2 Q6", "There are four men and six women on a city council. If one member is selected at random for a committee, how likely is it that it is a woman?"),
          Q("m11c14-2-7", 7, "14.2 Q7", "A fair coin is tossed four times. A person wins Re 1 for each head and loses Rs 1.50 for each tail. Find the different amounts of money possible after four tosses and the probability of each."),
          Q("m11c14-2-8", 8, "14.2 Q8", "Three coins are tossed once. Find the probability of getting: (i) 3 heads (ii) 2 heads (iii) at least 2 heads (iv) at most 2 heads (v) no head (vi) 3 tails (vii) exactly 2 tails (viii) no tail (ix) at most 2 tails.", {"parts":["(i)","(ii)","(iii)","(iv)","(v)","(vi)","(vii)","(viii)","(ix)"]}),
          Q("m11c14-2-9", 9, "14.2 Q9", "If 2/11 is the probability of an event A, what is the probability of the event \"not A\"?"),
          Q("m11c14-2-10", 10, "14.2 Q10", "A letter is chosen at random from the word 'ASSASSINATION'. Find the probability that the letter is (i) a vowel (ii) a consonant.", {"parts":["(i)","(ii)"]}),
          Q("m11c14-2-11", 11, "14.2 Q11", "In a lottery, a person chooses six different natural numbers from 1 to 20. If they match the six numbers fixed by the committee, he wins. What is the probability of winning?"),
          Q("m11c14-2-12", 12, "14.2 Q12", "Check whether P(A) and P(B) are consistently defined: (i) P(A) = 0.5, P(B) = 0.7, P(A ∩ B) = 0.6 (ii) P(A) = 0.5, P(B) = 0.4, P(A ∪ B) = 0.8.", {"parts":["(i)","(ii)"]}),
          Q("m11c14-2-13", 13, "14.2 Q13", "Fill in the blanks: (i) P(A) = 1/3, P(B) = 1/5, P(A ∩ B) = 1/15, P(A ∪ B) = ? (ii) P(A) = 0.35, P(B) = ?, P(A ∩ B) = 0.25, P(A ∪ B) = 0.6 (iii) P(A) = 0.5, P(B) = 0.35, P(A ∩ B) = ?, P(A ∪ B) = 0.7.", {"parts":["(i)","(ii)","(iii)"]}),
          Q("m11c14-2-14", 14, "14.2 Q14", "Given P(A) = 3/5 and P(B) = 1/5, find P(A or B) if A and B are mutually exclusive."),
          Q("m11c14-2-15", 15, "14.2 Q15", "E and F are events with P(E) = 1/4, P(F) = 1/2 and P(E and F) = 1/8. Find (i) P(E or F) (ii) P(not E and not F).", {"parts":["(i)","(ii)"]}),
          Q("m11c14-2-16", 16, "14.2 Q16", "Events E and F are such that P(not E or not F) = 0.25. State whether E and F are mutually exclusive."),
          Q("m11c14-2-17", 17, "14.2 Q17", "A and B are events with P(A) = 0.42, P(B) = 0.48 and P(A and B) = 0.16. Determine (i) P(not A) (ii) P(not B) (iii) P(A or B).", {"parts":["(i)","(ii)","(iii)"]}),
          Q("m11c14-2-18", 18, "14.2 Q18", "In Class XI of a school 40% of students study Mathematics and 30% study Biology. 10% study both. Find the probability that a student chosen at random studies Mathematics or Biology."),
          Q("m11c14-2-19", 19, "14.2 Q19", "The probability of passing the first examination is 0.8, the second 0.7, and at least one of them 0.95. What is the probability of passing both?"),
          Q("m11c14-2-20", 20, "14.2 Q20", "The probability that a student passes both English and Hindi is 0.5 and passes neither is 0.1. If the probability of passing English is 0.75, find the probability of passing Hindi."),
          Q("m11c14-2-21", 21, "14.2 Q21", "In a class of 60 students, 30 opted for NCC, 32 for NSS and 24 for both. A student is selected at random. Find the probability that the student (i) opted for NCC or NSS (ii) opted for neither (iii) opted for NSS but not NCC.", {"parts":["(i)","(ii)","(iii)"]})
        ]),
        sec("Miscellaneous Exercise", "probability class 11 maths miscellaneous exercise", [
          Q("m11c14-m-1", 1, "M.1", "A box contains 10 red, 20 blue and 30 green marbles. 5 marbles are drawn. What is the probability that (i) all will be blue (ii) at least one will be green?", {"parts":["(i)","(ii)"]}),
          Q("m11c14-m-2", 2, "M.2", "4 cards are drawn from a well shuffled deck of 52 cards. What is the probability of obtaining 3 diamonds and one spade?"),
          Q("m11c14-m-3", 3, "M.3", "A die has two faces each marked 1, three faces each marked 2 and one face marked 3. If it is rolled once, find (i) P(2) (ii) P(1 or 3) (iii) P(not 3).", {"parts":["(i)","(ii)","(iii)"]}),
          Q("m11c14-m-4", 4, "M.4", "In a lottery 10,000 tickets are sold and ten equal prizes are awarded. What is the probability of not getting a prize if you buy (a) one ticket (b) two tickets (c) 10 tickets?", {"parts":["(a)","(b)","(c)"]}),
          Q("m11c14-m-5", 5, "M.5", "Out of 100 students, two sections of 40 and 60 are formed. You and your friend are among the 100. What is the probability that (a) you both enter the same section (b) you enter different sections?", {"parts":["(a)","(b)"]}),
          Q("m11c14-m-6", 6, "M.6", "Three letters are dictated to three persons and an envelope is addressed to each. The letters are put into the envelopes at random, one in each. Find the probability that at least one letter is in its proper envelope."),
          Q("m11c14-m-7", 7, "M.7", "A and B are events with P(A) = 0.54, P(B) = 0.69 and P(A ∩ B) = 0.35. Find (i) P(A ∪ B) (ii) P(A′ ∩ B′) (iii) P(A ∩ B′) (iv) P(B ∩ A′).", {"parts":["(i)","(ii)","(iii)","(iv)"]}),
          Q("m11c14-m-8", 8, "M.8", "Five persons form a committee: Harish (M, 30), Rohan (M, 33), Sheetal (F, 46), Alis (F, 28), Salim (M, 41). One is selected at random as spokesperson. What is the probability that the spokesperson is male or over 35 years?"),
          Q("m11c14-m-9", 9, "M.9", "Four-digit numbers greater than 5000 are randomly formed from the digits 0, 1, 3, 5 and 7. What is the probability of forming a number divisible by 5 when (i) digits may be repeated (ii) repetition is not allowed?", {"parts":["(i)","(ii)"]}),
          Q("m11c14-m-10", 10, "M.10", "The number lock of a suitcase has 4 wheels, each labelled with digits 0 to 9. The lock opens with a sequence of four digits with no repeats. What is the probability of getting the right sequence?")
        ])
      ]
    }
  ]
};
