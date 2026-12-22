// SSC CGL (Combined Graduate Level) Tier-I practice: Quantitative Aptitude. Original practice questions written to the official SSC syllabus
// (Arithmetic, Algebra, Geometry, Mensuration, Trigonometry, Data Interpretation). They sit in the "Custom" group, under Ready-made courses.
// ONE source: ssc-cgl-data.json. The same questions go to public/ssc-bank.js for the chapter Test (keep them in step; tests/ssc-cgl.test.js checks it).
// `context` is hidden from students and only sent to the AI (answer key and working).
const DATA = require('./ssc-cgl-data.json');
const OPT = 'ABCD';
const chapters = DATA.map(ch => ({
  no: ch.no, title: ch.title, kind: 'Unit ' + ch.no + ' · SSC CGL Tier I',
  context: `Answer key and working (SSC CGL practice, Quantitative Aptitude: ${ch.title}):\n` + ch.items.map((x, i) => `Q${i + 1} = ${OPT[x.a]}. ${x.e}`).join('\n'),
  sections: [{ title: ch.title, questions: ch.items.map((x, i) => ({ id: `sm${ch.no}-${i + 1}`, no: i + 1, label: `Q${i + 1}.`, text: x.q, options: x.o.map((o, j) => `${OPT[j]}) ${o}`) })) }]
}));
module.exports = [{
  id: 'ssc-cgl-maths', group: 'Custom', exam: 'SSC CGL', medium: 'English', base: 'maths',
  subject: 'SSC CGL Quantitative Aptitude', badge: 'M', chapters
}];
