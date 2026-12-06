// Class 10 Mathematics, SEBA, Assamese medium (NCERT-based). Question ids start with m10c<chapter>- so they never clash with other courses.
// Question text is in Assamese. `context` on a chapter is hidden from students and only sent to the AI (notes and answer keys, in English).
// Chapter no 0 is the Revision section at the start of the book (R-1 to R-5); the app shows it with an R badge.
// Chapters with `locked: true` (and no sections) show a lock in the index until their questions are added.
// Chapter list and Chapter 1 sections follow the textbook contents page (14 chapters; 1.2 Fundamental Theorem of Arithmetic, 1.3 Revisiting irrational numbers).
// NOTE: Chapter 1 question wording was written from the standard NCERT exercises; check it against textbook pages 13-27.
const Q = (id, no, text, extra = {}) => ({ id, no, text, ...extra });
const sec = (title, video, qs) => ({ title, questions: qs.map(q => ({ video, ...q })) });
const locked = (no, title) => ({ no, title, locked: true });

module.exports = {
  id: 'c10-maths',
  subject: 'Mathematics',
  class: 10,
  medium: 'Assamese',
  sourceLang: 'Assamese',   // answers are Assamese: the translate menu offers English / Hinglish / Bengali
  chapters: [
    {
      no: 0, title: 'পুনৰালোচনা (Revision)', kind: 'Revision',
      context: `Chapter notes (Revision section at the start of the SEBA Class 10 Maths book: squares and square roots, cubes and cube roots, indices and powers, factorisation, congruence of triangles).
Squares: a perfect square ends in 0, 1, 4, 5, 6 or 9 only (never 2, 3, 7, 8) and can end only in an even number of zeros. Between n^2 and (n+1)^2 there are 2n natural numbers. Square root by prime factorisation: pair equal prime factors and take one from each pair. To make a number a perfect square multiply by the smallest number that completes the unpaired primes, or divide by the product of the unpaired primes. The square root of a decimal: remove the decimal point, take the root, then place the point (digits after it halve). sqrt(2025) = 45 gives sqrt(20.25) = 4.5.
Cubes: a number is a perfect cube when every prime in its factorisation appears a multiple of 3 times. To make a perfect cube multiply by the smallest number that brings each prime power up to a multiple of 3, or divide by the primes whose power is above the multiple of 3. The unit digit of a cube follows the unit digit of the number (3 gives 7, 7 gives 3, 2 gives 8, 8 gives 2, 4 gives 4, 9 gives 9).
Indices: a^m x a^n = a^(m+n); a^m / a^n = a^(m-n); (a^m)^n = a^(mn); a^m x b^m = (ab)^m; a^m / b^m = (a/b)^m; a^0 = 1; a^(-1) = 1/a; (a/b)^(-1) = b/a; (-1)^n = 1 for even n and -1 for odd n. Standard form: K x 10^m with 1 <= K < 10 and m an integer.
Factorisation: take out the common factor; group terms; use identities a^2 + 2ab + b^2 = (a+b)^2, a^2 - 2ab + b^2 = (a-b)^2, a^2 - b^2 = (a+b)(a-b), x^2 + (a+b)x + ab = (x+a)(x+b) (find two numbers whose product is the constant term and whose sum is the coefficient of x). For ax^2 + bx + c split the middle term using two numbers whose product is ac and sum is b.
Congruence of triangles: valid rules are SSS, SAS (two sides and the included angle), ASA (two angles and the included side), AAS (two angles and a non-included side) and RHS (right angle, hypotenuse and one side). AAA and SSA (ASS) do not prove congruence. Congruent triangles have equal corresponding sides and angles (CPCT), the same shape and the same size; the symbol for congruent is the sign with an equals bar. To pick the rule, check whether the given equal angles enclose the given equal side (ASA) or not (AAS).
Answer key (verified). R-1: Q1 units digit of the square: 272 gives 4, 79 gives 1, 400 gives 0, 2637 gives 9. Q2 reason not a perfect square: 1057 ends in 7, 7928 ends in 8, 222 ends in 2 (squares never end in 2, 3, 7, 8), 640 ends in a single zero (a square has an even number of end zeros). Q3 squares: 361, 1369, 2809, 6084. Q4 square roots: 42, 96, 88, 99. Q5 multiply by: 1525 = 5^2 x 61 so 61; 1008 = 2^4 x 3^2 x 7 so 7; 2028 = 2^2 x 3 x 13^2 so 3; 768 = 2^8 x 3 so 3. Q6 divide by: 468 = 2^2 x 3^2 x 13 so 13; 1584 = 2^4 x 3^2 x 11 so 11; 2645 = 5 x 23^2 so 5; 1620 = 2^2 x 3^4 x 5 so 5. Q7 roots: 3.5, 4.9, 12.1, 10.1. Q8 (a) (ii) 169 = 13^2 (b) (i) 19^2 = 361 (c) (ii) 36 (d) (ii) 572 (e) (ii) 4.5.
R-2: Q1 not perfect cubes: 3757 and 3332 (3375 = 15^3 and 4096 = 16^3 are cubes). Q2 cubes: 6859, 9261, 12167, 19683. Q3 unit digit of the cube: 14 gives 4, 18 gives 2, 13 gives 7, 27 gives 3. Q4 multiply by: 5324 = 2^2 x 11^3 so 2; 3087 = 3^2 x 7^3 so 3; 3125 = 5^5 so 5; 648 = 2^3 x 3^4 so 9. Q5 divide by: 10368 = 2^7 x 3^4 so 6; 2187 = 3^7 so 3; 5000 = 2^3 x 5^4 so 5; 8192 = 2^13 so 2. Q6 cube roots: 11, 12, 13, 14. Q7 (a) (ii) 7 (b) (iii) 343 (c) (iii) 10 (d) (iii) m^3 (e) (iv) 9.
R-3: Q1 1331; 2000; 32; 1/16. Q2 729 = 3^6; 3125 = 5^5; 3600 = 2^4 x 3^2 x 5^2; 108 x 192 = 2^8 x 3^4 (= 20736). Q3 225; 2^16 = 65536; 1; (8/5)^3 = 512/125. Q4 2^8 = 256 is greater than 8^2 = 64; 2.7 x 10^12 is greater than 1.5 x 10^8. Q5 2^(-3) x (-7)^(-3) = 1/(2 x (-7))^3 = 1/(-14)^3 = -1/2744; (-3)^(-4) x (5/3)^(-4) = 1/((-3)^4) x (3/5)^4 = 1/5^4 = 1/625. Q6 3.43 x 10^6; 7.004 x 10^10; 1.5 x 10^(-7); 1.436 x 10^(-5). Q7 1000100000; 0.00000302. Q8 m = 1. Q9 (a) (iii) (b) (iii) (c) (ii) (d) (iv) (e) (ii).
R-4: Q1 HCF: 14pq; 4x; 10; x^2 y^2. Q2 4a^2(1 + 2a); 7xy(x - 3y); abc(a + b + c); a^2(a - b^2). Q3 (x + y)(x + 6); (x + 1)(y + 1); 6x(2x - 1)(2y + 1); (z - 7)(1 - xy). Q4 (2x + 3)^2; (5m + 3)^2; (x - 5)^2; (11b - 4c)^2; (3p + 4q)(3p - 4q); (l+m)^2 - (l-m)^2 = 4lm; (x - 15)(x + 2); (y - 9)(y + 4); (4y - 3)(y + 7); 3x^2 (x^2 - 5y)(x^2 + 3y).
R-5: Q1 (c); Q2 (c) SAS; Q3 (b) SAS; Q4 (b) ASA; Q5 (c); Q6 (a); Q7 (c) ASA (AB lies between angle A and angle B, DE between D and E); Q8 (b) SSS; Q9 (b) congruence; Q10 (d).`,
      sections: [
        sec("অনুশীলনী R-1 (Exercise R-1) · বৰ্গ আৰু বৰ্গমূল", "square and square root class 9 revision", [
          Q("m10c0-r1-1", 1, "তলৰ সংখ্যাকেইটাৰ বৰ্গ সংখ্যাৰ এককৰ স্থান কি হ'ব?", { parts: ["(i) 272", "(ii) 79", "(iii) 400", "(iv) 2637"] }),
          Q("m10c0-r1-2", 2, "তলৰ সংখ্যাকেইটা পূৰ্ণবৰ্গ নোহোৱাৰ কাৰণ কি?", { parts: ["(i) 1057", "(ii) 7928", "(iii) 222", "(iv) 640"] }),
          Q("m10c0-r1-3", 3, "তলৰ সংখ্যাকেইটাৰ বৰ্গ কিমান হ'ব?", { parts: ["(i) 19", "(ii) 37", "(iii) 53", "(iv) 78"] }),
          Q("m10c0-r1-4", 4, "মৌলিক উৎপাদক বিশ্লেষণ পদ্ধতিৰে বৰ্গমূল নিৰ্ণয় কৰা :", { parts: ["(i) 1764", "(ii) 9216", "(iii) 7744", "(iv) 9801"] }),
          Q("m10c0-r1-5", 5, "তলৰ প্ৰতিটো সংখ্যাৰ বাবে আটাইতকৈ সৰু কি সংখ্যাৰে পূৰণ কৰিলে সংখ্যাটো এটা পূৰ্ণবৰ্গ হ'ব?", { parts: ["(i) 1525", "(ii) 1008", "(iii) 2028", "(iv) 768"] }),
          Q("m10c0-r1-6", 6, "তলৰ প্ৰতিটো সংখ্যাৰ বাবে আটাইতকৈ সৰু কি সংখ্যাৰে হৰণ কৰিলে সংখ্যাটো এটা পূৰ্ণবৰ্গ সংখ্যা হ'ব?", { parts: ["(i) 468", "(ii) 1584", "(iii) 2645", "(iv) 1620"] }),
          Q("m10c0-r1-7", 7, "তলৰ দশমিক সংখ্যাবোৰৰ বৰ্গমূল নিৰ্ণয় কৰা।", { parts: ["(i) 12.25", "(ii) 24.01", "(iii) 146.41", "(iv) 102.01"] }),
          Q("m10c0-r1-8", 8, "", { parts: ["(a) তলৰ কোনটো সংখ্যা অযুগ্ম সংখ্যাৰ বৰ্গ?  (i) 256  (ii) 169  (iii) 546  (iv) 754", "(b) তলৰ কোনটোৰ একক স্থানত 1 থাকিব?  (i) 19²  (ii) 34²  (iii) 18²  (iv) 20²", "(c) 18² আৰু 19² ৰ মাজত কেইটা স্বাভাৱিক সংখ্যা আছে?  (i) 38  (ii) 36  (iii) 42  (iv) 40", "(d) তলৰ কোনটো বৰ্গ সংখ্যা নহয়?  (i) 441  (ii) 572  (iii) 576  (iv) 729", "(e) √2025 = 45 হ'লে √20.25 হ'ব  (i) 45  (ii) 4.5  (iii) 0.45  (iv) 0.045"] })
        ]),
        sec("অনুশীলনী R-2 (Exercise R-2) · ঘন আৰু ঘনমূল", "cube and cube root class 9 revision", [
          Q("m10c0-r2-1", 1, "তলৰ কোনবোৰ সংখ্যা পূৰ্ণঘন নহয়?", { parts: ["(i) 3757", "(ii) 3375", "(iii) 3332", "(iv) 4096"] }),
          Q("m10c0-r2-2", 2, "তলৰ সংখ্যাকেইটাৰ ঘনফল নিৰ্ণয় কৰা।", { parts: ["(i) 19", "(ii) 21", "(iii) 23", "(iv) 27"] }),
          Q("m10c0-r2-3", 3, "তলৰ প্ৰতিটো সংখ্যাৰ ঘনৰ একক স্থানৰ অংক কি হ'ব?", { parts: ["(i) 14", "(ii) 18", "(iii) 13", "(iv) 27"] }),
          Q("m10c0-r2-4", 4, "তলৰ সংখ্যাবোৰ পূৰ্ণঘন হ'বলৈ আটাইতকৈ সৰু কি সংখ্যাৰে পূৰণ কৰিব লাগিব?", { parts: ["(i) 5324", "(ii) 3087", "(iii) 3125", "(iv) 648"] }),
          Q("m10c0-r2-5", 5, "এটা পূৰ্ণঘন পাবলৈ আটাইতকৈ সৰু কি সংখ্যাৰে তলৰ সংখ্যাকেইটাক হৰণ কৰিব লাগিব?", { parts: ["(i) 10,368", "(ii) 2187", "(iii) 5000", "(iv) 8192"] }),
          Q("m10c0-r2-6", 6, "নিম্নলিখিত সংখ্যাকেইটাৰ ঘনমূল উলিওৱা।", { parts: ["(i) 1331", "(ii) 1728", "(iii) 2197", "(iv) 2744"] }),
          Q("m10c0-r2-7", 7, "প্ৰতিটো প্ৰশ্নৰ কাৰণে চাৰিটাকৈ উত্তৰ দিয়া আছে। শুদ্ধ উত্তৰটো লিখা।", { parts: ["(a) 23 ৰ ঘনৰ একক স্থানৰ অংকটো হ'ল—  (i) 6  (ii) 7  (iii) 8  (iv) 9", "(b) তলৰ কোনটো পূৰ্ণ ঘন?  (i) 652  (ii) 933  (iii) 343  (iv) 1002", "(c) ∛1000 ৰ মান  (i) 30  (ii) 100  (iii) 10  (iv) 1000", "(d) যদি m, n ৰ ঘনমূল হয় তেন্তে n ৰ মান হ'ব  (i) √m  (ii) ∛m  (iii) m³  (iv) m²", "(e) ∛8 + ∛27 + ∛64 ৰ মান হ'ব  (i) 6  (ii) 7  (iii) 8  (iv) 9"] })
        ]),
        sec("অনুশীলনী R-3 (Exercise R-3) · সূচক আৰু ঘাত", "laws of exponents standard form class 9 revision", [
          Q("m10c0-r3-1", 1, "মান নিৰ্ণয় কৰা", { parts: ["(i) 11³", "(ii) 2 × 10³", "(iii) (1/2)⁻⁵", "(iv) (-4)⁻²"] }),
          Q("m10c0-r3-2", 2, "তলৰ প্ৰতিটো সংখ্যাক সিহঁতৰ মৌলিক উৎপাদকৰ ঘাতৰ পূৰণৰূপে প্ৰকাশ কৰা", { parts: ["(i) 729", "(ii) 3125", "(iii) 3600", "(iv) 108 × 192"] }),
          Q("m10c0-r3-3", 3, "সৰল কৰা :", { parts: ["(i) (-3)² × (-5)²", "(ii) (2³ × 2)⁴", "(iii) 2⁰ × 3⁰ × 4⁰", "(iv) (5/8)⁻⁷ × (8/5)⁻⁴"] }),
          Q("m10c0-r3-4", 4, "তলৰ সংখ্যাবোৰৰ তুলনা কৰা", { parts: ["(i) 2⁸, 8²", "(ii) 2.7 × 10¹², 1.5 × 10⁸"] }),
          Q("m10c0-r3-5", 5, "তলৰ ফলাফলবোৰ ধনাত্মক সূচকেৰে প্ৰকাশ কৰা।", { parts: ["(i) 2⁻³ × (-7)⁻³", "(ii) (-3)⁻⁴ × (5/3)⁻⁴"] }),
          Q("m10c0-r3-6", 6, "তলৰ সংখ্যাবোৰ প্ৰামাণিক ৰূপত প্ৰকাশ কৰা।", { parts: ["(i) 3430,000", "(ii) 70,040,000,000", "(iii) 0.00000015", "(iv) 0.00001436"] }),
          Q("m10c0-r3-7", 7, "তলৰ সংখ্যাবোৰ সাধাৰণ ৰূপত প্ৰকাশ কৰা।", { parts: ["(i) 1.0001 × 10⁹", "(ii) 3.02 × 10⁻⁶"] }),
          Q("m10c0-r3-8", 8, "m নিৰ্ণয় কৰা যাতে (-3)^(m+1) × (-3)⁵ = (-3)⁷ হয়"),
          Q("m10c0-r3-9", 9, "তলৰ প্ৰতিটো প্ৰশ্নৰ কাৰণে চাৰিটা উত্তৰ লিখা আছে। শুদ্ধ উত্তৰটো লিখা।", { parts: ["(a) 3⁻³ ৰ মান হ'ব।  (i) 3³  (ii) 3^(1/3)  (iii) 1/(3³)  (iv) 3 × 3", "(b) (2/3)² ৰ মান হ'ব।  (i) 1/(2 × 3)²  (ii) (2 × 3)⁻²  (iii) (3/2)⁻²  (iv) (3/2)^(1/2)", "(c) (-2/3)⁴ ৰ মান হ'ব।  (i) 8/12  (ii) 16/81  (iii) -16/81  (iv) -8/12", "(d) 0.000064 ৰ প্ৰামাণিক ৰূপটো হ'ল।  (i) 64 × 10⁴  (ii) 64 × 10⁻⁴  (iii) 6.4 × 10⁵  (iv) 6.4 × 10⁻⁵", "(e) 2.03 × 10⁻⁵ ৰ মানটো হ'ব।  (i) 0.203  (ii) 0.0000203  (iii) 203000  (iv) 0.00203"] })
        ]),
        sec("অনুশীলনী R-4 (Exercise R-4) · উৎপাদক বিশ্লেষণ", "factorisation algebraic expressions class 9 revision", [
          Q("m10c0-r4-1", 1, "সাধাৰণ উৎপাদক উলিওৱা", { parts: ["(i) 14pq, 28p²q²", "(ii) 16x³, -4x², 32x", "(iii) 20pq, 30qr, 40rp", "(iv) 3x²y³, 10x³y², 6x²y²z"] }),
          Q("m10c0-r4-2", 2, "উৎপাদক বিশ্লেষণ কৰা", { parts: ["(i) 4a² + 8a³", "(ii) 7x²y - 21xy²", "(iii) a²bc + ab²c + abc²", "(iv) a³ - a²b²"] }),
          Q("m10c0-r4-3", 3, "উৎপাদক বিশ্লেষণ কৰা", { parts: ["(i) x² + xy + 6x + 6y", "(ii) xy + x + y + 1", "(iii) 24x²y + 12x² - 12xy - 6x", "(iv) z - 7 + 7xy - xyz"] }),
          Q("m10c0-r4-4", 4, "উৎপাদকত প্ৰকাশ কৰা :", { parts: ["(i) 4x² + 12x + 9", "(ii) 25m² + 30m + 9", "(iii) x² - 10x + 25", "(iv) 121b² - 88bc + 16c²", "(v) 9p² - 16q²", "(vi) (l + m)² - (l - m)²", "(vii) x² - 13x - 30", "(viii) y² - 5y - 36", "(ix) 4y² + 25y - 21", "(x) 3x⁶ - 6x⁴y - 45x²y²"] })
        ]),
        sec("অনুশীলনী R-5 (Exercise R-5) · ত্ৰিভুজৰ সৰ্বাংগসমতা", "congruence of triangles SSS SAS ASA RHS class 9 revision", [
          Q("m10c0-r5-1", 1, "দুটা ত্ৰিভুজ সৰ্বসম হ'ব যদিহে", { options: ["(a) সিহঁতৰ কালি সমান", "(b) সিহঁতৰ আকৃতি একে কিন্তু আকাৰ বেলেগ হ'ব পাৰে", "(c) সিহঁতৰ সকলো অনুৰূপ বাহু আৰু কোণবোৰ সমান", "(d) কেৱল সিহঁতৰ পৰিসীমা সমান।"] }),
          Q("m10c0-r5-2", 2, "তলত দিয়া কোনটো সৰ্বসমতাৰ নিয়মমতে মান্য হ'ব?", { options: ["(a) AAA", "(b) SSA", "(c) SAS", "(d) ASS"] }),
          Q("m10c0-r5-3", 3, "যদি এটা ত্ৰিভুজৰ দুটা বাহু আৰু সিহঁতৰ মধ্যৱৰ্তী কোণ আন এটা ত্ৰিভুজৰ দুটা বাহু আৰু সিহঁতৰ মধ্যৱৰ্তী কোণৰ সমান হয় তেন্তে ত্ৰিভুজ দুটা সৰ্বসম হোৱা চৰ্তটো হ'ব—", { options: ["(a) ASA", "(b) SAS", "(c) AAS", "(d) RHS"] }),
          Q("m10c0-r5-4", 4, "দুটা কোণ আৰু সিহঁতৰ মধ্যৱৰ্তী বাহু সমান হ'লে কোনটো সৰ্বসমতা চৰ্ত ব্যৱহাৰ হয়?", { options: ["(a) AAS", "(b) ASA", "(c) SAS", "(d) RHS"] }),
          Q("m10c0-r5-5", 5, "দুটা সমকোণী ত্ৰিভুজ RHS চৰ্তৰ দ্বাৰা সৰ্বসম হ'বলৈ সিহঁতৰ সমান জোখৰ", { options: ["(a) অতিভুজ আৰু এটা সূক্ষ্মকোণ থাকিব", "(b) দুটা সূক্ষ্মকোণ থাকিব", "(c) অতিভুজ আৰু এডাল অনুৰূপ বাহু থাকিব", "(d) আটাইবোৰ বাহু হ'ব।"] }),
          Q("m10c0-r5-6", 6, "AAS সৰ্বসমতাৰ চৰ্তই বুজাই —", { options: ["(a) দুটা কোণ আৰু এটা বাহু যিটো কোণ দুটাৰ মধ্যৱৰ্তী নহয়।", "(b) দুটা বাহু আৰু এটা কোণ সমান", "(c) তিনিওটা কোণ সমান", "(d) এটা বাহু আৰু এটা কোণ সমান।"] }),
          Q("m10c0-r5-7", 7, "যদি ∠A = ∠D, ∠B = ∠E আৰু AB = DE তেন্তে ∆ABC ≅ ∆DEF ৰ চৰ্ত হ'ব—", { options: ["(a) SAS", "(b) AAS", "(c) ASA", "(d) RHS"] }),
          Q("m10c0-r5-8", 8, "∆ABC আৰু ∆PQR ৰ AB = PQ, BC = QR আৰু AC = PR হ'লে ত্ৰিভুজ দুটা সৰ্বসম হোৱাৰ চৰ্ত হ'ব—", { options: ["(a) ASA", "(b) SSS", "(c) SAS", "(d) RHS"] }),
          Q("m10c0-r5-9", 9, "≅ চিহ্নটোৱে কি বুজায় ?", { options: ["(a) সদৃশতা", "(b) সৰ্বসমতা", "(c) সমান্তৰাল", "(d) লম্ব"] }),
          Q("m10c0-r5-10", 10, "সৰ্বসম ত্ৰিভুজবোৰত থাকিব —", { options: ["(a) সমান অনুৰূপ বাহু", "(b) সমান অনুৰূপ কোণ", "(c) একে আকৃতি আৰু একে আকাৰ", "(d) এই সকলোবোৰ"] })
        ])
      ]
    },
    {
      no: 1, title: 'বাস্তৱ সংখ্যা (Real Numbers)', kind: 'Number System',
      context: `Chapter notes (Class 10 Real Numbers, SEBA/NCERT current syllabus: the Fundamental Theorem of Arithmetic and irrational numbers).
Fundamental Theorem of Arithmetic: every composite number can be expressed (factorised) as a product of primes, and this factorisation is unique apart from the order of the prime factors. HCF = product of the smallest power of each common prime factor; LCM = product of the greatest power of each prime factor that appears. For two positive integers a and b: HCF(a, b) x LCM(a, b) = a x b (true for two numbers only, not for three). A number ending in 0 must have both 2 and 5 as prime factors, so 6^n (only prime factors 2 and 3) never ends in 0. A number that is a product of primes plus or times other numbers (like 7 x 11 x 13 + 13) can be rewritten as a product of two numbers greater than 1, so it is composite.
Irrational numbers: a number is irrational if it cannot be written as p/q with integers p, q and q not 0. Key fact: if a prime p divides a^2 then p divides a. Proofs of irrationality are by contradiction: assume sqrt(p) = a/b in lowest terms (a and b coprime), square it, show p divides a and then p divides b, which contradicts coprime. The sum or difference of a rational and an irrational number is irrational; the product or quotient of a non-zero rational and an irrational number is irrational.
Answer key (verified): Ex 1.1 Q1 (i) 140 = 2^2 x 5 x 7 (ii) 156 = 2^2 x 3 x 13 (iii) 3825 = 3^2 x 5^2 x 17 (iv) 5005 = 5 x 7 x 11 x 13 (v) 7429 = 17 x 19 x 23. Q2 (i) 26, 91: HCF 13, LCM 182 (ii) 510, 92: HCF 2, LCM 23460 (iii) 336, 54: HCF 6, LCM 3024. Q3 (i) 12, 15, 21: HCF 3, LCM 420 (ii) 17, 23, 29: HCF 1, LCM 11339 (iii) 8, 9, 25: HCF 1, LCM 1800. Q4 LCM(306, 657) = 306 x 657 / 9 = 22338. Q5 no, 6^n never ends in 0. Q6 7 x 11 x 13 + 13 = 13 x (77 + 1) = 13 x 78 = 1014, and 7 x 6 x 5 x 4 x 3 x 2 x 1 + 5 = 5 x (1008 + 1) = 5 x 1009 = 5045; each has a factor other than 1 and itself, so both are composite. Q7 LCM(18, 12) = 36 minutes. Ex 1.2 Q1 to Q3 are proofs by contradiction: sqrt(5); 3 + 2 sqrt(5) (a rational minus a rational times irrational); 1/sqrt(2), 7 sqrt(5), 6 + sqrt(2).`,
      sections: [
        sec('অনুশীলনী 1.1 (Exercise 1.1)', 'fundamental theorem of arithmetic prime factorisation hcf lcm class 10', [
          Q('m10c1-a1', 1, 'প্ৰতিটো সংখ্যাক ইয়াৰ মৌলিক উৎপাদকৰ (prime factors) গুণফল হিচাপে প্ৰকাশ কৰা:', { parts: ['(i) 140', '(ii) 156', '(iii) 3825', '(iv) 5005', '(v) 7429'] }),
          Q('m10c1-a2', 2, 'তলৰ পূৰ্ণসংখ্যাযোৰৰ ল.সা.গু. (LCM) আৰু গ.সা.গু. (HCF) উলিওৱা আৰু যাচাই কৰা যে ল.সা.গু. × গ.সা.গু. = সংখ্যা দুটাৰ গুণফল।', { parts: ['(i) 26 আৰু 91', '(ii) 510 আৰু 92', '(iii) 336 আৰু 54'] }),
          Q('m10c1-a3', 3, 'মৌলিক উৎপাদকীকৰণ পদ্ধতি (prime factorisation method) প্ৰয়োগ কৰি তলৰ পূৰ্ণসংখ্যাবোৰৰ ল.সা.গু. আৰু গ.সা.গু. উলিওৱা:', { parts: ['(i) 12, 15 আৰু 21', '(ii) 17, 23 আৰু 29', '(iii) 8, 9 আৰু 25'] }),
          Q('m10c1-a4', 4, 'দিয়া আছে গ.সা.গু. (306, 657) = 9। ল.সা.গু. (306, 657) উলিওৱা।'),
          Q('m10c1-a5', 5, 'যিকোনো স্বাভাৱিক সংখ্যা n ৰ বাবে 6ⁿ ৰ শেষৰ অংকটো 0 হ\'ব পাৰেনে, পৰীক্ষা কৰা।'),
          Q('m10c1-a6', 6, 'ব্যাখ্যা কৰা কিয় 7 × 11 × 13 + 13 আৰু 7 × 6 × 5 × 4 × 3 × 2 × 1 + 5 যৌগিক সংখ্যা (composite numbers)।'),
          Q('m10c1-a7', 7, 'এখন খেলপথাৰৰ চাৰিওফালে এটা বৃত্তাকাৰ পথ আছে। সোনিয়াই পথটোৰ এপাক গাড়ী চলাই যাবলৈ 18 মিনিট সময় লয়, আনহাতে ৰবিয়ে একে পাক ঘূৰিবলৈ 12 মিনিট সময় লয়। ধৰা হ\'ল তেওঁলোক দুয়োজনে একে সময়তে একেটা বিন্দুৰ পৰা আৰম্ভ কৰি একে দিশত গৈ আছে। কিমান মিনিটৰ পিছত তেওঁলোক পুনৰ আৰম্ভণি বিন্দুত লগ হ\'ব?')
        ]),
        sec('অনুশীলনী 1.2 (Exercise 1.2)', 'irrational numbers proof root 5 class 10 real numbers', [
          Q('m10c1-b1', 1, '√5 এটা অমূলদ সংখ্যা (irrational number) বুলি প্ৰমাণ কৰা।'),
          Q('m10c1-b2', 2, '3 + 2√5 এটা অমূলদ সংখ্যা বুলি প্ৰমাণ কৰা।'),
          Q('m10c1-b3', 3, 'তলৰবোৰ অমূলদ সংখ্যা বুলি প্ৰমাণ কৰা:', { parts: ['(i) 1/√2', '(ii) 7√5', '(iii) 6 + √2'] })
        ])
      ]
    },
    {
      no: 2, title: 'বহুপদ (Polynomials)', kind: 'Algebra',
      // Partial chapter: built from the textbook photos that were readable. Ex 2.1 Q1 needs Fig 2.10 (answers (iii), (vi) to verify); Ex 2.2 and later exercises were not legible, add them from the textbook.
      context: `Chapter notes (Class 10 Polynomials, SEBA Assamese medium, textbook pages 28-47). Answer in simple Assamese and show every step.
Degree of a polynomial in x = highest power of x. Degree 1 linear (ax + b, a not 0), degree 2 quadratic (ax^2 + bx + c, a not 0), degree 3 cubic (ax^3 + bx^2 + cx + d, a not 0). p(k) is the value of p(x) at x = k; k is a zero of p(x) if p(k) = 0. Zero of ax + b is -b/a = -(constant term)/(coefficient of x).
Geometrical meaning: the graph of y = ax + b is a straight line cutting the x-axis at exactly one point (-b/a, 0). The graph of y = ax^2 + bx + c is a parabola, opening upward if a > 0 and downward if a < 0; the zeroes are the x-coordinates of the points where the graph cuts the x-axis. The number of zeroes equals the number of points where the graph meets the x-axis; a polynomial of degree n has at most n zeroes.
Relations: quadratic ax^2 + bx + c with zeroes alpha, beta: alpha + beta = -b/a, alpha.beta = c/a. Cubic ax^3 + bx^2 + cx + d with zeroes alpha, beta, gamma: alpha + beta + gamma = -b/a; alpha.beta + beta.gamma + gamma.alpha = c/a; alpha.beta.gamma = -d/a.
Worked examples (answer key): p(x) = x^2 - 3x - 4: p(2) = -6, p(0) = -4, p(-1) = 0, p(4) = 0, so -1 and 4 are the zeroes. Zero of 2x + 3 is -3/2. 2x^2 - 8x + 6 = 2x^2 - 6x - 2x + 6 = 2(x - 1)(x - 3), zeroes 1 and 3. For 3x^3 - 5x^2 - 11x - 3: p(3) = 0, p(-1) = 0, p(-1/3) = 0; sum of zeroes 5/3 = -b/a; sum of products two at a time -11/3 = c/a; product 1 = -d/a.
Ex 2.1 Q1 (Fig 2.10, the student must look at the graphs in the book): number of zeroes (i) 0 (ii) 1 (iii) 3 (iv) 2 (v) 4 (vi) 3. Tell the student to count the points where each graph meets the x-axis; if the book's figure differs, the figure wins.`,
      sections: [
        sec('উদাহৰণ (Examples)', 'polynomials zeroes relationship between zeroes and coefficients class 10', [
          Q('m10c2-e1', 1, "p(x) = x² – 3x – 4 হ'লে p(2), p(0), p(–1) আৰু p(4) ৰ মান উলিওৱা। কোনবোৰ p(x) ৰ শূন্য?"),
          Q('m10c2-e2', 2, '2x + 3 ৰৈখিক বহুপদটোৰ শূন্য উলিওৱা।'),
          Q('m10c2-e3', 3, 'মধ্যপদ বিভাজন কৰি 2x² – 8x + 6 ৰ উৎপাদক বিশ্লেষণ কৰা আৰু ইয়াৰ শূন্যকেইটা উলিওৱা।'),
          Q('m10c2-e4', 4, 'পৰীক্ষা কৰা যে 3, –1 আৰু –1/3, ঘন বহুপদ p(x) = 3x³ – 5x² – 11x – 3 ৰ শূন্য, আৰু তাৰ পিছত শূন্য আৰু সহগৰ মাজৰ সম্পৰ্ক যাচাই কৰা।')
        ]),
        sec('অনুশীলনী 2.1 (Exercise 2.1)', 'graph of polynomial number of zeroes class 10', [
          Q('m10c2-a1', 1, "চিত্ৰ 2.10 ত দিয়া লেখবোৰত y = p(x) দেখুওৱা হৈছে। প্ৰতিটো ক্ষেত্ৰতে p(x) ৰ শূন্যৰ সংখ্যা উলিওৱা। (পাঠ্যপুথিৰ চিত্ৰ 2.10 চোৱা)", { parts: ['(i)', '(ii)', '(iii)', '(iv)', '(v)', '(vi)'] })
        ])
      ]
    },
    {
      no: 3, title: 'দুটা চলকত ৰৈখিক সমীকৰণৰ যোৰ (Pair of Linear Equations in Two Variables)', kind: 'Algebra',
      context: `Chapter notes (Class 10 Pair of Linear Equations in Two Variables, SEBA Assamese medium). Answer in simple Assamese and show every step.
For a1x + b1y + c1 = 0 and a2x + b2y + c2 = 0: if a1/a2 is not equal to b1/b2 the lines intersect (one solution, consistent); if a1/a2 = b1/b2 = c1/c2 the lines coincide (infinitely many solutions, dependent and consistent); if a1/a2 = b1/b2 but not equal to c1/c2 the lines are parallel (no solution, inconsistent). Move all terms to the left side before comparing. Methods: graphical, substitution, elimination.
Misprints in the summary of the book (page 69): condition (i) must read a1/a2 not equal to b1/b2, and the coincident case is dependent (পৰতন্ত্ৰ) and consistent.
Answer key. Ex 3.1: Q1 (i) 3 boys, 7 girls (ii) pencil Rs 3, pen Rs 5. Q2 (i) intersect (ii) coincide (iii) parallel. Q3 (i) consistent (ii) inconsistent (iii) consistent (iv) consistent, dependent (v) consistent, dependent. Q4 (i) consistent, all points of x + y = 5 (ii) inconsistent (iii) x = 2, y = 2 (iv) inconsistent. Q5 length 20 m, breadth 16 m. Q6 many answers. Q7 (-1, 0), (4, 0), (2, 3). Q8 b. Q9 a. Q10 a.
Ex 3.2: Q1 (i) x = 9, y = 5 (ii) s = 9, t = 6 (iii) infinitely many, y = 3x - 3 (iv) x = 2, y = 3 (v) x = 0, y = 0 (vi) x = 2, y = 3. Q2 x = -2, y = 5, m = -1. Q3 (i) 39, 13 (ii) 99 and 81 degrees (iii) bat Rs 500, ball Rs 50 (iv) fixed Rs 5, Rs 10 per km, Rs 255 (v) 7/9 (vi) Jacob 40, son 10. Q4 a = 0, b = 7. Q5 d.
Ex 3.3: Q1 (i) x = 19/5, y = 6/5 (ii) x = 2, y = 1 (iii) x = 9/13, y = -5/13 (iv) x = 2, y = -3 (v) as printed x = 141/38, y = 53/19; the second equation is probably a misprint, say so (vi) x = 9, y = 6. Q2 (i) 3/5 (ii) Nur 50, Sunu 20 (iii) 18 (iv) ten Rs 50 notes, fifteen Rs 100 notes (v) fixed Rs 15, Rs 3 per extra day. Q3 Rs 14400 and Rs 11200. Q4 36. Q5 A 34, B 62. Q6 a. Q7 d. Q8 b. Q9 (i) x = 2, y = 3 (ii) x = 1/2, y = 1/3 (iii) x = 4, y = 5. Q10 45. Q11 as asked 96. Q12 14 and 18.`,
      sections: [
        sec('অনুশীলনী 3.1 (Exercise 3.1)', 'pair of linear equations graphical method consistent inconsistent class 10', [
          Q('m10c3-a1', 1, 'তলৰ সমস্যাবোৰত ৰৈখিক সমীকৰণ যোৰ গঠন কৰা আৰু লৈখিকভাৱে সেইবোৰৰ সমাধান উলিওৱা।', { parts: ['(i) এটা গণিত কুইজত দশম শ্ৰেণীৰ 10 জন ছাত্ৰ-ছাত্ৰীয়ে অংশগ্ৰহণ কৰিছিল। যদি ছাত্ৰতকৈ ছাত্ৰীৰ সংখ্যা 4 বেছি, তেন্তে অংশগ্ৰহণ কৰা ছাত্ৰ আৰু ছাত্ৰীৰ সংখ্যা উলিওৱা।', '(ii) 5 ডাল পেঞ্চিল আৰু 7টা পেনৰ দাম একেলগে 50 টকা আৰু 7 ডাল পেঞ্চিল আৰু 5 টা পেনৰ দাম একেলগে 46 টকা। এডাল পেঞ্চিল আৰু এটা পেনৰ দাম উলিওৱা।'] }),
          Q('m10c3-a2', 2, 'a₁/a₂, b₁/b₂ আৰু c₁/c₂ অনুপাতকেইটা ৰিজাই তলৰ ৰৈখিক সমীকৰণৰ যোৰকেইটাই বুজোৱা ৰেখা দুটাই এটা বিন্দুত কাটিব, নে সমান্তৰাল হ\'ব নে লগলগা, তাক নিৰ্ণয় কৰা :', { parts: ['(i) 5x – 4y + 8 = 0 ; 7x + 6y – 9 = 0', '(ii) 9x + 3y + 12 = 0 ; 18x + 6y + 24 = 0', '(iii) 6x – 3y + 10 = 0 ; 2x – y + 9 = 0'] }),
          Q('m10c3-a3', 3, 'a₁/a₂, b₁/b₂ আৰু c₁/c₂ অনুপাতকেইটা ৰিজাই নিৰ্ণয় কৰা তলৰ ৰৈখিক সমীকৰণৰ যোৰকেইটা সংগত নে অসংগত।', { parts: ['(i) 3x + 2y = 5 ; 2x – 3y = 7', '(ii) 2x – 3y = 8 ; 4x – 6y = 9', '(iii) (3/2)x + (5/3)y = 7 ; 9x – 10y = 14', '(iv) 5x – 3y = 11 ; – 10x + 6y = –22', '(v) (4/3)x + 2y = 8 ; 2x + 3y = 12'] }),
          Q('m10c3-a4', 4, 'তলৰ কোনবোৰ ৰৈখিক সমীকৰণৰ যোৰ সংগত/অসংগত? যদি সংগত, লেখৰ সহায়ত সমাধান উলিওৱা।', { parts: ['(i) x + y = 5, 2x + 2y = 10', '(ii) x – y = 8, 3x – 3y = 16', '(iii) 2x + y – 6 = 0, 4x – 2y – 4 = 0', '(iv) 2x – 2y – 2 = 0, 4x – 4y – 5 = 0'] }),
          Q('m10c3-a5', 5, 'এখন আয়তাকাৰ বাগিচাৰ প্ৰস্থতকৈ দীঘ 4 মিটাৰ বেছি। ইয়াৰ পৰিসীমাৰ আধা 36 মিটাৰ। বাগিচাখনৰ দীঘ, প্ৰস্থ নিৰ্ণয় কৰা।'),
          Q('m10c3-a6', 6, '2x + 3y – 8 = 0 ৰৈখিক সমীকৰণটো দিয়া আছে। দুটা চলকত আন এটা ৰৈখিক সমীকৰণ নিৰ্ণয় কৰা যাতে এইদৰে গঠন হোৱা ৰৈখিক সমীকৰণৰ যোৰটোৰ জ্যামিতিক প্ৰদৰ্শনটো হ\'ব—', { parts: ['(i) কটাকটি ৰেখা', '(ii) সমান্তৰাল ৰেখা', '(iii) মিলি যোৱা ৰেখা।'] }),
          Q('m10c3-a7', 7, 'x – y + 1 = 0 আৰু 3x + 2y – 12 = 0 সমীকৰণ দুটাৰ লেখ অংকন কৰা। এই ৰেখা দুটাই x-অক্ষৰ লগত কৰা ত্ৰিভুজটোৰ শীৰ্ষবিন্দুকেইটাৰ স্থানাংক উলিওৱা। ত্ৰিভুজীয় ক্ষেত্ৰটো প্ৰচ্ছাদিত কৰা।'),
          Q('m10c3-a8', 8, 'p ৰ কি মানৰ বাবে তলৰ ৰৈখিক সমীকৰণ যোৰটোৰ এটা অদ্বিতীয় সমাধান থাকিব?\n4x + py + 8 = 0\n2x + 2y + 2 = 0', { options: ['(a) যেতিয়া p = 4', '(b) যেতিয়া p ≠ 4', '(c) যেতিয়া p = –4', '(d) যেতিয়া p ≠ –4'] }),
          Q('m10c3-a9', 9, 'তলৰ কোন কেইযোৰ সমীকৰণৰ অসীম সংখ্যক সমাধান থাকিব?', { options: ['(a) 2x + 3y = 6 আৰু 4x + 6y – 12 = 0', '(b) x + y = 4 আৰু x – y – 2 = 0', '(c) x – y = 3 আৰু x + y = 7', '(d) x + y = 5 আৰু 2x – y = 3'] }),
          Q('m10c3-a10', 10, 'উক্তি (A) আৰু যুক্তি (R) বিবেচনা কৰি তলৰ বিকল্পসমূহৰ পৰা শুদ্ধটো বাছি উলিওৱা।\nউক্তি (A) : সমীকৰণ 2x – 3y = 0 ৰ অসীম সংখ্যক সমাধান আছে।\nযুক্তি (R) : দুটা চলকৰ এটা ৰৈখিক সমীকৰণে স্থানাংক সমতলত এডাল সৰল ৰেখা বুজায়।', { options: ['(a) উক্তি (A) আৰু যুক্তি (R) উভয়ে সত্য আৰু যুক্তি (R) টো উক্তি (A)ৰ শুদ্ধ ব্যাখ্যা।', '(b) উক্তি (A) আৰু যুক্তি (R) উভয়ে সত্য আৰু যুক্তি (R) টো উক্তি (A)ৰ শুদ্ধ ব্যাখ্যা নহয়।', '(c) উক্তি (A) সত্য, কিন্তু যুক্তি (R) অসত্য।', '(d) উক্তি (A) অসত্য, কিন্তু যুক্তি (R) সত্য।'] })
        ]),
        sec('অনুশীলনী 3.2 (Exercise 3.2)', 'pair of linear equations substitution method class 10', [
          Q('m10c3-b1', 1, 'প্ৰতিষ্ঠাপন পদ্ধতিৰে তলৰ ৰৈখিক সমীকৰণ যোৰবোৰ সমাধা কৰা :', { parts: ['(i) x + y = 14 ; x – y = 4', '(ii) s – t = 3 ; s/3 + t/2 = 6', '(iii) 3x – y = 3 ; 9x – 3y = 9', '(iv) 0.2x + 0.3y = 1.3 ; 0.4x + 0.5y = 2.3', '(v) √2x + √3y = 0 ; √3x – √8y = 0', '(vi) 3x/2 – 5y/3 = –2 ; x/3 + y/2 = 13/6'] }),
          Q('m10c3-b2', 2, '2x + 3y = 11 আৰু 2x – 4y = –24 ক সমাধা কৰা। ইয়াৰপৰা \'m\' ৰ মান উলিওৱা যাতে y = mx + 3।'),
          Q('m10c3-b3', 3, 'তলৰ সমস্যাবোৰৰ ক্ষেত্ৰত ৰৈখিক সমীকৰণৰ যোৰ গঠন কৰা আৰু প্ৰতিষ্ঠাপন পদ্ধতিৰে সিহঁতৰ সমাধান উলিওৱা।', { parts: ['(i) দুটা সংখ্যাৰ পাৰ্থক্য 26। এটা সংখ্যা আনটোৰ তিনিগুণ হ\'লে সংখ্যা দুটা উলিওৱা।', '(ii) দুটা সম্পূৰক (supplementary) কোণৰ ডাঙৰটো সৰুটোতকৈ 18 ডিগ্ৰী বেছি। কোণ দুটা নিৰ্ণয় কৰা।', '(iii) এটা ক্ৰিকেট দলৰ প্ৰশিক্ষকজনে 7 খন বেট আৰু 6 টা বল কিনে 3800 টকাত। পিছত তেওঁ 3 খন বেট আৰু 5টা বল কিনে 1750 টকাত। প্ৰতিখন বেট আৰু প্ৰতিটো বলৰ দাম উলিওৱা।', '(iv) এখন চহৰৰ টেক্সি ভাড়াত এটা নিৰ্দিষ্ট ভাড়াৰ লগত অতিক্ৰম কৰা দূৰত্বৰ ভাড়াটো লগলাগি থাকে। 10 কি.মি. দূৰত্বৰ বাবে দিবলগীয়া ভাড়া 105 টকা আৰু 15 কি.মি. ভ্ৰমণ এটাৰ বাবে দিবলগীয়া ভাড়া 155 টকা। নিৰ্দিষ্ট আৰু প্ৰতি কি.মি. ভ্ৰমণ এটাৰ ভাড়া কিমান? 25 কি.মি. দূৰত্ব ভ্ৰমণ কৰিবলগীয়া মানুহ এজনে ভাড়া কিমান দিবলগীয়া হ\'ব?', '(v) এটা ভগ্নাংশত যদি লব আৰু হৰ উভয়তে 2 যোগ কৰা হয় তেন্তে ভগ্নাংশটো হয় 9/11। যদি লব আৰু হৰ উভয়তে 3 যোগ কৰা হয়, তেন্তে ভগ্নাংশটো হয় 5/6। ভগ্নাংশটো উলিওৱা।', '(vi) আজিৰপৰা পাঁচ বছৰ পিছত জেকবৰ বয়স তেওঁৰ পুত্ৰতকৈ তিনিগুণ হ\'ব। পাঁচ বছৰ আগতে জেকবৰ বয়স তেওঁৰ পুত্ৰতকৈ সাতগুণ আছিল। তেওঁলোকৰ বৰ্তমান বয়স কিমান?'] }),
          Q('m10c3-b4', 4, 'যদি x + 3, x³ + ax² – bx + 6 ৰ এটা উৎপাদক হয় আৰু a + b = 7, তেন্তে a আৰু b ৰ মান উলিওৱা।'),
          Q('m10c3-b5', 5, 'তলত উল্লেখ কৰা দুটা চলকযুক্ত ৰৈখিক সমীকৰণৰ যোৰটো বিবেচনা কৰা আৰু বিকল্পবোৰৰ পৰা শুদ্ধটো বাছি উলিওৱা।\n2x = y আৰু –5x + 2y – 3 = 0', { parts: ['(i) সমীকৰণ দুটাৰ লেখ দুটাই এটা বিন্দুত কটাকটি কৰে।', '(ii) সমীকৰণ দুটাৰ লেখ দুটা পৰস্পৰ সমান্তৰাল।', '(iii) সমীকৰণৰ লেখ দুটা মিলি যায়।', '(iv) সমীকৰণ দুটাৰ এটা অদ্বিতীয় সমাধান আছে।'], options: ['(a) (i) আৰু (ii) দুয়োটা শুদ্ধ', '(b) (i) আৰু (iii) দুয়োটা শুদ্ধ', '(c) (ii) আৰু (iii) দুয়োটা শুদ্ধ', '(d) (i) আৰু (iv) দুয়োটা শুদ্ধ'] })
        ]),
        sec('অনুশীলনী 3.3 (Exercise 3.3)', 'pair of linear equations elimination method word problems class 10', [
          Q('m10c3-c1', 1, 'তলৰ ৰৈখিক সমীকৰণকেইযোৰ অপনয়ন পদ্ধতিৰে আৰু প্ৰতিষ্ঠাপন পদ্ধতিৰে সমাধা কৰা :', { parts: ['(i) x + y = 5 আৰু 2x – 3y = 4', '(ii) 3x + 4y = 10 আৰু 2x – 2y = 2', '(iii) 3x – 5y – 4 = 0 আৰু 9x = 2y + 7', '(iv) x/2 + 2y/3 = –1 আৰু x – y/3 = 3', '(v) 3y/2 – 5x/3 = –2 আৰু y/3 + x/3 = 13/6', '(vi) x – y = 3 আৰু x/3 + y/2 = 6'] }),
          Q('m10c3-c2', 2, 'তলৰ সমস্যাবোৰৰ ৰৈখিক সমীকৰণযোৰ গঠন কৰা আৰু সিহঁতৰ সমাধান (যদি থাকে) অপনয়ন পদ্ধতিৰে উলিওৱা :', { parts: ['(i) যদি আমি লবত 1 যোগ কৰোঁ আৰু হৰৰ পৰা 1 বিয়োগ কৰোঁ, এটা ভগ্নাংশ হয়গৈ 1। আমি যদি অকল হৰটোতহে 1 যোগ কৰোঁ তেন্তে ই হয়গৈ 1/2। ভগ্নাংশটো কি?', '(ii) পাঁচ বছৰ আগতে নূৰৰ বয়স চুনুৰ তিনিগুণ আছিল। দহ বছৰ পিছত নূৰ চুনুৰ দুগুণ ডাঙৰ হ\'ব। নূৰ আৰু চুনুৰ বৰ্তমান বয়স কিমান?', '(iii) দুটা অংকৰ সংখ্যা এটাৰ অংক দুটাৰ সমষ্টি 9। আকৌ এই সংখ্যাটোৰ ন গুণ ল\'লে সংখ্যাটোৰ অংক দুটাক সালসলনি কৰি পোৱা সংখ্যাটোৰ দুগুণৰ সমান হয়। সংখ্যাটো উলিওৱা।', '(iv) মীনাই 2000 টকা উলিয়াবলৈ এটা বেংকলৈ গ\'ল। তাই ধনভৰালীক মাত্ৰ 50 টকীয়া আৰু 100 টকীয়া নোটহে দিবলৈ ক\'লে। মীনাই মুঠতে 25 খন নোট পালে। তাই 50 টকীয়া আৰু 100 টকীয়া নোট কেইখনকৈ পালে?', '(v) কিতাপ ধাৰলৈ দিয়া এটা লাইব্ৰেৰীত প্ৰথম তিনিদিনৰ কাৰণে এটা নিৰ্দিষ্ট মাচুল আৰু পিছৰ প্ৰতিটো দিনৰ কাৰণে এটা ওপৰঞ্চি মাচুল লয়। ৰিতাই এখন কিতাপ সাত দিন ৰখাৰ বাবে মাচুল দিয়ে 27 টকা আৰু শচীয়ে এখন কিতাপ পাঁচদিন ৰখাৰ বাবে মাচুল দিয়ে 21 টকা। নিৰ্দিষ্ট মাচুল আৰু প্ৰতিদিনে দিবলগীয়া ওপৰঞ্চি মাচুলৰ নিৰিখ কিমান উলিওৱা।'] }),
          Q('m10c3-c3', 3, 'A আৰু B ৰ মাহেকীয়া উপাৰ্জনৰ অনুপাত 9 : 7 আৰু সিহঁতৰ মাহেকীয়া খৰচৰ অনুপাত 4 : 3। যদি প্ৰতি গৰাকীয়ে মাহেকত 1600 টকা সঞ্চয় কৰে, প্ৰতিগৰাকীৰে মাহেকীয়া উপাৰ্জন নিৰ্ণয় কৰা।'),
          Q('m10c3-c4', 4, 'এটা শ্ৰেণীৰ শিক্ষাৰ্থীসকলক কিছুমান শাৰীত থিয় কৰোৱা হ\'ল। যদি এটা শাৰীত 3 গৰাকী শিক্ষাৰ্থী অতিৰিক্ত হয়, তেন্তে শাৰীৰ সংখ্যা 1 কম হয়। যদি এটা শাৰীত 3 গৰাকী শিক্ষাৰ্থী কম হয়, তেন্তে শাৰীৰ সংখ্যা 2 বেছি হয়। শ্ৰেণীটোত থকা শিক্ষাৰ্থীৰ সংখ্যা নিৰ্ণয় কৰা।'),
          Q('m10c3-c5', 5, 'A আৰু B ৰ প্ৰত্যেকৰে হাতত নিৰ্দিষ্ট সংখ্যক আম আছে। A য়ে B ক ক\'লে, যদি তুমি তোমাৰ পৰা 30 টা মোক দিয়া, মোৰ হাতত থকা আমৰ সংখ্যা হ\'ব তোমাৰ হাতত বাকী থকা আমৰ দুগুণৰ সমান। B য়ে উত্তৰ দিলে, যদি তুমি মোক তোমাৰ 10 টা আম দিয়া, মোৰ হাতত থকা আমৰ সংখ্যা হ\'ব তোমাৰ হাতত বাকী থকা আমৰ তিনিগুণ। প্ৰতি গৰাকীৰ হাতত থকা আমৰ পৰিমাণ নিৰ্ণয় কৰা।'),
          Q('m10c3-c6', 6, 'যদি x + ay = b আৰু ax + y = 1 সমীকৰণ যোৰৰ অসীম সংখ্যক সমাধান থাকে, তেন্তে তলত উল্লেখ কৰা বিকল্পবোৰৰ পৰা শুদ্ধটো বাছি উলিওৱা।', { parts: ['(i) a = 1, b = 1', '(ii) a = –1, b = –1', '(iii) a = 1, b = –1', '(iv) a = –1, b = 1'], options: ['(a) (i) আৰু (iii) দুয়োটা সত্য।', '(b) (ii) আৰু (iv) দুয়োটা সত্য।', '(c) (i) আৰু (ii) দুয়োটা সত্য।', '(d) (iii) আৰু (iv) দুয়োটা সত্য।'] }),
          Q('m10c3-c7', 7, 'k ৰ কি মানৰ বাবে তলৰ ৰৈখিক সমীকৰণ যোৰটোৰ অসীম সংখ্যক সমাধান থাকিব?\nkx + 3y – (k – 3) = 0\n12x + ky – k = 0', { options: ['(a) k = –6', '(b) k = 4', '(c) k = –4', '(d) k = 6'] }),
          Q('m10c3-c8', 8, 'দুটা চলক যুক্ত ৰৈখিক সমীকৰণৰ সহায়ত কথা সমস্যা এটাৰ সমাধানৰ ঢাপসমূহ তলত উল্লেখ কৰা হৈছে। প্ৰদত্ত বিকল্পসমূহৰ পৰা শুদ্ধ ক্ৰমটো বাছি উলিওৱা।', { parts: ['(i) চলক ব্যৱহাৰ কৰি অজ্ঞাতবোৰক প্ৰতিনিধিত্ব কৰা।', '(ii) সমীকৰণবোৰক সমাধান কৰা।', '(iii) প্ৰয়োজনীয় সমীকৰণ গঠন কৰা।', '(iv) ফলাফল ব্যাখ্যা কৰা।'], options: ['(a) (i) → (ii) → (iii) → (iv)', '(b) (i) → (iii) → (ii) → (iv)', '(c) (iv) → (iii) → (ii) → (i)', '(d) (ii) → (i) → (iii) → (iv)'] }),
          Q('m10c3-c9', 9, 'তলৰ ৰৈখিক সমীকৰণ কেইযোৰ সমাধান কৰা :', { parts: ['(i) 2/x + 3/y = 2 ; 4/x – 9/y = –1', '(ii) 1/(2x) + 1/(3y) = 2 ; 1/(3x) + 1/(2y) = 13/6', '(iii) 5/(x – 1) + 1/(y – 2) = 2 ; 6/(x – 1) – 3/(y – 2) = 1'] }),
          Q('m10c3-c10', 10, 'দুটা অংকবিশিষ্ট সংখ্যা এটাৰ অংক দুটাৰ সমষ্টি 9। যদি অংক দুটাৰ স্থান সালসলনি কৰা হয়, তেন্তে সংখ্যাটো 9 বাঢ়ে। সংখ্যাটো নিৰ্ণয় কৰা।'),
          Q('m10c3-c11', 11, 'দুটা অংকবিশিষ্ট সংখ্যা এটাৰ অংক দুটাৰ সমষ্টি 15। যদি সংখ্যাটোৰ অংক দুটাৰ স্থান সালসলনি কৰা হয়, তেন্তে সংখ্যাটো 27 হ্ৰাস হয়। সংখ্যাটো নিৰ্ণয় কৰা।'),
          Q('m10c3-c12', 12, 'দুটা সংখ্যাৰ অন্তৰ 4। সৰু সংখ্যাটোৰ দুগুণৰ লগত ডাঙৰ সংখ্যাটোৰ তিনি গুণ যোগ দিলে 82 হয়। সংখ্যা দুটা নিৰ্ণয় কৰা।')
        ])
      ]
    },
    {
      no: 4, title: 'দ্বিঘাত সমীকৰণ (Quadratic Equations)', kind: 'Algebra',
      context: `Chapter notes (Class 10 Quadratic Equations, SEBA Assamese medium). Answer in simple Assamese and show every step.
Standard form ax^2 + bx + c = 0 with a not 0. Factorisation: split the middle term. Quadratic formula x = (-b ± sqrt(D)) / 2a with D = b^2 - 4ac. D > 0: two distinct real roots; D = 0: two equal real roots; D < 0: no real roots. Sum of roots -b/a, product c/a. Reject roots that do not fit the situation (negative length, age, speed).
Answer key. Ex 4.1: Q1 yes: (i), (ii), (iv), (v), (viii); no: (iii), (vi), (vii). Q2 (i) 2x^2 + x - 528 = 0 (ii) x^2 + x - 306 = 0 (iii) x^2 + 32x - 273 = 0, taken as product of ages after 3 years (iv) x^2 - 8x - 1280 = 0. Q3 b. Q4 c.
Ex 4.2: Q1 (i) 5, -2 (ii) -2, 3/2 (iii) -5/sqrt2, -sqrt2 (iv) 1/4, 1/4 (v) 1/10, 1/10 (vi) 2, 3/2 (vii) 16, -6 (viii) -sqrt3, -7/sqrt3 (ix) -sqrt2, -sqrt2 (x) 5, -1/3. Q3 13, 14. Q4 13, 14. Q5 12 cm, 5 cm. Q6 6 articles, Rs 15 each. Q7 c. Q8 a (step 2). Q9 sum 9/2, product 2. Q10 k = -1, other root -3/2. Q11 x^2 + 11x - 60 = 0, x = 4; part (iii): path area 240 sq m, cost Rs 12000.
Ex 4.3: Q1 (i) 3, 1/2 (ii) (-1 ± sqrt33)/4 (iii) -sqrt3/2 twice (iv) -sqrt3/2, -2sqrt3 (v) -2 ± sqrt3 (vi) 3/4, -1 (vii) c/b, -b/a (viii) a + b, a - b (ix) a, 1/a (x) 1/4 twice. Q2 2x^2 - 19x + 42 = 0; 6, 7/2. Q3 (i) (3 ± sqrt13)/2 (ii) 1, 2 (iii) 3/2, -1 (iv) 1/2 twice (v) 1, 1 (vi) 3, -3/7. Q4 7 years. Q5 Maths 12, English 18, or Maths 13, English 17. Q6 120 m, 90 m. Q7 18 and 12, or 18 and -12. Q8 b.
Ex 4.4: Q1 (i) no real roots (ii) 2/sqrt3 twice (iii) (3 ± sqrt3)/2 (iv) 1/3 twice (v) no real roots (vi) no real roots (vii) 3sqrt3, -sqrt3 (viii) sqrt3, sqrt3/2. Q2 (i) ±2sqrt6 (ii) 6 (iii) ±2 (iv) k = -2 (v) 3 (vi) 14. Q3 yes, 40 m by 20 m. Q4 not possible. Q5 yes, 20 m by 20 m. Q6 c. Q7 b. Q8 both true and R explains A.`,
      sections: [
        sec('অনুশীলনী 4.1 (Exercise 4.1)', 'quadratic equations standard form class 10', [
          Q('m10c4-a1', 1, 'তলৰবোৰ দ্বিঘাত সমীকৰণ হয়নে পৰীক্ষা কৰা :', { parts: ['(i) (x + 1)² = 2(x – 3)', '(ii) x² – 2x = (–2)(3 – x)', '(iii) (x – 2)(x + 1) = (x – 1)(x + 3)', '(iv) (x – 3)(2x + 1) = x(x + 5)', '(v) (2x – 1)(x – 3) = (x + 5)(x – 1)', '(vi) x² + 3x + 1 = (x – 2)²', '(vii) (x + 2)³ = 2x(x² – 1)', '(viii) x³ – 4x² – x + 1 = (x – 2)³'] }),
          Q('m10c4-a2', 2, 'তলৰ পৰিস্থিতিকেইটাক দ্বিঘাত সমীকৰণৰ আৰ্হিত প্ৰদৰ্শন কৰা :', { parts: ['(i) আয়তাকাৰ মাটি এটুকুৰাৰ কালি 528 বৰ্গ মিটাৰ। মাটি টুকুৰাৰ দীঘ ইয়াৰ পথালিৰ দুগুণতকৈ 1 (মিটাৰত) বেছি। আমি মাটি টুকুৰাৰ দীঘ আৰু প্ৰস্থ উলিয়াব লাগে।', '(ii) দুটা ক্ৰমিক যোগাত্মক অখণ্ড সংখ্যাৰ পূৰণফল 306। আমি সংখ্যা দুটা উলিয়াব লাগে।', '(iii) ৰামৰ মাক তেওঁতকৈ 26 বছৰ ডাঙৰ। তেওঁলোকৰ বয়সৰ গুণফল (বছৰত) আজিৰ পৰা 3 বছৰ পিছত হ\'বগৈ 360। ৰামৰ বৰ্তমান বয়স আমি উলিয়াব লাগে।', '(iv) এখন ৰে\'লগাড়ীয়ে 480 কিলোমিটাৰ পথ এটা সমান দ্ৰুতিত ভ্ৰমণ কৰে। যদি এই দ্ৰুতি প্ৰতি ঘণ্টাত 8 কি.মি. কম হ\'লহেঁতেন, তেন্তে একে সমান দূৰত্ব আগুৰিবলৈ 3 ঘণ্টা বেছি ল\'লেহেঁতেন। আমি ৰে\'লগাড়ীখনৰ দ্ৰুতি উলিয়াব লাগে।'] }),
          Q('m10c4-a3', 3, 'p ৰ কি মানৰ বাবে (p – 2)x² + 3x + 5 = 0 সমীকৰণটো দ্বিঘাত সমীকৰণ নহয়?', { options: ['(a) 1', '(b) 2', '(c) –2', '(d) 0'] }),
          Q('m10c4-a4', 4, 'তলৰ কোনকেইটা দ্বিঘাত সমীকৰণ? শুদ্ধটো বাছি উলিওৱা।', { parts: ['(i) (x + 1)² = 2(x – 4)', '(ii) (x – 3)(x + 1) = (x + 2)(x – 3)', '(iii) (x – 2)² + 1 = 2x – 4', '(iv) x(x + 3) + 7 = (x + 2)(x – 2)'], options: ['(a) (i) আৰু (iv)', '(b) (i) আৰু (ii)', '(c) (i) আৰু (iii)', '(d) (ii) আৰু (iv)'] })
        ]),
        sec('অনুশীলনী 4.2 (Exercise 4.2)', 'quadratic equations factorisation method class 10', [
          Q('m10c4-b1', 1, 'উৎপাদকীকৰণ পদ্ধতিৰে তলৰ দ্বিঘাত সমীকৰণবোৰৰ মূলবোৰ উলিওৱা।', { parts: ['(i) x² – 3x – 10 = 0', '(ii) 2x² + x – 6 = 0', '(iii) √2x² + 7x + 5√2 = 0', '(iv) 2x² – x + 1/8 = 0', '(v) 100x² – 20x + 1 = 0', '(vi) 2x² – 7x + 6 = 0', '(vii) x² – 10x – 96 = 0', '(viii) √3x² + 10x + 7√3 = 0', '(ix) x² + 2√2x + 2 = 0', '(x) 14x + 5 – 3x² = 0'] }),
          Q('m10c4-b2', 2, 'উদাহৰণ 1ত দিয়া সমস্যা দুটা সমাধান কৰা।'),
          Q('m10c4-b3', 3, 'দুটা সংখ্যা উলিওৱা যাৰ সমষ্টি 27 আৰু গুণফল 182।'),
          Q('m10c4-b4', 4, 'দুটা ক্ৰমিক যোগাত্মক সংখ্যা উলিওৱা যাৰ বৰ্গৰ যোগফল 365।'),
          Q('m10c4-b5', 5, 'এটা সমকোণী ত্ৰিভুজৰ উচ্চতা ইয়াৰ ভূমিতকৈ 7 চে.মি. কম। যদি অতিভুজটো 13 চে.মি., আইন বাহু দুটা উলিওৱা।'),
          Q('m10c4-b6', 6, 'এটা কুটীৰ শিল্পই দৈনিক এটা নিৰ্দিষ্ট সংখ্যক মাটিৰ বাচন তৈয়াৰ কৰে। এদিন দেখা গ\'ল যে প্ৰতিটো বস্তুৰ উৎপাদনৰ খৰছ (টকাত) সিদিনাৰ উৎপাদিত বস্তুৰ সংখ্যাৰ দুগুণতকৈ 3 বেছি। যদি সিদিনা উৎপাদনৰ মুঠ ব্যয় 90 টকা, উৎপাদিত বস্তুৰ সংখ্যা আৰু প্ৰতিটো বস্তুৰ ব্যয় কিমান হ\'ব উলিওৱা।'),
          Q('m10c4-b7', 7, 'যদি x² – 2px + p² = 0 তেন্তে p/x ৰ মান হ\'ব', { options: ['(a) 0', '(b) –1', '(c) 1', '(d) 2'] }),
          Q('m10c4-b8', 8, 'এজন ছাত্ৰই উৎপাদক বিশ্লেষণ পদ্ধতিৰে x² – 3x – 10 = 0 দ্বিঘাত সমীকৰণটোৰ মূল নিৰ্ণয় কৰিবলৈ তলত উল্লেখ কৰা স্তৰ মতে কৰিলে। ছাত্ৰজনে কোনটো স্তৰত প্ৰথমে ভুল কৰিলে?', { parts: ['স্তৰ 1 : x² – 3x – 10 = 0', 'স্তৰ 2 : x² – 5x – 2x – 10 = 0', 'স্তৰ 3 : x(x – 5) – 2(x – 5) = 0', 'স্তৰ 4 : (x – 5)(x – 2) = 0', 'স্তৰ 5 : x = 5 আৰু x = 2'], options: ['(a) স্তৰ : 2', '(b) স্তৰ : 3', '(c) স্তৰ : 4', '(d) স্তৰ : 5'] }),
          Q('m10c4-b9', 9, '2x² – 9x + 4 = 0 দ্বিঘাত সমীকৰণটোৰ মূল দুটাৰ যোগফল আৰু পূৰণফল নিৰ্ণয় কৰা।'),
          Q('m10c4-b10', 10, 'যদি 2x² + kx – 6 = 0 দ্বিঘাত সমীকৰণটোৰ এটা মূল 2 হয় তেন্তে k ৰ মান নিৰ্ণয় কৰা। লগতে আনটো মূল নিৰ্ণয় কৰা।'),
          Q('m10c4-b11', 11, 'এজন বাগিছাৰ নক্সা কৰোঁতাই চিত্ৰত দেখুওৱা ধৰণেৰে আয়তাকাৰ ঘাঁহনি এখনৰ পৰিকল্পনা কৰিছে যাৰ চাৰিওফালে এটা খোজকাঢ়ি যোৱা পথে আগুৰি থাকিব। ঘাঁহনিডৰা আৰু খোজকঢ়া পথটোৰ মুঠ কালি 360 বৰ্গমিটাৰ। ঘাঁহনিডৰাৰ চাৰিওফালে খোজকঢ়া পথটোৰ বহল একে। ঘাঁহনিডৰাৰ জোখ 12 মিটাৰ × 10 মিটাৰ।\nওপৰত দিয়া তথ্যৰ পৰা তলৰ প্ৰশ্নকেইটাৰ উত্তৰ দিয়া।', { parts: ['(i) খোজকঢ়া পথটোৰ বহল x মিটাৰ ধৰি ঘাঁহনিডৰা আৰু খোজকঢ়া পথটোৰ মুঠ কালি প্ৰতিনিধিত্ব কৰা এটা দ্বিঘাত সমীকৰণ গঠন কৰা।', '(ii) খোজকঢ়া পথটোৰ বহল \'x\' নিৰ্ণয় কৰিবলৈ দ্বিঘাত সমীকৰণটো সমাধান কৰা।', '(iii) যদি প্ৰতি বৰ্গমিটাৰত 50 টকা হাৰত খোজকঢ়া পথটোত পকীকৰণ কৰা মুঠ খৰচ 12,000'] })
        ]),
        sec('অনুশীলনী 4.3 (Exercise 4.3)', 'quadratic formula word problems class 10', [
          Q('m10c4-c1', 1, 'দ্বিঘাত সূত্ৰ প্ৰয়োগ কৰি তলৰ দ্বিঘাত সমীকৰণবোৰৰ মূল উলিওৱা।', { parts: ['(i) 2x² – 7x + 3 = 0', '(ii) 2x² + x – 4 = 0', '(iii) 4x² + 4√3x + 3 = 0', '(iv) 2x² + 5√3x + 6 = 0', '(v) x² + 4x + 1 = 0', '(vi) 4x² + x – 3 = 0', '(vii) abx² + (b² – ac)x – bc = 0', '(viii) x² – 2ax + (a² – b²) = 0', '(ix) a(x² + 1) = x(a² + 1)', '(x) 8x(2x – 1) + 1 = 0'] }),
          Q('m10c4-c2', 2, '(x – 2)/(x – 3) + (x – 4)/(x – 5) = 10/3, x ≠ 3, x ≠ 5 সমীকৰণটোক আদৰ্শ ঠাচৰ দ্বিঘাত সমীকৰণত প্ৰকাশ কৰা। সমীকৰণটোৰ মূল নিৰ্ণয় কৰা।'),
          Q('m10c4-c3', 3, 'তলৰ সমীকৰণবোৰৰ মূল উলিওৱা :', { parts: ['(i) x – 1/x = 3, x ≠ 0', '(ii) 1/(x + 4) – 1/(x – 7) = 11/30, x ≠ –4, 7', '(iii) (2/3)x² – (1/3)x – 1 = 0', '(iv) 2x² + 1/2 = 2x', '(v) x + 1/x = 2', '(vi) (5x – 6)/(4x – 1) = (2x + 3)/(3x + 2)'] }),
          Q('m10c4-c4', 4, 'আজিৰপৰা 3 বছৰ আগৰ আৰু 5 বছৰ পিছৰ ৰহমানৰ বয়সৰ প্ৰতিক্ৰমবোৰৰ যোগফল 1/3। তেওঁৰ বৰ্তমান বয়স উলিওৱা।'),
          Q('m10c4-c5', 5, 'এটা শ্ৰেণী-পৰীক্ষাত শেৱালিৰ গণিতৰ নম্বৰ আৰু ইংৰাজীৰ নম্বৰ দুটাৰ যোগফল 30। তাই যদি গণিতত আৰু 2 নম্বৰ বেছি আৰু ইংৰাজীত 3 নম্বৰ কম পালেহেঁতেন, এই নম্বৰ দুটাৰ পূৰণ ফল 210 হ\'লহেঁতেন। তাইৰ বিষয় দুটাত পোৱা নম্বৰবোৰ উলিওৱা।'),
          Q('m10c4-c6', 6, 'এখন আয়তাকাৰ পথাৰৰ কৰ্ণৰ দীঘ ইয়াৰ চুটি বাহুটোতকৈ 60 মিটাৰ বেছি। যদি দীঘল বাহুটো চুটি বাহুটোতকৈ 30 মিটাৰ বেছি, পথাৰখনৰ বাহু দুটাৰ দীঘ উলিওৱা।'),
          Q('m10c4-c7', 7, 'দুটা সংখ্যাৰ বৰ্গৰ পাৰ্থক্য 180। সৰু সংখ্যাটোৰ বৰ্গ ডাঙৰ সংখ্যাটোৰ 8 গুণ। সংখ্যা দুটা উলিওৱা।'),
          Q('m10c4-c8', 8, 'যদি 3x² + 8x + 2 = 0 সমীকৰণটোৰ মূল α আৰু β হয় তেন্তে 1/α + 1/β ৰ মান হ\'ব।', { options: ['(a) 4', '(b) –4', '(c) 2/3', '(d) –3/8'] })
        ]),
        sec('অনুশীলনী 4.4 (Exercise 4.4)', 'nature of roots discriminant class 10', [
          Q('m10c4-d1', 1, 'তলৰ দ্বিঘাত সমীকৰণবোৰৰ মূলবোৰৰ প্ৰকৃতি নিৰ্ণয় কৰা। যদি বাস্তৱ মূল থাকে, তেন্তে সেইবোৰ উলিওৱা।', { parts: ['(i) 2x² – 3x + 5 = 0', '(ii) 3x² – 4√3x + 4 = 0', '(iii) 2x² – 6x + 3 = 0', '(iv) 9x² – 6x + 1 = 0', '(v) 3x² – 5x + 12 = 0', '(vi) x² + x + 1 = 0', '(vii) x² – 2√3x – 9 = 0', '(viii) 2x² – 3√3x + 3 = 0'] }),
          Q('m10c4-d2', 2, 'তলৰ দ্বিঘাত সমীকৰণবোৰৰ প্ৰতিটোৰে ক্ষেত্ৰত k ৰ মান উলিওৱা, যাতে সিহঁতৰ দুটাকৈ (সমান) বাস্তৱ মূল থাকে।', { parts: ['(i) 2x² + kx + 3 = 0', '(ii) kx(x – 2) + 6 = 0', '(iii) x² – (k + 4)x + 2k + 5 = 0', '(iv) 2x² + 8x – k³ = 0', '(v) (k – 2)x² + 6x + 9 = 0', '(vi) (k – 12)x² + 2(k – 12)x + 2 = 0'] }),
          Q('m10c4-d3', 3, 'প্ৰস্থতকৈ দীঘ দুগুণ হোৱাকৈ এখন আয়তাকাৰ আমৰ বাগিছাৰ চানেকি প্ৰস্তুত কৰাটো সম্ভৱ হ\'বনে যাতে ইয়াৰ কালি 800 বৰ্গমিটাৰ হয়? যদি সম্ভৱ, ইয়াৰ দীঘ আৰু প্ৰস্থ উলিওৱা।'),
          Q('m10c4-d4', 4, 'তলৰ পৰিস্থিতিটো সম্ভৱ হয়নে? যদি হয়, তেওঁলোকৰ বৰ্তমান বয়স নিৰ্ণয় কৰা।\nদুজন বন্ধুৰ বয়সৰ সমষ্টি 20 বছৰ। চাৰি বছৰ আগতে তেওঁলোকৰ বয়সৰ পূৰণফল (বছৰত) আছিল 48।'),
          Q('m10c4-d5', 5, 'পৰিসীমা 80 মিটাৰ আৰু কালি 400 বৰ্গ মিটাৰ হোৱাকৈ এখন আয়তাকাৰ উদ্যানৰ চানেকি কৰাটো সম্ভৱনে? যদি হয়, ইয়াৰ দীঘ আৰু প্ৰস্থ উলিওৱা।'),
          Q('m10c4-d6', 6, '9x² – 6x – 2 = 0 সমীকৰণটোৰ', { options: ['(a) কোনো বাস্তৱ মূল নাই', '(b) দুটা সমান মূল আছে', '(c) দুটা অদ্বিতীয় মূল আছে', '(d) দুটাতকৈ বেছি বাস্তৱ মূল আছে'] }),
          Q('m10c4-d7', 7, 'স্তম্ভ I ত উল্লেখ কৰা সমীকৰণৰ সৈতে স্তম্ভ II ত উল্লেখ কৰা মূলৰ প্ৰকৃতি মিলোৱা।', { options: ['(a) P → (iii), Q → (ii), R → (iv), S → (i)', '(b) P → (iii), Q → (iv), R → (ii), S → (i)', '(c) P → (iv), Q → (iii), R → (i), S → (ii)', '(d) P → (ii), Q → (iv), R → (i), S → (iii)'], table: { head: ['স্তম্ভ I', 'স্তম্ভ II'], rows: [['P. x² – 2x + 3 = 0', '(i) মূলকেইটা বাস্তৱ আৰু অপৰিমেয়'], ['Q. 3x² – 2x + 1/3 = 0', '(ii) মূলকেইটা বাস্তৱ আৰু অসমান'], ['R. x² – 4x + 3 = 0', '(iii) মূলকেইটা বাস্তৱ নহয়'], ['S. 2x² – x – 4 = 0', '(iv) মূলকেইটা বাস্তৱ আৰু সমান']] } }),
          Q('m10c4-d8', 8, 'উক্তি (A) আৰু যুক্তি (R) বিবেচনা কৰা।\nউক্তি (A) : (k – 1)x² – 10x + 3 = 0 দ্বিঘাত সমীকৰণটোৰ এটা মূল আনটোৰ অনোন্যক হ\'লে k = 4 হ\'ব।\nযুক্তি (R) : ax² + bx + c = 0 (a ≠ 0) দ্বিঘাত সমীকৰণটোৰ এটা মূল আনটোৰ অনোন্যক হ\'ব যদিহে a = c।')
        ])
      ]
    },
    locked(5, 'সমান্তৰ প্ৰগতি (Arithmetic Progressions)'),
    locked(6, 'ত্ৰিভুজ (Triangles)'),
    locked(7, 'স্থানাংক জ্যামিতি (Coordinate Geometry)'),
    locked(8, 'ত্ৰিকোণমিতিৰ পৰিচয় (Introduction to Trigonometry)'),
    locked(9, 'ত্ৰিকোণমিতিৰ কিছুমান প্ৰয়োগ (Some Applications of Trigonometry)'),
    locked(10, 'বৃত্ত (Circles)'),
    locked(11, 'বৃত্ত সম্বন্ধীয় কালি (Areas Related to Circles)'),
    locked(12, 'পৃষ্ঠকালি আৰু আয়তন (Surface Areas and Volumes)'),
    locked(13, 'পৰিসংখ্যা (Statistics)'),
    locked(14, 'সম্ভাৱিতা (Probability)')
  ]
};
