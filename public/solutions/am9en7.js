// Ready-made English Solutions of one chapter (am9en7: Class 9 Advanced Maths, SEBA English medium, Chapter 7 Plane Geometry). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. Entries with lang: 'en' show English labels. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "am9en7-7-1": {
  "ex": "Exercise 7",
  "no": 1,
  "title": "Exercise 7 · Question 1",
  "q": "Prove that in an isosceles triangle, the bisector of the vertical angle, the altitude from the vertex and the median to the base are the same line.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw an isosceles triangle ABC with apex A and base BC. Draw the line from A meeting BC at D and mark the equal sides AB, AC."
   },
   {
    "t": "p",
    "x": "Given: △ABC is isosceles with AB = AC. AD is the bisector of the vertical angle ∠BAC, meeting the base BC at D."
   },
   {
    "t": "p",
    "x": "To prove: AD is also the median to the base (D is the mid-point of BC) and the altitude from A (AD ⊥ BC). So the three lines are the same line."
   },
   {
    "t": "p",
    "x": "Proof: In △ABD and △ACD:"
   },
   {
    "t": "p",
    "x": "AB = AC (given)"
   },
   {
    "t": "p",
    "x": "∠BAD = ∠CAD (AD bisects ∠BAC)"
   },
   {
    "t": "p",
    "x": "AD = AD (common side)"
   },
   {
    "t": "p",
    "x": "So △ABD ≅ △ACD (SAS)."
   },
   {
    "t": "p",
    "x": "Therefore BD = CD (corresponding sides), so D is the mid-point of BC and AD is the median."
   },
   {
    "t": "p",
    "x": "Also ∠ADB = ∠ADC (corresponding angles). But ∠ADB + ∠ADC = 180° (a linear pair), so each = 90°. So AD ⊥ BC and AD is the altitude."
   },
   {
    "t": "p",
    "x": "Only one line can be drawn from A to the mid-point D of BC, so the bisector of the vertical angle, the median and the altitude are the same line."
   },
   {
    "t": "ans",
    "x": "Proved."
   }
  ]
 },
 "am9en7-7-2": {
  "ex": "Exercise 7",
  "no": 2,
  "title": "Exercise 7 · Question 2",
  "q": "In an isosceles △ABC, the equal sides BA and CA are produced through A up to E and F such that AE = AF. If K and L are the mid points of FB and EC, prove that FB = EC and AK = AL.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw isosceles △ABC (AB = AC). Extend BA beyond A to E and CA beyond A to F with AE = AF. Join FB and EC and mark their mid-points K and L. Join AK and AL."
   },
   {
    "t": "p",
    "x": "Given: In △ABC, AB = AC. BA is produced through A to E and CA is produced through A to F so that AE = AF. K and L are the mid-points of FB and EC."
   },
   {
    "t": "p",
    "x": "To prove: FB = EC and AK = AL."
   },
   {
    "t": "p",
    "x": "Proof: ∠BAF = 180° − ∠BAC (C, A, F are on a line, so ∠BAF and ∠BAC are a linear pair)."
   },
   {
    "t": "p",
    "x": "∠CAE = 180° − ∠BAC (B, A, E are on a line). So ∠BAF = ∠CAE."
   },
   {
    "t": "p",
    "x": "In △ABF and △ACE: AB = AC (given), ∠BAF = ∠CAE, AF = AE (given)."
   },
   {
    "t": "p",
    "x": "So △ABF ≅ △ACE (SAS)."
   },
   {
    "t": "p",
    "x": "Therefore FB = EC (corresponding sides) and ∠ABF = ∠ACE."
   },
   {
    "t": "p",
    "x": "K and L are the mid-points of FB and EC, so BK = ½FB = ½EC = CL."
   },
   {
    "t": "p",
    "x": "In △ABK and △ACL: AB = AC, ∠ABK = ∠ABF = ∠ACE = ∠ACL, BK = CL."
   },
   {
    "t": "p",
    "x": "So △ABK ≅ △ACL (SAS), and AK = AL."
   },
   {
    "t": "ans",
    "x": "Hence FB = EC and AK = AL. (Proved)"
   }
  ]
 },
 "am9en7-7-3": {
  "ex": "Exercise 7",
  "no": 3,
  "title": "Exercise 7 · Question 3",
  "q": "In △XYZ, the bisectors of ∠Y and ∠Z meet at the point O. Prove that ∠YOZ = 90° + ½∠X.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △XYZ, draw the bisectors of ∠Y and ∠Z so that they meet at O, and join O to nothing else."
   },
   {
    "t": "p",
    "x": "Given: In △XYZ the bisectors of ∠Y and ∠Z meet at O."
   },
   {
    "t": "p",
    "x": "To prove: ∠YOZ = 90° + ½∠X."
   },
   {
    "t": "p",
    "x": "Proof: In △XYZ, ∠X + ∠Y + ∠Z = 180° ...(i)"
   },
   {
    "t": "p",
    "x": "OY bisects ∠Y, so ∠OYZ = ½∠Y. OZ bisects ∠Z, so ∠OZY = ½∠Z."
   },
   {
    "t": "p",
    "x": "In △OYZ: ∠YOZ = 180° − ∠OYZ − ∠OZY = 180° − ½(∠Y + ∠Z)"
   },
   {
    "t": "p",
    "x": "From (i): ∠Y + ∠Z = 180° − ∠X, so ∠YOZ = 180° − ½(180° − ∠X) = 180° − 90° + ½∠X = 90° + ½∠X"
   },
   {
    "t": "ans",
    "x": "Proved."
   }
  ]
 },
 "am9en7-7-4": {
  "ex": "Exercise 7",
  "no": 4,
  "title": "Exercise 7 · Question 4",
  "q": "In △PQR, ∠Q > ∠R. The bisector of ∠P meets QR at L and PM is the altitude of the triangle. Prove that ∠LPM = ½(∠Q − ∠R).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △PQR with ∠Q greater than ∠R, draw the bisector PL of ∠P meeting QR at L, and the perpendicular PM from P to QR. M lies between Q and L."
   },
   {
    "t": "p",
    "x": "Given: In △PQR, ∠Q > ∠R. PL bisects ∠P (L on QR) and PM ⊥ QR (M on QR)."
   },
   {
    "t": "p",
    "x": "To prove: ∠LPM = ½(∠Q − ∠R)."
   },
   {
    "t": "p",
    "x": "Proof: PL bisects ∠P, so ∠QPL = ½∠P = ½(180° − ∠Q − ∠R) = 90° − ½(∠Q + ∠R)."
   },
   {
    "t": "p",
    "x": "In △PQL, the exterior angle at L is ∠PLR = ∠PQL + ∠QPL = ∠Q + 90° − ½(∠Q + ∠R) = 90° + ½(∠Q − ∠R)."
   },
   {
    "t": "p",
    "x": "Since ∠Q > ∠R, ∠PLR is obtuse, so the foot M of the perpendicular lies on the side of L towards Q. Then ∠PLM = 180° − ∠PLR = 90° − ½(∠Q − ∠R)."
   },
   {
    "t": "p",
    "x": "In the right triangle PML (∠PML = 90°): ∠LPM = 90° − ∠PLM = 90° − [90° − ½(∠Q − ∠R)] = ½(∠Q − ∠R)."
   },
   {
    "t": "ans",
    "x": "Proved."
   }
  ]
 },
 "am9en7-7-5": {
  "ex": "Exercise 7",
  "no": 5,
  "title": "Exercise 7 · Question 5",
  "q": "In the isosceles △ABC, AB = AC. The bisectors of ∠B and ∠C meet the opposite sides at D and E. Prove that DE ∥ BC.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw isosceles △ABC (AB = AC), draw the bisector of ∠B meeting AC at D, the bisector of ∠C meeting AB at E, and join DE."
   },
   {
    "t": "p",
    "x": "Given: In △ABC, AB = AC. The bisector of ∠B meets AC at D and the bisector of ∠C meets AB at E."
   },
   {
    "t": "p",
    "x": "To prove: DE ∥ BC."
   },
   {
    "t": "p",
    "x": "Proof: AB = AC, so ∠ABC = ∠ACB (angles opposite equal sides). Hence ½∠ABC = ½∠ACB, i.e. ∠DBC = ∠ECB."
   },
   {
    "t": "p",
    "x": "In △EBC and △DCB: ∠EBC = ∠DCB (∠ABC = ∠ACB), BC = CB (common), ∠ECB = ∠DBC (shown above)."
   },
   {
    "t": "p",
    "x": "So △EBC ≅ △DCB (ASA), and BE = CD."
   },
   {
    "t": "p",
    "x": "AB = AC and BE = CD, so AB − BE = AC − CD, i.e. AE = AD."
   },
   {
    "t": "p",
    "x": "So in △ADE, ∠AED = ∠ADE (angles opposite equal sides) = ½(180° − ∠A)."
   },
   {
    "t": "p",
    "x": "Also ∠ABC = ∠ACB = ½(180° − ∠A)."
   },
   {
    "t": "p",
    "x": "So ∠AED = ∠ABC. These are corresponding angles for the lines ED and BC with transversal AB, so ED ∥ BC."
   },
   {
    "t": "ans",
    "x": "Proved."
   }
  ]
 },
 "am9en7-7-6": {
  "ex": "Exercise 7",
  "no": 6,
  "title": "Exercise 7 · Question 6",
  "q": "If the bisector of an angle of a triangle also bisects the opposite side, prove that the triangle is isosceles.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △ABC, the line AD to the mid-point D of BC which also bisects angle A, and extend AD beyond D to E with DE = AD; join C to E."
   },
   {
    "t": "p",
    "x": "Given: In △ABC the bisector AD of ∠A also bisects the opposite side BC, i.e. BD = DC."
   },
   {
    "t": "p",
    "x": "To prove: △ABC is isosceles (AB = AC)."
   },
   {
    "t": "p",
    "x": "Construction: Produce AD to E so that DE = AD. Join CE."
   },
   {
    "t": "p",
    "x": "Proof: In △ABD and △ECD: BD = CD (given), AD = ED (construction), ∠ADB = ∠EDC (vertically opposite angles)."
   },
   {
    "t": "p",
    "x": "So △ABD ≅ △ECD (SAS). Therefore AB = EC and ∠BAD = ∠CED."
   },
   {
    "t": "p",
    "x": "But ∠BAD = ∠CAD (AD bisects ∠A), so ∠CAD = ∠CED, i.e. ∠CAE = ∠CEA."
   },
   {
    "t": "p",
    "x": "In △ACE, the sides opposite equal angles are equal: CE = CA."
   },
   {
    "t": "p",
    "x": "AB = EC and EC = CA, so AB = AC."
   },
   {
    "t": "ans",
    "x": "△ABC is isosceles. (Proved)"
   }
  ]
 },
 "am9en7-7-7": {
  "ex": "Exercise 7",
  "no": 7,
  "title": "Exercise 7 · Question 7",
  "q": "In the quadrilateral ABCD, sides AB and BC are equal and the perpendicular bisectors of sides AD and CD meet at O. Prove that BO bisects ∠ABC.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw quadrilateral ABCD with AB = BC. Draw the perpendicular bisectors of AD and CD, mark their meeting point O, and join OA, OB, OC, OD."
   },
   {
    "t": "p",
    "x": "Given: ABCD is a quadrilateral with AB = BC. The perpendicular bisectors of AD and CD meet at O."
   },
   {
    "t": "p",
    "x": "To prove: BO bisects ∠ABC, i.e. ∠ABO = ∠CBO."
   },
   {
    "t": "p",
    "x": "Construction: Join OA, OB, OC and OD."
   },
   {
    "t": "p",
    "x": "Proof: O is on the perpendicular bisector of AD, so OA = OD (every point on the perpendicular bisector of a segment is equidistant from its ends)."
   },
   {
    "t": "p",
    "x": "O is on the perpendicular bisector of CD, so OC = OD."
   },
   {
    "t": "p",
    "x": "So OA = OC."
   },
   {
    "t": "p",
    "x": "In △ABO and △CBO: AB = CB (given), OA = OC (shown), BO = BO (common)."
   },
   {
    "t": "p",
    "x": "So △ABO ≅ △CBO (SSS), and ∠ABO = ∠CBO."
   },
   {
    "t": "ans",
    "x": "BO bisects ∠ABC. (Proved)"
   }
  ]
 },
 "am9en7-7-8": {
  "ex": "Exercise 7",
  "no": 8,
  "title": "Exercise 7 · Question 8",
  "q": "If the medians of a triangle are equal, prove that the triangle is equilateral.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △ABC with the medians AD, BE, CF meeting at G."
   },
   {
    "t": "p",
    "x": "Given: In △ABC the medians BE and CF are equal (BE = CF). Let the medians meet at the centroid G. (Similarly the third median AD is equal to them.)"
   },
   {
    "t": "p",
    "x": "To prove: AB = BC = CA."
   },
   {
    "t": "p",
    "x": "Proof: The centroid divides each median in the ratio 2 : 1, so BG = ⅔BE and CG = ⅔CF."
   },
   {
    "t": "p",
    "x": "BE = CF, so BG = CG. Also GE = ⅓BE = ⅓CF = GF."
   },
   {
    "t": "p",
    "x": "In △BGF and △CGE: BG = CG, GF = GE, ∠BGF = ∠CGE (vertically opposite angles)."
   },
   {
    "t": "p",
    "x": "So △BGF ≅ △CGE (SAS), and BF = CE."
   },
   {
    "t": "p",
    "x": "F and E are the mid-points of AB and AC, so BF = ½AB and CE = ½AC. Hence ½AB = ½AC, i.e. AB = AC."
   },
   {
    "t": "p",
    "x": "In the same way, taking the medians AD and BE (or AD and CF), BC = AC (or AB = BC)."
   },
   {
    "t": "p",
    "x": "So AB = BC = CA."
   },
   {
    "t": "ans",
    "x": "The triangle is equilateral. (Proved)"
   }
  ]
 },
 "am9en7-7-9": {
  "ex": "Exercise 7",
  "no": 9,
  "title": "Exercise 7 · Question 9",
  "q": "In an equilateral triangle, prove that the centroid, the circumcentre and the in-centre coincide.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw an equilateral triangle ABC and its three medians AD, BE, CF meeting at G."
   },
   {
    "t": "p",
    "x": "Given: △ABC is equilateral. To prove: the centroid, circumcentre, in-centre (and orthocentre) are the same point."
   },
   {
    "t": "p",
    "x": "Proof: ABC is isosceles with AB = AC, so by Q1 the median, the altitude, the bisector of ∠A and the perpendicular bisector of BC from A are the same line. In the same way for B and C."
   },
   {
    "t": "p",
    "x": "So the three medians are also the three angle bisectors and also the three perpendicular bisectors of the sides (and the altitudes)."
   },
   {
    "t": "p",
    "x": "The medians meet at the centroid G. The angle bisectors meet at the in-centre I. The perpendicular bisectors meet at the circumcentre O."
   },
   {
    "t": "p",
    "x": "These three sets of lines are the same three lines, and three lines meet in one point, so G = I = O (and this point is also the orthocentre)."
   },
   {
    "t": "ans",
    "x": "In an equilateral triangle the centroid, circumcentre and in-centre coincide. (Proved)"
   }
  ]
 },
 "am9en7-7-10": {
  "ex": "Exercise 7",
  "no": 10,
  "title": "Exercise 7 · Question 10",
  "q": "AD, BE and CF are the medians of △ABC. Prove that 4(AD + BE + CF) > 3(BC + CA + AB).",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △ABC with its medians AD, BE, CF meeting at G."
   },
   {
    "t": "p",
    "x": "Given: AD, BE, CF are the medians of △ABC, meeting at the centroid G."
   },
   {
    "t": "p",
    "x": "To prove: 4(AD + BE + CF) > 3(BC + CA + AB)."
   },
   {
    "t": "p",
    "x": "Proof: G divides each median in the ratio 2 : 1, so BG = ⅔BE, CG = ⅔CF, AG = ⅔AD."
   },
   {
    "t": "p",
    "x": "In △BGC, the sum of two sides is greater than the third: BG + CG > BC, i.e. ⅔BE + ⅔CF > BC ...(i)"
   },
   {
    "t": "p",
    "x": "In △CGA: CG + AG > CA, i.e. ⅔CF + ⅔AD > CA ...(ii)"
   },
   {
    "t": "p",
    "x": "In △AGB: AG + BG > AB, i.e. ⅔AD + ⅔BE > AB ...(iii)"
   },
   {
    "t": "p",
    "x": "Adding (i), (ii), (iii): (4/3)(AD + BE + CF) > BC + CA + AB"
   },
   {
    "t": "p",
    "x": "Multiplying by 3: 4(AD + BE + CF) > 3(BC + CA + AB)"
   },
   {
    "t": "ans",
    "x": "Proved."
   }
  ]
 },
 "am9en7-7-11": {
  "ex": "Exercise 7",
  "no": 11,
  "title": "Exercise 7 · Question 11",
  "q": "The point of intersection of the bisectors of ∠A and ∠C of the quadrilateral ABCD lies on the diagonal BD. Prove that the point of intersection of the bisectors of ∠B and ∠D lies on the diagonal AC.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw quadrilateral ABCD with the diagonals AC and BD. Draw the bisectors of ∠A and ∠C meeting at P on BD. Then draw the bisectors of ∠B and ∠D to meet AC."
   },
   {
    "t": "p",
    "x": "Given: In quadrilateral ABCD, the bisectors of ∠A and ∠C meet at a point P on the diagonal BD."
   },
   {
    "t": "p",
    "x": "To prove: the bisectors of ∠B and ∠D meet at a point of the diagonal AC."
   },
   {
    "t": "p",
    "x": "Proof: In △ABD, AP bisects ∠A and meets BD at P. By the angle-bisector theorem (the bisector of an angle of a triangle divides the opposite side in the ratio of the other two sides): BP/PD = AB/AD ...(i)"
   },
   {
    "t": "p",
    "x": "In △CBD, CP bisects ∠C and meets BD at P, so BP/PD = CB/CD ...(ii)"
   },
   {
    "t": "p",
    "x": "From (i) and (ii): AB/AD = CB/CD, i.e. AB/CB = AD/CD ...(iii)"
   },
   {
    "t": "p",
    "x": "Let the bisector of ∠B meet AC at Q. In △ABC: AQ/QC = AB/CB."
   },
   {
    "t": "p",
    "x": "Let the bisector of ∠D meet AC at Q′. In △ADC: AQ′/Q′C = AD/CD."
   },
   {
    "t": "p",
    "x": "By (iii), AQ/QC = AQ′/Q′C. A point of AC is fixed by the ratio in which it divides AC, so Q and Q′ are the same point."
   },
   {
    "t": "ans",
    "x": "The bisectors of ∠B and ∠D meet on the diagonal AC. (Proved)"
   }
  ]
 },
 "am9en7-7-12": {
  "ex": "Exercise 7",
  "no": 12,
  "title": "Exercise 7 · Question 12",
  "q": "D is the mid point of the side BC of △ABC. The bisectors of ∠ADB and ∠ADC meet AB and AC at E and F. Prove that EF ∥ BC.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △ABC, mark the mid-point D of BC and join AD. Draw the bisectors of ∠ADB and ∠ADC to meet AB at E and AC at F. Join EF."
   },
   {
    "t": "p",
    "x": "Given: D is the mid-point of BC in △ABC. The bisector of ∠ADB meets AB at E and the bisector of ∠ADC meets AC at F."
   },
   {
    "t": "p",
    "x": "To prove: EF ∥ BC."
   },
   {
    "t": "p",
    "x": "Proof: In △ADB, DE bisects ∠ADB, so by the angle-bisector theorem AE/EB = DA/DB ...(i)"
   },
   {
    "t": "p",
    "x": "In △ADC, DF bisects ∠ADC, so AF/FC = DA/DC ...(ii)"
   },
   {
    "t": "p",
    "x": "D is the mid-point of BC, so DB = DC. From (i) and (ii): AE/EB = AF/FC."
   },
   {
    "t": "p",
    "x": "By the converse of the basic proportionality theorem, EF ∥ BC."
   },
   {
    "t": "ans",
    "x": "Proved."
   }
  ]
 },
 "am9en7-7-13": {
  "ex": "Exercise 7",
  "no": 13,
  "title": "Exercise 7 · Question 13",
  "q": "The medians BE and CD of △ABC are produced up to F and G such that BE = EF and CD = DG. Prove that G, A and F are collinear.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw △ABC with the medians BE (E on AC) and CD (D on AB). Produce BE to F with EF = BE and CD to G with DG = CD. Join AF and AG."
   },
   {
    "t": "p",
    "x": "Given: In △ABC, BE and CD are medians (E on AC, D on AB). BE is produced to F so that EF = BE, and CD is produced to G so that DG = CD."
   },
   {
    "t": "p",
    "x": "To prove: G, A, F are collinear."
   },
   {
    "t": "p",
    "x": "Proof: E is the mid-point of AC (BE is a median) and also of BF (EF = BE). So the diagonals AC and BF of quadrilateral ABCF bisect each other; hence ABCF is a parallelogram."
   },
   {
    "t": "p",
    "x": "So AF ∥ BC (opposite sides) ...(i) and AF = BC."
   },
   {
    "t": "p",
    "x": "D is the mid-point of AB and also of CG (DG = CD). So the diagonals AB and CG of quadrilateral ACBG bisect each other; hence ACBG is a parallelogram."
   },
   {
    "t": "p",
    "x": "So AG ∥ CB (opposite sides) ...(ii) and AG = BC."
   },
   {
    "t": "p",
    "x": "From (i) and (ii), AF and AG are both parallel to BC and pass through the same point A. Only one line can be drawn through A parallel to BC, so AF and AG lie on the same line. Also AF = AG = BC, so F and G are on opposite sides of A."
   },
   {
    "t": "ans",
    "x": "G, A and F are collinear (A is the mid-point of GF). (Proved)"
   }
  ]
 },
 "am9en7-7-14": {
  "ex": "Exercise 7",
  "no": 14,
  "title": "Exercise 7 · Question 14",
  "q": "Prove that the pedal triangle of an equilateral triangle is also an equilateral triangle.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Figure: draw an equilateral triangle ABC and its three altitudes AD, BE, CF. Join D, E, F."
   },
   {
    "t": "p",
    "x": "Given: △ABC is equilateral. AD, BE, CF are the altitudes (D on BC, E on CA, F on AB). The pedal triangle is DEF."
   },
   {
    "t": "p",
    "x": "To prove: △DEF is equilateral."
   },
   {
    "t": "p",
    "x": "Proof: ABC is equilateral, hence isosceles from each vertex. By Q1, the altitude from A is also the median, so D is the mid-point of BC. Similarly E and F are the mid-points of CA and AB."
   },
   {
    "t": "p",
    "x": "By the mid-point theorem (the line joining the mid-points of two sides of a triangle is parallel to the third side and half of it):"
   },
   {
    "t": "p",
    "x": "In △ABC: EF = ½BC, FD = ½CA and DE = ½AB."
   },
   {
    "t": "p",
    "x": "AB = BC = CA, so DE = EF = FD."
   },
   {
    "t": "ans",
    "x": "△DEF is equilateral. (Proved)"
   }
  ]
 }
});
