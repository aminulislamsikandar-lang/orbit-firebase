// Fills the locked ADRE chapters (2, 3 and 4) from adre-more-data.json: study questions with a hidden answer key for the AI.
// The same questions go to public/adre-bank.js for the chapter Test.
const DATA = require('./adre-more-data.json');
const OPT = 'ABCD';
const SHORT = { 'adre-gk': 'ag', 'adre-maths': 'am', 'adre-reasoning': 'ar', 'adre-english': 'ae', 'adre-as-gk': 'asg', 'adre-as-maths': 'asm', 'adre-as-reasoning': 'asr', 'adre-as-english': 'ase', 'adre-bn-gk': 'bng', 'adre-bn-maths': 'bnm', 'adre-bn-reasoning': 'bnr', 'adre-bn-english': 'bne' };
module.exports = function fill(courses) {
  return courses.map(c => {
    const sid = SHORT[c.id], d = DATA[sid]; if (!d) return c;
    // Data entries with a `title` add a new chapter, placed before the PYQ chapters (11, 12).
    const added = Object.keys(d).filter(no => d[no].title && !c.chapters.some(ch => ch.no === +no))
      .map(no => ({ no: +no, title: d[no].title, locked: true }));
    return { ...c, chapters: [...c.chapters, ...added].sort((a, b) => a.no - b.no).map(ch => {
      const x = ch.locked ? d[String(ch.no)] : null; if (!x) return ch;
      const { locked, ...rest } = ch;
      const qs = x.qs.map((q, i) => ({ id: `${sid}${ch.no}-${i + 1}`, no: i + 1, label: `Q${i + 1}.`, text: q.t, options: q.o.map((o, j) => `${OPT[j]}) ${o}`) }));
      return { ...rest, context: x.context, sections: [{ title: ch.title, questions: qs }] };
    }) };
  });
};
