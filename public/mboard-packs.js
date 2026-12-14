// Maths board packs: for one textbook question, a ready-made and CHECKED solution that Esperto explains aloud while the board draws it.
// Esperto does not work the sum out itself, it follows the pack (so live-voice arithmetic slips cannot reach the student).
// Keyed by the question id used in the app. Language of the board = the course (this one: Class 10 Maths, SEBA, Assamese medium).
// step.table  : { eq:[a,b,c], xs:[..], ys:[..] }  a row of x and y values of the line ax + by + c = 0 (tests/mboard.test.js checks every pair)
// step.draw   : what appears on the diagram in this step, in order:
//   { t:'pt', x, y }                       a point
//   { t:'line', id, eq:[a,b,c], c, label, at:[x,y], anchor? }   the whole line ax + by + c = 0 across the plane, drawn from one end to the other (at = where its label sits, anchor = 'start' or 'end')
//   { t:'lab', x, y, v, dx?, dy? }         a label next to a point
//   { t:'ring', x, y }                     a pulsing ring around a point
//   { t:'poly', pts:[[x,y],...], c }       a shaded region
// step.note   : teaching note for Esperto only (English, never shown to the student)
(function (g) {
  'use strict';
  const P = {};

  // No packs for now (the Class 10 Maths Ex 3.1 Q7 pack was removed on 2026-12-14). A question without a pack is explained by Esperto as usual.
  // To add one: P['<question id>'] = { id, label, medium, question, plane, answer, answerBoard, steps: [...] }. A tested sample is in tests/fixtures/mboard-test-pack.js.

  g.MBOARD_PACKS = P;
})(typeof window !== 'undefined' ? window : globalThis);
