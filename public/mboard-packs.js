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

  P['m10c3-a7'] = {
    id: 'm10c3-a7',
    label: 'Ex 3.1 Q7',
    question: 'x – y + 1 = 0 আৰু 3x + 2y – 12 = 0 সমীকৰণ দুটাৰ লেখ অংকন কৰা। এই ৰেখা দুটাই x-অক্ষৰ লগত কৰা ত্ৰিভুজটোৰ শীৰ্ষবিন্দুকেইটাৰ স্থানাংক উলিওৱা। ত্ৰিভুজীয় ক্ষেত্ৰটো প্ৰচ্ছাদিত কৰা।',
    plane: { x: [-3, 6], y: [-2, 7] },
    answer: 'The lines meet at (2, 3). They cut the x-axis at (-1, 0) and (4, 0). The triangle has vertices A(-1, 0), B(4, 0) and C(2, 3).',
    answerBoard: 'A(−1, 0), B(4, 0), C(2, 3)',
    steps: [
      {
        title: 'প্ৰথম ৰেখা : x − y + 1 = 0',
        lines: ['y = x + 1', 'তিনিটা মান উলিয়াই বিন্দু বহুৱাওঁ'],
        table: { eq: [1, -1, 1], xs: [-1, 0, 2], ys: [0, 1, 3] },
        draw: [
          { t: 'pt', x: -1, y: 0 }, { t: 'pt', x: 0, y: 1 }, { t: 'pt', x: 2, y: 3 },
          { t: 'line', id: 'L1', eq: [1, -1, 1], c: '#2563eb', label: 'x − y + 1 = 0', at: [5.9, 4.5], anchor: 'end' }
        ],
        note: 'Rewrite the first equation as y = x + 1. Pick three easy values of x (-1, 0, 2), find y for each, plot the three points and join them with a straight line. Three points are enough, and the third one is a check: if all three lie on one line the work is right.'
      },
      {
        title: 'দ্বিতীয় ৰেখা : 3x + 2y − 12 = 0',
        lines: ['y = (12 − 3x) ÷ 2', 'এইবাৰো তিনিটা মান'],
        table: { eq: [3, 2, -12], xs: [0, 2, 4], ys: [6, 3, 0] },
        draw: [
          { t: 'pt', x: 0, y: 6 }, { t: 'pt', x: 2, y: 3 }, { t: 'pt', x: 4, y: 0 },
          { t: 'line', id: 'L2', eq: [3, 2, -12], c: '#ea580c', label: '3x + 2y − 12 = 0', at: [0.25, 6.55] }
        ],
        note: 'Same method for the second equation. Choose x = 0, 2, 4 because they give whole-number values of y (6, 3, 0). Plot and join. Point out that the point (2, 3) shows up again: it already lay on the first line.'
      },
      {
        title: 'ৰেখা দুডাল কটাকটি কৰা বিন্দু',
        lines: ['দুয়োডাল ৰেখাই (2, 3) বিন্দুত কটাকটি কৰিছে', 'পৰীক্ষা : 2 − 3 + 1 = 0', '3 × 2 + 2 × 3 − 12 = 0'],
        draw: [{ t: 'ring', x: 2, y: 3 }, { t: 'lab', x: 2, y: 3, v: 'C (2, 3)', dx: 8, dy: -9 }],
        note: 'Both lines pass through the same point (2, 3). That point is a solution of both equations; check by putting x = 2 and y = 3 in each equation, both give zero. Call this point C.'
      },
      {
        title: 'x-অক্ষক কটা বিন্দু',
        lines: ['x − y + 1 = 0 ত y = 0 দিলে x = −1', 'গতিকে A(−1, 0)', '3x + 2y − 12 = 0 ত y = 0 দিলে x = 4', 'গতিকে B(4, 0)'],
        draw: [
          { t: 'ring', x: -1, y: 0 }, { t: 'lab', x: -1, y: 0, v: 'A (−1, 0)', dx: -4, dy: 30 },
          { t: 'ring', x: 4, y: 0 }, { t: 'lab', x: 4, y: 0, v: 'B (4, 0)', dx: 4, dy: 30 }
        ],
        note: 'On the x-axis y is 0. Put y = 0 in the first equation: x = -1, so A(-1, 0). Put y = 0 in the second: 3x = 12, x = 4, so B(4, 0). Both points were already on our lines (the first one in each table).'
      },
      {
        title: 'ত্ৰিভুজ ABC',
        lines: ['শীৰ্ষবিন্দু : A(−1, 0), B(4, 0), C(2, 3)', 'ত্ৰিভুজৰ ভিতৰৰ অংশ প্ৰচ্ছাদিত কৰিলোঁ'],
        draw: [{ t: 'poly', pts: [[-1, 0], [4, 0], [2, 3]], c: '#16a34a' }],
        note: 'The two lines and the x-axis enclose triangle ABC. Its vertices are A(-1, 0), B(4, 0), C(2, 3). Shade the inside, as the question asks. Finish by saying the final answer once, slowly, and ask the student if they want to try a similar one.'
      }
    ]
  };

  g.MBOARD_PACKS = P;
})(typeof window !== 'undefined' ? window : globalThis);
