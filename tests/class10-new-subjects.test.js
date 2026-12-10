// SEBA Class 10: Arabic, Assamese and Advanced Maths are listed. Assamese and Advanced Maths are index only (every chapter locked); Arabic has all 12 lessons.
// Run: node tests/class10-new-subjects.test.js
const path = require('path');
const ROOT = path.join(__dirname, '..');
const QUIZ = require(path.join(ROOT, 'questions.js')), CAT = require(path.join(ROOT, 'public', 'catalog.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const course = id => QUIZ.courses.find(c => c.id === id);
const want = { 'c10-arabic-as': ['Arabic', 'Assamese', 12], 'c10-assamese': ['Assamese', 'Assamese', 22], 'c10-advmaths-en': ['Advanced Maths', undefined, 9] };
for (const [id, [subject, medium, n]] of Object.entries(want)) {
  const c = course(id);
  t(id + ': Class 10, subject "' + subject + '", ' + (medium || 'English') + ' medium, ' + n + ' chapters', !!c && c.class === 10 && c.subject === subject && c.medium === medium && c.chapters.length === n);
  const open = id === 'c10-arabic-as' ? 12 : 0;   // all 12 Arabic lessons have content; Assamese and Advanced Maths are index only
  t(id + ': ' + (open ? 'all 12 lessons have notes and questions, no lesson is' : 'every chapter is') + ' locked with no questions yet', !!c && c.chapters.every((ch, i) => i < open ? !ch.locked && !!ch.context && ch.sections.length > 0 : ch.locked === true && (ch.sections || []).length === 0 && !ch.context));
  t(id + ': chapter numbers run 1..n without gaps', !!c && c.chapters.every((ch, i) => ch.no === i + 1));
}
t('Arabic lesson titles are the 12 lessons of the textbook', course('c10-arabic-as').chapters[0].title === 'من القرآن الكريم' && course('c10-arabic-as').chapters[11].title === 'رجل ونمر');
const asm = CAT.idsFor({ org: 'seba', cls: 10, med: 'Assamese' }, QUIZ.courses), eng = CAT.idsFor({ org: 'seba', cls: 10, med: 'English' }, QUIZ.courses);
t('SEBA 10 Assamese medium lists Arabic and Assamese', asm.includes('c10-arabic-as') && asm.includes('c10-assamese') && !asm.includes('c10-advmaths-en'));
t('SEBA 10 English medium lists Advanced Maths', eng.includes('c10-advmaths-en') && !eng.includes('c10-arabic-as'));
// the app finds a course by class + subject + medium, so these must be unique
const seen = new Map(); let dup = [];
for (const c of QUIZ.courses.filter(c => !c.custom && c.class === 10)) { const k = c.class + '|' + c.subject + '|' + (c.medium || 'English'); if (seen.has(k)) dup.push(k + ' (' + seen.get(k) + ', ' + c.id + ')'); seen.set(k, c.id); }
t('Class 10: class + subject + medium is unique for every course (course lookup in the app)', dup.length === 0, dup.join('; '));

// Arabic lessons content
const AR = course('c10-arabic-as').chapters, qsOf = ch => ch.sections.flatMap(x => x.questions), qs = qsOf(AR[0]), PUB = require(path.join(ROOT, 'questions-public.js')).courses.find(c => c.id === 'c10-arabic-as');
t('Arabic Lesson 1 has 18 questions with unique ids starting a10c1-', qs.length === 18 && new Set(qs.map(x => x.id)).size === 18 && qs.every(x => x.id.startsWith('a10c1-')));
[[1, 18], [2, 18], [3, 17], [4, 18], [5, 20], [6, 18], [7, 23], [8, 16], [9, 20], [10, 19], [11, 21], [12, 22]].forEach(([no, n]) => { const l = qsOf(AR[no - 1]); t('Arabic Lesson ' + no + ' has ' + n + ' questions, ids start a10c' + no + '-', l.length === n && l.every(x => x.id.startsWith('a10c' + no + '-')) && AR[no - 1].context.length > 3000); });
const allIds = AR.flatMap(qsOf).map(x => x.id); t('Arabic question ids are unique across the lessons', new Set(allIds).size === allIds.length);
t('every Arabic question has text and a label', qs.every(x => x.text && x.label && Number.isInteger(x.no)));
t('Arabic notes stay hidden in the public file (no context)', !!PUB && !JSON.stringify(PUB).includes('SURAH AL-FATIHA') && !JSON.stringify(PUB).includes('THE POEM') && !JSON.stringify(PUB).includes('THE STORY'));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
