// Class 10 Mathematics, SEBA, English medium. Question ids start with m10en<chapter>- so they never clash with c10-maths (Assamese medium, m10c).
// Only Chapter 6 Triangles is built so far (Exercises 6.1-6.3). `context` is hidden from students and only sent to the AI (chapter notes and the answer key).
// No `medium` field: a course without one is English medium.
module.exports = {
  id: 'c10-maths-en',
  subject: 'Mathematics',
  class: 10,
  chapters: [
{
      "no": 6,
      "title": "Triangles",
      "kind": "Geometry",
      "context": "Chapter 6: Triangles (Class 10 Mathematics, SEBA, English medium). This chapter has only Exercises 6.1, 6.2 and 6.3 (no in-text question boxes). Answer in simple English and show every step. Where a question refers to a figure, the figure is described in square brackets; the textbook figure is the final reference.\nSimilar figures: Two figures with the same shape but not necessarily the same size are similar; all congruent figures are similar but similar figures need not be congruent. Two polygons with the same number of sides are similar if corresponding angles are equal AND corresponding sides are in the same ratio. Both conditions are needed (a square and a rhombus have proportional sides but unequal angles). All circles are similar, all squares are similar, all equilateral triangles are similar.\nBasic Proportionality Theorem (Thales): Theorem 6.1: a line drawn parallel to one side of a triangle, cutting the other two sides, divides them in the same ratio. Theorem 6.2 (converse): if a line divides two sides of a triangle in the same ratio, it is parallel to the third side. Uses: the line through the mid-point of one side parallel to another bisects the third side; the mid-point theorem; the trapezium diagonal result AO/BO = CO/DO.\nCriteria for similarity of triangles: AAA (or AA): two equal angles make the triangles similar. SSS: all three pairs of sides in the same ratio. SAS: one angle equal and the sides including it in the same ratio. RHS note: in right triangles, the hypotenuse and one side proportional also gives similarity. Write the similarity in the correct vertex order, since the order shows which vertices correspond.\nUseful results and tips: Corresponding sides of similar triangles are proportional, and medians of similar triangles are in the same ratio as the sides (AB/PQ = AD/PM). If angle ADC = angle BAC (common angle C), then CA squared = CB x CD. Shadow problems: objects and their shadows at the same time form similar triangles, so heights are proportional to shadow lengths. In proofs, first state which two criteria angles or sides you use, then name the similarity, then write the proportional sides.\nAnswer key. Ex 6.1: Q1 (i) similar (ii) similar (iii) equilateral (iv) (a) equal (b) proportional | Q2 (i) Similar: two circles of different radii; two squares of different side lengths (also any two equilateral triangles, or two maps of the same place on different scales). (ii) Non-similar: a square and a rectangle that is not a square; a triangle and a quadrilateral (also an equilateral triangle and a right-angled triangle). | Q3 Not similar. The corresponding sides are proportional (3 : 1.5 = 2 : 1), but the corresponding angles are not equal: every angle of the square is 90 degrees, while the angles of PQRS are not 90 degrees. Both conditions are needed for similarity.\nEx 6.2: Q1 By the Basic Proportionality Theorem, AD/DB = AE/EC. (i) 1.5/3 = 1/EC, so EC = 3/1.5 = 2 cm. (ii) AD/7.2 = 1.8/5.4, so AD = 7.2 x 1.8 / 5.4 = 2.4 cm. | Q2 Check whether PE/EQ = PF/FR (converse of the theorem). (i) PE/EQ = 3.9/3 = 1.3 and PF/FR = 3.6/2.4 = 1.5. Not equal, so EF is not parallel to QR. (ii) PE/QE = 4/4.5 = 8/9 and PF/RF = 8/9. Equal, so EF ∥ QR. (iii) EQ = 1.28 - 0.18 = 1.10 and FR = 2.56 - 0.36 = 2.20. PE/EQ = 0.18/1.10 = 9/55 and PF/FR = 0.36/2.20 = 9/55. Equal, so EF ∥ QR. | Q3 In triangle ABC, LM ∥ CB, so AM/AB = AL/AC (Theorem 6.1) ...(1). In triangle ADC, LN ∥ CD, so AN/AD = AL/AC ...(2). From (1) and (2), AM/AB = AN/AD. | Q4 In triangle BAC (with DE ∥ AC): BD/DA = BE/EC ...(1). In triangle BAE (with DF ∥ AE): BD/DA = BF/FE ...(2). From (1) and (2), BF/FE = BE/EC. | Q5 In triangle POQ, DE ∥ OQ, so PE/EQ = PD/DO ...(1). In triangle POR, DF ∥ OR, so PF/FR = PD/DO ...(2). From (1) and (2), PE/EQ = PF/FR. By the converse of Theorem 6.1 (Theorem 6.2), EF ∥ QR. | Q6 In triangle OPQ, AB ∥ PQ, so OA/AP = OB/BQ ...(1). In triangle OPR, AC ∥ PR, so OA/AP = OC/CR ...(2). From (1) and (2), OB/BQ = OC/CR. In triangle OQR, by the converse of Theorem 6.1, BC ∥ QR. | Q7 In triangle ABC let D be the mid-point of AB, and let the line through D parallel to BC meet AC at E. By Theorem 6.1, AD/DB = AE/EC. Since AD = DB, AD/DB = 1, so AE/EC = 1, which gives AE = EC. So E is the mid-point of AC, i.e. the line bisects the third side. | Q8 In triangle ABC let D and E be the mid-points of AB and AC. Then AD/DB = 1 and AE/EC = 1, so AD/DB = AE/EC. By Theorem 6.2 (converse of the Basic Proportionality Theorem), DE ∥ BC. | Q9 Through O draw OE ∥ AB, meeting AD at E. Since AB ∥ DC, OE ∥ DC also. In triangle ADC, OE ∥ DC, so AE/ED = AO/OC ...(1). In triangle ABD, OE ∥ AB, so DE/EA = DO/OB, i.e. AE/ED = BO/OD ...(2). From (1) and (2), AO/OC = BO/OD, which gives AO/BO = CO/DO. | Q10 Given AO/BO = CO/DO, so AO/CO = BO/DO ...(1). Through O draw OE ∥ AB, meeting AD at E. In triangle DAB, OE ∥ AB, so DE/EA = DO/OB ...(2). From (1) and (2), DE/EA = CO/AO, so AE/ED = AO/OC. In triangle ADC this means EO ∥ DC (converse of Theorem 6.1). Now OE ∥ AB and OE ∥ DC, so AB ∥ DC. Hence ABCD is a trapezium.\nEx 6.3: Q1 (i) Similar by AAA (AA) criterion: triangle ABC ~ triangle PQR. (ii) AB/QR = 2/4, BC/RP = 2.5/5, CA/PQ = 3/6, all equal 1/2. Similar by SSS: triangle ABC ~ triangle QRP. (iii) MP/DE = 1/2 and LP/DF = 1/2 but LM/EF = 2.7/5 which is not 1/2. Sides are not proportional, so not similar. (iv) NM/PQ = 2.5/5 = 1/2, ML/QR = 5/10 = 1/2 and angle M = angle Q = 70 degrees. Similar by SAS: triangle NML ~ triangle PQR. (v) The 80 degree angle in triangle ABC is between AB and AC, but the given sides AB and BC do not include it, so SAS cannot be used. Not enough information, so not similar. (vi) In triangle DEF, F = 180 - 70 - 80 = 30 degrees; in triangle PQR, P = 180 - 80 - 30 = 70 degrees. Similar by AA: triangle DEF ~ triangle PQR. | Q2 D, O, B are in a straight line, so angle DOC + angle BOC = 180 degrees, giving angle DOC = 180 - 125 = 55 degrees. In triangle ODC, angle DCO = 180 - 70 - 55 = 55 degrees. Since triangle ODC ~ triangle OBA, angle OAB = angle OCD = 55 degrees. | Q3 In triangles AOB and COD: angle AOB = angle COD (vertically opposite angles); angle OAB = angle OCD (alternate angles, AB ∥ DC, transversal AC). So triangle AOB ~ triangle COD by AA. Therefore OA/OC = OB/OD. | Q4 Since angle 1 = angle 2, in triangle PQR the sides opposite them are equal: PR = PQ. Given QR/QS = QT/PR = QT/PQ, so QS/QR = PQ/QT. In triangles PQS and TQR, angle PQS = angle TQR (common angle Q) and QS/QR = PQ/QT. By SAS, triangle PQS ~ triangle TQR. | Q5 In triangles RPQ and RTS: angle RPQ = angle RTS (given) and angle R is common. By AA similarity, triangle RPQ ~ triangle RTS. | Q6 Since triangle ABE is congruent to triangle ACD, AB = AC and AE = AD (CPCT). So AD/AB = AE/AC. In triangles ADE and ABC, angle A is common and AD/AB = AE/AC. By SAS, triangle ADE ~ triangle ABC. | Q7 (i) In triangles AEP and CDP: angle AEP = angle CDP = 90 degrees and angle APE = angle CPD (vertically opposite). By AA, triangle AEP ~ triangle CDP. (ii) In triangles ABD and CBE: angle ADB = angle CEB = 90 degrees and angle B is common. By AA, triangle ABD ~ triangle CBE. (iii) In triangles AEP and ADB: angle AEP = angle ADB = 90 degrees and angle PAE = angle DAB (common). By AA, triangle AEP ~ triangle ADB. (iv) In triangles PDC and BEC: angle PDC = angle BEC = 90 degrees and angle C is common. By AA, triangle PDC ~ triangle BEC. | Q8 In triangles ABE and CFB: angle A = angle C (opposite angles of a parallelogram). Since AE ∥ BC (AD ∥ BC), angle AEB = angle CBF (alternate angles, transversal BE). By AA, triangle ABE ~ triangle CFB. | Q9 (i) In triangles ABC and AMP: angle ABC = angle AMP = 90 degrees and angle A is common. By AA, triangle ABC ~ triangle AMP. (ii) Corresponding sides of similar triangles are proportional, so CA/PA = BC/MP. | Q10 Since triangle ABC ~ triangle FEG: angle A = angle F, angle B = angle E, angle ACB = angle FGE. CD and GH bisect these equal angles, so angle ACD = angle DCB = angle FGH = angle HGE. (ii) In triangles DCB and HGE: angle B = angle E and angle DCB = angle HGE. By AA, triangle DCB ~ triangle HGE. (iii) In triangles DCA and HGF: angle A = angle F and angle DCA = angle HGF. By AA, triangle DCA ~ triangle HGF. (i) From (iii), corresponding sides are proportional: CD/GH = CA/GF. | Q11 Since AB = AC, angle ABD = angle ACB (angles opposite equal sides). Also angle ECF = angle ACB (E lies on CB produced). So angle ABD = angle ECF. In triangles ABD and ECF: angle ABD = angle ECF and angle ADB = angle EFC = 90 degrees. By AA, triangle ABD ~ triangle ECF. | Q12 Given AB/PQ = BC/QR = AD/PM. D and M are mid-points, so BD = BC/2 and QM = QR/2. Therefore BC/QR = BD/QM, so AB/PQ = BD/QM = AD/PM. By SSS, triangle ABD ~ triangle PQM, so angle B = angle Q. Now in triangles ABC and PQR: AB/PQ = BC/QR and angle B = angle Q. By SAS, triangle ABC ~ triangle PQR. | Q13 In triangles ADC and BAC: angle ADC = angle BAC (given) and angle C is common. By AA, triangle ADC ~ triangle BAC. So CA/CB = CD/CA, which gives CA squared = CB x CD. | Q14 Given AB/PQ = AC/PR = AD/PM. Produce AD to E so that AD = DE, and join BE and CE. The diagonals of ABEC bisect each other, so ABEC is a parallelogram: BE = AC and CE = AB. Similarly produce PM to N so that PM = MN and join QN and RN; PQNR is a parallelogram with QN = PR and RN = PQ. Then AB/PQ = BE/QN = AE/PN (because AC/PR = BE/QN and AE/PN = 2AD/2PM = AD/PM). By SSS, triangle ABE ~ triangle PQN, so angle BAE = angle QPN ...(1). In the same way triangle AEC ~ triangle PNR, so angle CAE = angle RPN ...(2). Adding (1) and (2): angle BAC = angle QPR. Now AB/PQ = AC/PR and angle A = angle P, so by SAS, triangle ABC ~ triangle PQR. | Q15 At the same time the sun's rays make the same angle, so the triangles formed by the pole and its shadow and by the tower and its shadow are similar (AA). So height of tower / 28 = 6 / 4. Height = 28 x 6 / 4 = 42 m. | Q16 Since triangle ABC ~ triangle PQR: AB/PQ = BC/QR and angle B = angle Q. D and M are mid-points, so BD = BC/2 and QM = QR/2, hence BC/QR = BD/QM. So AB/PQ = BD/QM. In triangles ABD and PQM: angle B = angle Q and AB/PQ = BD/QM. By SAS, triangle ABD ~ triangle PQM. Therefore AB/PQ = AD/PM.",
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
            }
          ]
        }
      ]
    }
  ]
};
