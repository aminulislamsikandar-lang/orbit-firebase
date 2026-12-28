// SEBA Class 10: Arabic, Assamese and Advanced Maths are listed. Advanced Maths has the exercise questions of chapters 1-7 (no notes), 8-9 locked (every chapter locked); Arabic has all 12 lessons; Assamese has chapters 1-16 (the whole textbook; chapter 17 and the extra sections stay locked) (the rest are locked).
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
  const open = id === 'c10-arabic-as' ? 12 : id === 'c10-assamese' ? 16 : 7;   // all 12 Arabic lessons have content; Assamese has chapters 1-16 (the whole textbook; chapter 17 and the extra sections stay locked); Advanced Maths has the exercise questions of chapters 1-7 (no notes), 8-9 locked
  t(id + ': ' + (open ? 'the first ' + open + ' chapter(s) have notes and questions and are open, the rest are' : 'every chapter is') + ' locked with no questions yet', !!c && c.chapters.every((ch, i) => i < open || (id === 'c10-assamese' && i >= 19) ? !ch.locked && (id === 'c10-advmaths-en' || !!ch.context) && ch.sections.length > 0 : ch.locked === true && (ch.sections || []).length === 0 && !ch.context));
  t(id + ': chapter numbers run 1..n without gaps', !!c && c.chapters.every((ch, i) => ch.no === i + 1));
}
t('Arabic lesson titles are the 12 lessons of the textbook', course('c10-arabic-as').chapters[0].title === 'من القرآن الكريم' && course('c10-arabic-as').chapters[11].title === 'رجل ونمر');
const asm = CAT.idsFor({ org: 'seba', cls: 10, med: 'Assamese' }, QUIZ.courses), eng = CAT.idsFor({ org: 'seba', cls: 10, med: 'English' }, QUIZ.courses);
t('SEBA 10 Assamese medium lists Arabic and Assamese', asm.includes('c10-arabic-as') && asm.includes('c10-assamese') && !asm.includes('c10-advmaths-en'));
t('SEBA 10 English medium lists Advanced Maths', eng.includes('c10-advmaths-en'));
t('SEBA 10 English medium also lists Arabic and Assamese (same textbook in both mediums)', eng.includes('c10-arabic-as') && eng.includes('c10-assamese'));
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

// Assamese chapter 1 (borgeet)
const AS = course('c10-assamese').chapters[0], asQs = qsOf(AS), PUBAS = require(path.join(ROOT, 'questions-public.js')).courses.find(c => c.id === 'c10-assamese');
t('Assamese chapter 1 has 22 questions with unique ids starting as10c1-', asQs.length === 22 && new Set(asQs.map(x => x.id)).size === 22 && asQs.every(x => x.id.startsWith('as10c1-')));
t('every Assamese chapter 1 question has text and a number', asQs.every(x => x.text && Number.isInteger(x.no)));
t('Assamese chapter 1 notes are hidden in the public file (no context, no notes text)', !!PUBAS && !JSON.stringify(PUBAS).includes('THE SONG IN OUR WORDS') && PUBAS.chapters[0].sections.length === 3 && PUBAS.chapters[16].locked === true);
[[2, 13], [3, 20], [4, 26], [5, 21], [6, 30], [7, 28], [8, 24], [9, 18], [10, 19], [11, 19], [12, 46], [13, 25], [14, 16], [15, 16], [16, 17]].forEach(([no, n]) => { const l = qsOf(course('c10-assamese').chapters[no - 1]); t('Assamese chapter ' + no + ' has ' + n + ' questions, unique ids starting as10c' + no + '-, and hidden notes', l.length === n && new Set(l.map(x => x.id)).size === n && l.every(x => x.id.startsWith('as10c' + no + '-') && x.text && Number.isInteger(x.no)) && course('c10-assamese').chapters[no - 1].context.length > 3000 && !JSON.stringify(PUBAS.chapters[no - 1]).includes('Notes for the AI')); });
t('Assamese chapters 17-19 are still locked with no questions', course('c10-assamese').chapters.slice(16, 19).every(ch => ch.locked === true && (ch.sections || []).length === 0));
t('Assamese chapter 22 is open with 11 questions and hidden notes', !course('c10-assamese').chapters[21].locked && qsOf(course('c10-assamese').chapters[21]).length === 11 && !JSON.stringify(PUBAS.chapters[21]).includes('HOW TO ANSWER'));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
