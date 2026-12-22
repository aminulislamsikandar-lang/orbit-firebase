// SSC CGL (Combined Graduate Level) Tier-I practice courses: Quantitative Aptitude, General Intelligence and Reasoning, and General Awareness. Original practice
// questions written to the official SSC syllabus. They sit in the "Custom" group, under Ready-made courses (English).
// Sources: ssc-cgl-data.json (maths), ssc-cgl-reasoning-data.json and ssc-cgl-gk-data.json. The same questions go to public/ssc-bank.js for the chapter Test
// (keep them in step; tests/ssc-cgl.test.js checks it). `context` is hidden from students and only sent to the AI (answer key and working).
const OPT = 'ABCD';
const make = (id, subject, paper, base, badge, short, data) => ({
  id, group: 'Custom', exam: 'SSC CGL', medium: 'English', base, subject, badge,
  chapters: data.map(ch => ({
    no: ch.no, title: ch.title, kind: 'Unit ' + ch.no + ' · SSC CGL Tier I',
    context: `Answer key and working (SSC CGL practice, ${paper}: ${ch.title}):\n` + ch.items.map((x, i) => `Q${i + 1} = ${OPT[x.a]}. ${x.e}`).join('\n'),
    sections: [{ title: ch.title, questions: ch.items.map((x, i) => ({ id: `${short}${ch.no}-${i + 1}`, no: i + 1, label: `Q${i + 1}.`, text: x.q, options: x.o.map((o, j) => `${OPT[j]}) ${o}`) })) }]
  }))
});
module.exports = [
  make('ssc-cgl-maths', 'SSC CGL Quantitative Aptitude', 'Quantitative Aptitude', 'maths', 'M', 'sm', require('./ssc-cgl-data.json')),
  make('ssc-cgl-reasoning', 'SSC CGL Reasoning', 'General Intelligence and Reasoning', 'reasoning', 'R', 'sr', require('./ssc-cgl-reasoning-data.json')),
  make('ssc-cgl-gk', 'SSC CGL General Awareness', 'General Awareness (static GK)', 'gk', 'G', 'sg', require('./ssc-cgl-gk-data.json'))
];
