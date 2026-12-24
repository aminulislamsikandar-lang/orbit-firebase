// Ready-made English Solutions of one chapter (am9en8: Class 9 Advanced Maths, SEBA English medium, Chapter 8 Some Special Geometrical Constructions). solutions.js loads this file on demand, the first time a student opens (or is about to open) a Solution of this chapter.
// Entry format and block types: see the header of /solutions-data.js. Entries with lang: 'en' show English labels. The ids listed in /solutions-data.js must match the ids in this file (tests/solutions.test.js checks it).
window.SOLN_DATA = window.SOLN_DATA || {};
Object.assign(window.SOLN_DATA, {
 "am9en8-8-1": {
  "ex": "Exercise 8",
  "no": 1,
  "title": "Exercise 8 · Question 1",
  "q": "Draw a rectangle equal in area to a given triangle.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a triangle ABC. To construct: a rectangle whose area is equal to the area of △ABC."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw the given triangle ABC. Take BC as its base."
   },
   {
    "t": "p",
    "x": "Step 2: From A draw AD ⊥ BC meeting BC at D (the altitude)."
   },
   {
    "t": "p",
    "x": "Step 3: Bisect AD: draw the perpendicular bisector of AD. It meets AD at E (so AE = ED = ½AD)."
   },
   {
    "t": "p",
    "x": "Step 4: Through E draw a line parallel to BC."
   },
   {
    "t": "p",
    "x": "Step 5: At B and at C draw perpendiculars to BC, meeting the line through E at P and Q."
   },
   {
    "t": "p",
    "x": "Step 6: Then BCQP is the required rectangle."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "BCQP has three right angles (BP ⊥ BC, CQ ⊥ BC, and PQ ∥ BC), so it is a rectangle."
   },
   {
    "t": "p",
    "x": "Its length is BC and its breadth BP = DE = ½AD (the distance between the parallel lines BC and PQ)."
   },
   {
    "t": "p",
    "x": "Area of the rectangle = BC × ½AD = ½ × BC × AD = area of △ABC."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 },
 "am9en8-8-2": {
  "ex": "Exercise 8",
  "no": 2,
  "title": "Exercise 8 · Question 2",
  "q": "On a given base, draw a triangle equal in area to a given triangle. [Hint: use the method of the book's Example 5, a triangle with the same area and a different base.]",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a triangle ABC and a base of length m. To construct: a triangle with base m whose area equals the area of △ABC."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw △ABC. On the ray BC (produced if m > BC) mark the point D such that BD = m."
   },
   {
    "t": "p",
    "x": "Step 2: Join AD."
   },
   {
    "t": "p",
    "x": "Step 3: Through C draw a line parallel to DA. It meets the line BA (produced beyond A if m < BC) at the point E."
   },
   {
    "t": "p",
    "x": "Step 4: Join DE. Then △BDE is the required triangle: its base is BD = m."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "△ADC and △ADE stand on the same base AD and lie between the same parallel lines AD and CE, so area(△ADC) = area(△ADE)."
   },
   {
    "t": "p",
    "x": "If D is beyond C: area(△ABC) = area(△ABD) − area(△ADC) = area(△ABD) − area(△ADE) = area(△EBD) (E lies on AB, and △ABD = △EBD + △AED)."
   },
   {
    "t": "p",
    "x": "If D is between B and C: area(△ABC) = area(△ABD) + area(△ADC) = area(△ABD) + area(△ADE) = area(△EBD) (A lies between B and E)."
   },
   {
    "t": "p",
    "x": "In both cases area(△BDE) = area(△ABC) and BD = m."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 },
 "am9en8-8-3": {
  "ex": "Exercise 8",
  "no": 3,
  "title": "Exercise 8 · Question 3",
  "q": "Draw a rectangle on a given base equal in area to a given rectangle.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a rectangle with sides a (base) and b, and a new base of length m. To construct: a rectangle on the base m whose area equals ab."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw two rays OX and OY from a point O, making an acute angle."
   },
   {
    "t": "p",
    "x": "Step 2: On OX mark OP = m (the given base) and OQ = a (the base of the given rectangle)."
   },
   {
    "t": "p",
    "x": "Step 3: On OY mark OR = b (the other side of the given rectangle)."
   },
   {
    "t": "p",
    "x": "Step 4: Join PR. Through Q draw a line parallel to PR meeting OY at S. Then OS is the required other side."
   },
   {
    "t": "p",
    "x": "Step 5: Draw a rectangle with sides m and OS. It is the required rectangle."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "QS ∥ PR, so in △OPR: OS/OR = OQ/OP (basic proportionality theorem)."
   },
   {
    "t": "p",
    "x": "OS/b = a/m, so OS = ab/m."
   },
   {
    "t": "p",
    "x": "Area of the new rectangle = m × OS = m × ab/m = ab = area of the given rectangle."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 },
 "am9en8-8-4": {
  "ex": "Exercise 8",
  "no": 4,
  "title": "Exercise 8 · Question 4",
  "q": "In a given circle, draw (i) an equilateral triangle (ii) a square (iii) a regular pentagon (iv) a regular hexagon (v) a regular decagon.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a circle with centre O and radius r. To construct inside it (i) an equilateral triangle (ii) a square (iii) a regular pentagon (iv) a regular hexagon (v) a regular decagon."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: (iv) Regular hexagon: Mark a point A on the circle. With the compass set to the radius r and centre A, cut the circle at B. With centre B cut the circle at C, and continue in the same way to get D, E, F. Join AB, BC, CD, DE, EF, FA. ABCDEF is a regular hexagon."
   },
   {
    "t": "p",
    "x": "Step 2: (i) Equilateral triangle: Join the alternate vertices A, C, E of this hexagon. ACE is an equilateral triangle."
   },
   {
    "t": "p",
    "x": "Step 3: (ii) Square: Draw two diameters AC and BD perpendicular to each other (the perpendicular bisector of AC through O). They meet the circle at A, B, C, D. Join AB, BC, CD, DA. ABCD is a square."
   },
   {
    "t": "p",
    "x": "Step 4: (iii) Regular pentagon: Draw two perpendicular diameters. Let A be an end of the vertical diameter and B an end of the horizontal diameter. Bisect OB at M. With centre M and radius MA draw an arc cutting the radius OC (the radius opposite to OB) at N. Then AN is the side of the regular pentagon. Starting from A, mark off arcs equal to AN round the circle five times and join consecutive points."
   },
   {
    "t": "p",
    "x": "Step 5: (v) Regular decagon: In the pentagon of (iii), bisect each of the five arcs between consecutive vertices (draw the perpendicular bisector of each side). The 5 vertices and the 5 new points give 10 points on the circle. Join them in order. (Alternatively ON is the side of the decagon.)"
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "(iv) Each of the triangles OAB, OBC, … has OA = OB = AB = r, so it is equilateral and ∠AOB = 60°. Six equal angles of 60° fill the whole 360°, so the six chords are equal: a regular hexagon."
   },
   {
    "t": "p",
    "x": "(i) The chords AC, CE, EA each cut off an arc of 120°, so they are equal chords: the triangle is equilateral."
   },
   {
    "t": "p",
    "x": "(ii) The diameters are perpendicular, so the four central angles are 90° and the four chords AB, BC, CD, DA are equal. The diagonals AC and BD are equal and bisect each other at right angles, so ABCD is a square."
   },
   {
    "t": "p",
    "x": "(iii) Let r = 1. OM = ½, MN = MA = √(1 + ¼) = √5/2, so ON = MN − OM = (√5 − 1)/2. AN² = OA² + ON² = 1 + (6 − 2√5)/4 = (10 − 2√5)/4, so AN = √(10 − 2√5)/2 = 2 sin 36°, which is the side of the regular pentagon in a circle of radius 1. So five chords of length AN fit round the circle."
   },
   {
    "t": "p",
    "x": "(v) Bisecting the 72° arcs gives ten equal arcs of 36°, so the ten chords are equal and the decagon is regular. (ON = (√5 − 1)/2 = 2 sin 18° is also the side of the decagon.)"
   },
   {
    "t": "ans",
    "x": "Ans: (i) to (v) are constructed as above."
   }
  ]
 },
 "am9en8-8-5": {
  "ex": "Exercise 8",
  "no": 5,
  "title": "Exercise 8 · Question 5",
  "q": "Draw a triangle similar to a given triangle, with sides (i) 2/5 (ii) 3/5 (iii) 1/4 of the sides of the given triangle.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a triangle ABC. To construct: a triangle similar to △ABC whose sides are (i) 2/5 (ii) 3/5 (iii) 1/4 of the corresponding sides of △ABC."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw △ABC. Draw a ray BX making an acute angle with BC on the side opposite to A."
   },
   {
    "t": "p",
    "x": "Step 2: On BX mark off n equal distances BB₁ = B₁B₂ = … = BBₙ, where n is the denominator of the ratio: n = 5 for (i) and (ii), n = 4 for (iii)."
   },
   {
    "t": "p",
    "x": "Step 3: Join BₙC."
   },
   {
    "t": "p",
    "x": "Step 4: Through B_m draw a line parallel to BₙC meeting BC at C′, where m is the numerator: m = 2 in (i), m = 3 in (ii), m = 1 in (iii)."
   },
   {
    "t": "p",
    "x": "Step 5: Through C′ draw a line parallel to CA meeting BA at A′."
   },
   {
    "t": "p",
    "x": "Step 6: Then △A′BC′ is the required triangle."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "B_mC′ ∥ BₙC, so in △BBₙC the basic proportionality (intercept) theorem gives BC′/BC = BB_m/BBₙ = m/n."
   },
   {
    "t": "p",
    "x": "C′A′ ∥ CA, so ∠BC′A′ = ∠BCA and ∠BA′C′ = ∠BAC, and ∠B is common. So △A′BC′ ~ △ABC (AA similarity)."
   },
   {
    "t": "p",
    "x": "Hence A′B/AB = BC′/BC = A′C′/AC = m/n: (i) 2/5, (ii) 3/5, (iii) 1/4."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 },
 "am9en8-8-6": {
  "ex": "Exercise 8",
  "no": 6,
  "title": "Exercise 8 · Question 6",
  "q": "Draw a quadrilateral similar to a given quadrilateral, with sides (i) 2/5 (ii) 3/5 (iii) 1/4 of the sides of the given quadrilateral.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a quadrilateral ABCD. To construct: a quadrilateral similar to ABCD whose sides are (i) 2/5 (ii) 3/5 (iii) 1/4 of the corresponding sides."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw the quadrilateral ABCD and join the diagonal AC."
   },
   {
    "t": "p",
    "x": "Step 2: Draw a ray AX making an acute angle with AB. Mark n equal distances AA₁ = A₁A₂ = … = AAₙ on it (n = 5 for (i) and (ii), n = 4 for (iii))."
   },
   {
    "t": "p",
    "x": "Step 3: Join AₙB. Through A_m draw a line parallel to AₙB meeting AB at B′ (m = 2, 3, 1 for (i), (ii), (iii)). Then AB′ = (m/n)AB."
   },
   {
    "t": "p",
    "x": "Step 4: Through B′ draw B′C′ ∥ BC meeting AC at C′."
   },
   {
    "t": "p",
    "x": "Step 5: Through C′ draw C′D′ ∥ CD meeting AD at D′."
   },
   {
    "t": "p",
    "x": "Step 6: Then AB′C′D′ is the required quadrilateral."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "B′C′ ∥ BC, so △AB′C′ ~ △ABC and AB′/AB = AC′/AC = B′C′/BC = m/n."
   },
   {
    "t": "p",
    "x": "C′D′ ∥ CD, so △AC′D′ ~ △ACD and AC′/AC = AD′/AD = C′D′/CD = m/n."
   },
   {
    "t": "p",
    "x": "So AB′/AB = B′C′/BC = C′D′/CD = D′A/DA = m/n. The angles at B′, C′, D′ are equal to the angles at B, C, D (parallel lines) and the angle at A is common, so the quadrilaterals are similar."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 },
 "am9en8-8-7": {
  "ex": "Exercise 8",
  "no": 7,
  "title": "Exercise 8 · Question 7",
  "q": "Construct a square equal in area to a rectangle with sides (i) 8 cm and 2 cm (ii) 10 cm and 2.5 cm.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: rectangles of sides (i) 8 cm and 2 cm (ii) 10 cm and 2.5 cm. To construct: a square of the same area."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: (i) Draw a line AB = 8 cm. Produce it to C so that BC = 2 cm. Then AC = 10 cm."
   },
   {
    "t": "p",
    "x": "Step 2: Bisect AC at O and, with centre O and radius OA, draw a semicircle on AC."
   },
   {
    "t": "p",
    "x": "Step 3: At B draw BD ⊥ AC meeting the semicircle at D. Then BD = 4 cm."
   },
   {
    "t": "p",
    "x": "Step 4: Construct a square with side BD = 4 cm. Its area 16 cm² = 8 × 2."
   },
   {
    "t": "p",
    "x": "Step 5: (ii) In the same way take AB = 10 cm, BC = 2.5 cm (AC = 12.5 cm). The perpendicular at B meets the semicircle at D with BD = 5 cm."
   },
   {
    "t": "p",
    "x": "Step 6: Construct a square with side BD = 5 cm. Its area 25 cm² = 10 × 2.5."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "∠ADC = 90° (angle in a semicircle) and DB ⊥ AC."
   },
   {
    "t": "p",
    "x": "△ABD ~ △DBC (each has a right angle and ∠BAD = ∠BDC), so BD/BC = AB/BD, i.e. BD² = AB × BC."
   },
   {
    "t": "p",
    "x": "(i) BD² = 8 × 2 = 16, so BD = 4 cm. (ii) BD² = 10 × 2.5 = 25, so BD = 5 cm."
   },
   {
    "t": "p",
    "x": "So the square on BD has the same area as the rectangle with sides AB and BC."
   },
   {
    "t": "ans",
    "x": "Ans: Squares of side 4 cm for (i) and 5 cm for (ii)."
   }
  ]
 },
 "am9en8-8-8": {
  "ex": "Exercise 8",
  "no": 8,
  "title": "Exercise 8 · Question 8",
  "q": "Draw a square when a diagonal is given.",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: the length d of a diagonal. To construct: a square with that diagonal."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw a line segment AC = d."
   },
   {
    "t": "p",
    "x": "Step 2: Draw the perpendicular bisector of AC. It meets AC at O."
   },
   {
    "t": "p",
    "x": "Step 3: With centre O and radius OA, mark the points B and D on the perpendicular bisector, one on each side of AC."
   },
   {
    "t": "p",
    "x": "Step 4: Join AB, BC, CD, DA. ABCD is the required square."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "OA = OC = OB = OD = d/2, so the diagonals AC and BD are equal and bisect each other."
   },
   {
    "t": "p",
    "x": "The diagonals are perpendicular (BD is the perpendicular bisector of AC)."
   },
   {
    "t": "p",
    "x": "A quadrilateral whose diagonals are equal and bisect each other at right angles is a square."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 },
 "am9en8-8-9": {
  "ex": "Exercise 8",
  "no": 9,
  "title": "Exercise 8 · Question 9",
  "q": "Draw a triangle similar to a given triangle, with sides 7/5 times the corresponding sides of the given triangle. [Hint: let ABC be the triangle. Divide BC into 5 equal parts D1, D2, D3, D4. Then BD2 = 2/5 BC. Produce BC to E so that CE = BD2, so BE = 7/5 BC. Draw EF ∥ CA meeting BA produced at F. Then BEF is the required triangle.]",
  "lang": "en",
  "lbl": "Solution:",
  "blocks": [
   {
    "t": "p",
    "x": "Given: a triangle ABC. To construct: a triangle similar to △ABC with sides 7/5 times the corresponding sides."
   },
   {
    "t": "lbl",
    "x": "Steps of construction:"
   },
   {
    "t": "p",
    "x": "Step 1: Draw △ABC. Draw a ray BX making an acute angle with BC on the side opposite to A."
   },
   {
    "t": "p",
    "x": "Step 2: On BX mark 5 equal distances BB₁ = B₁B₂ = B₂B₃ = B₃B₄ = B₄B₅. Join B₅C."
   },
   {
    "t": "p",
    "x": "Step 3: Through B₁, B₂, B₃, B₄ draw lines parallel to B₅C meeting BC at D₁, D₂, D₃, D₄. These divide BC into five equal parts, so BD₂ = (2/5)BC."
   },
   {
    "t": "p",
    "x": "Step 4: Produce BC to E so that CE = BD₂ (use the compass). Then BE = BC + (2/5)BC = (7/5)BC."
   },
   {
    "t": "p",
    "x": "Step 5: Through E draw EF ∥ CA meeting BA produced at F."
   },
   {
    "t": "p",
    "x": "Step 6: Then △BEF is the required triangle."
   },
   {
    "t": "lbl",
    "x": "Justification:"
   },
   {
    "t": "p",
    "x": "EF ∥ CA, so ∠BEF = ∠BCA and ∠BFE = ∠BAC, and ∠B is common. So △BEF ~ △BCA."
   },
   {
    "t": "p",
    "x": "Therefore BE/BC = BF/BA = EF/CA = 7/5."
   },
   {
    "t": "ans",
    "x": "Ans: The construction is complete."
   }
  ]
 }
});
