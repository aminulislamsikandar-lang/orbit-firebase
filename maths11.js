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
    }
  ]
};
