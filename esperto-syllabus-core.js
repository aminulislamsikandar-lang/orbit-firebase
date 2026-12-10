// Esperto syllabus: what Esperto knows about a class, built from the PUBLIC course data (questions-public.js: titles and exercise questions,
// never the hidden `context` notes / answer keys). build-questions.js writes the result to public/esperto-syllabus.js on every deploy,
// so a new chapter added to a course file reaches Esperto without touching Esperto.
// Shape: { '7': { 'Math': [ { medium: 'English'|'Assamese', chapters: [ { no, title, kind, author, questions: [text, ...] } ] } ], ... } }
const SUBJECT_MAP = {            // course subject -> the names in Esperto's Subject dropdown
  'Mathematics': 'Math', 'Advanced Maths': 'Math', 'Math': 'Math', 'Science': 'Science', 'Social Science': 'Social Science', 'Social Science (History)': 'Social Science',
  'Assamese': 'Assamese', 'English': 'English', 'First Flight': 'English', 'English Grammar': 'English', 'Hindi': 'Hindi',
  'Physics': 'Physics', 'Chemistry': 'Chemistry', 'Biology': 'Biology'
};
const clip = (t, n) => { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };

function buildSyllabus(courses, classes) {
  const want = (classes || ['7']).map(String), out = {};
  for (const c of courses) {
    const cls = String(c.class), subject = SUBJECT_MAP[c.subject];
    if (!want.includes(cls) || !subject) continue;
    if (c.sameAs && courses.some(x => x.id === c.sameAs)) continue;   // an identical copy for another medium: list the book once
    const chapters = (c.chapters || []).map(ch => ({
      no: ch.no, title: clip(ch.title, 120), kind: ch.kind || '', author: ch.author || '',
      questions: [].concat(...(ch.sections || []).map(s => (s.questions || []).map(q => clip(q.text, 150))))
    }));
    ((out[cls] = out[cls] || {})[subject] = out[cls][subject] || []).push({ medium: c.medium || 'English', course: c.id, chapters });
  }
  return out;
}
module.exports = { buildSyllabus, SUBJECT_MAP };
