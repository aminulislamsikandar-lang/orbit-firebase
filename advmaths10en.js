// Class 10 SEBA Advanced Mathematics (English medium). Chapter list only for now: every chapter is locked until its notes and questions are added.
// subject must be unique inside Class 10 English (the app finds a course by class + subject + medium), so it is 'Advanced Maths'; server.js treats it like Mathematics.
const C = ['Set', 'Complex Numbers', 'Arithmetic of Integers', 'Quadratic Equation', 'Application of Common Logarithm', 'Permutation and Combination', 'Trigonometry', 'Plane Geometry', 'Co-ordinate Geometry'];
module.exports = {
  id: 'c10-advmaths-en',
  subject: 'Advanced Maths',
  class: 10,
  chapters: C.map((title, i) => ({ no: i + 1, title, locked: true, sections: [] }))
};
