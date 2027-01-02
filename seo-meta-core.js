// Titles and meta descriptions for the generated SEO pages (used by build-seo.js). Pure functions, no I/O.
// Goals: titles of about 60 characters or less, a real Assamese-script part on Assamese-medium pages, every title and description unique.
const hasAs = s => /[\u0980-\u09FF]/.test(String(s || ''));
const MAX_TITLE = 60, MAX_DESC = 158;

const SUBJECT_SHORT = { 'Mathematics': 'Maths' };
const SUBJECT_AS = { 'Mathematics': 'গণিত', 'Advanced Maths': 'উচ্চতৰ গণিত', 'Science': 'বিজ্ঞান', 'Social Science': 'সমাজ বিজ্ঞান', 'English': 'ইংৰাজী', 'Assamese': 'অসমীয়া', 'Hindi': 'হিন্দী', 'Arabic': 'আৰবী', 'English Grammar': 'ইংৰাজী ব্যাকৰণ', 'First Flight': 'ইংৰাজী', 'Political Science': 'ৰাষ্ট্ৰবিজ্ঞান', 'History': 'বুৰঞ্জী', 'Geography': 'ভূগোল', 'Indian Geography': 'ভাৰতৰ ভূগোল', 'Logic and Philosophy': 'তৰ্কবিজ্ঞান', 'Sociology': 'সমাজবিজ্ঞান', 'Understanding Society': 'সমাজক বুজা' };
const CLASS_AS = { 2: 'দ্বিতীয়', 3: 'তৃতীয়', 6: 'ষষ্ঠ', 7: 'সপ্তম', 8: 'অষ্টম', 9: 'নৱম', 10: 'দশম', 11: 'একাদশ' };

const ROMAN = { 6: 'VI', 7: 'VII', 8: 'VIII', 9: 'IX', 10: 'X', 11: 'XI', 12: 'XII' };
const subShort = c => SUBJECT_SHORT[c.subject] || c.subject;
const isAdre = c => c.class === 19;
const classLabel = c => isAdre(c) ? (c.exam === 'SSC CHSL' ? c.exam : 'ADRE') : 'Class ' + c.class;
// SEBA is named only for Classes 9 and 10 (the SEBA / HSLC years); other classes stay plain "Class N".
const isAjb = c => /-ajb$/.test(c.id || '');
const boardLabel = c => (c.class === 9 || c.class === 10) ? 'SEBA ' + classLabel(c) : (isAjb(c) ? 'AJB ' : '') + classLabel(c);
const plainLabel = c => (isAjb(c) ? 'AJB ' : '') + classLabel(c);   // without the SEBA word, for the shorter title variants
const isAsMedium = c => c.medium === 'Assamese';

// "বাস্তৱ সংখ্যা (Real Numbers)" -> { as: 'বাস্তৱ সংখ্যা', en: 'Real Numbers' }; plain English title -> { en }
function chapterNames(ch) {
  const t = String(ch.title || '').trim();
  const m = /^(.*?)\s*\(([^)]*[A-Za-z][^)]*)\)\s*$/.exec(t);
  if (m && hasAs(m[1])) return { as: m[1].trim(), en: m[2].trim() };
  return hasAs(t) ? { as: t, en: null } : { as: null, en: t };
}
const pick = cands => cands.find(s => s.length <= MAX_TITLE) || cands[cands.length - 1];
const clip = (s, n) => s.length <= n ? s : s.slice(0, n - 1).replace(/[\s,;:|–-]+\S*$/, '') + '…';

// Exercise numbers of a chapter ("Exercise 10.1" sections). Students search by exercise: "class 9 maths 10.1 assamese medium".
const exNo = sec => (/Exercise\s+(\d+\.\d+)/i.exec((sec && sec.title) || '') || [])[1] || null;
const exList = ch => (ch.sections || []).map(exNo).filter(Boolean);

// Title and description of one chapter page. `answered` = how many questions have a ready-made solution printed on the page.
function chapterMeta(c, ch, total, answered) {
  const nm = chapterNames(ch), n = ch.no;
  const sub = subShort(c), withSol = answered > 0;
  const tail = withSol ? 'Question Answer' : 'Questions', asTail = withSol ? 'প্ৰশ্নোত্তৰ' : 'প্ৰশ্ন';
  const P = boardLabel(c) + ' ' + sub, P0 = plainLabel(c) + ' ' + sub;
  const mk = isAsMedium(c) && !nm.as && !isAdre(c) ? ' (Assamese Medium)' : '';   // ADRE subject names already say the language
  const P2 = (isAdre(c) ? c.subject : P) + mk, P3 = (isAdre(c) ? c.subject : P0) + mk;
  const cands = [];
  const ex = exList(ch), med = isAsMedium(c) && !isAdre(c) && c.subject !== 'Assamese' ? ' Assamese Medium' : '';
  if (ex.length && withSol) {
    const r = ex.length > 1 ? ex[0] + '–' + ex[ex.length - 1] : ex[0], h = P0 + ' Ch ' + n, as = nm.as ? ' | ' + nm.as : '';
    // a chapter with an Assamese name keeps it in every variant; "Assamese Medium" is dropped first when the title is too long
    if (nm.as) cands.push(h + ' Exercise ' + r + med + as, h + ' Ex ' + r + med + as, h + ' Ex ' + r + as, P0 + ' Ex ' + r + as, P0 + ' Ch ' + n + ' | ' + nm.as);
    else cands.push(h + ' Exercise ' + r + med + ' Solutions', h + ' Ex ' + r + med + ' Solutions', h + ' Ex ' + r + med, P0 + ' Ex ' + r + med);
    const list = ex.length > 6 ? r : ex.join(', ');
    const head = P0 + med.replace(' Medium', ' medium') + ' Chapter ' + n + ' Exercise ' + list + ': step-by-step solutions to ' + (answered >= total ? 'all ' + total : answered + ' of ' + total) + ' textbook questions.';
    const what = nm.as || nm.en, long = head + (what ? ' ' + what + (nm.as ? '।' : '') : '');
    return { title: pick(cands), desc: clip(long.length <= MAX_DESC ? long : head, MAX_DESC), asName: nm.as, enName: nm.en };
  }
  // "assamese medium" is part of what students type, so it goes in the title whenever it fits.
  if (med && nm.as) {
    const h = P0 + ' Ch ' + n + med, both = [h + ' | ' + nm.as + ' ' + asTail, h + ' | ' + nm.as].find(s => s.length <= MAX_TITLE);
    if (both) cands.push(both);
  }
  if (nm.as) {
    // Assamese chapter name first (students search in Assamese); shorter English parts are dropped only when the title would be too long
    cands.push(P + ' Ch ' + n + ' ' + tail + ' | ' + nm.as + ' ' + asTail, P + ' Ch ' + n + ' ' + tail + ' | ' + nm.as,
      P0 + ' Ch ' + n + ' ' + tail + ' | ' + nm.as + ' ' + asTail, P0 + ' Ch ' + n + ' ' + tail + ' | ' + nm.as,
      P0 + ' Ch ' + n + ' | ' + nm.as + ' ' + asTail, P0 + ' Ch ' + n + ' | ' + nm.as, P + ' Ch ' + n + ' ' + tail + ' | ' + asTail);
  }
  if (nm.en) cands.push(P2 + ' Ch ' + n + ': ' + nm.en + ' – ' + tail, P3 + ' Ch ' + n + ': ' + nm.en + ' – ' + tail);
  cands.push(P2 + ' Ch ' + n + ' ' + tail, P3 + ' Ch ' + n + ' ' + tail);
  const title = pick(cands);

  const what = nm.en || nm.as, medium = isAsMedium(c) ? ' Assamese medium.' : '';
  const full = answered >= total ? 'all ' + total : answered + ' of ' + total, chp = ' Chapter ' + n + ' (' + what + '): ';
  const d = [];
  if (withSol) {
    // most specific first; the first one that fits in one search-result snippet is used
    const sa = nm.as ? ' ' + nm.as + ' ' + asTail + '।' : '';
    d.push(P2 + chp + 'step-by-step solutions to ' + full + ' textbook questions.' + medium + sa, P2 + chp + 'solutions to ' + full + ' textbook questions.' + medium + sa,
      P3 + ' Ch ' + n + ' (' + what + '): solutions to ' + full + ' textbook questions.' + medium + sa, P2 + chp + 'step-by-step solutions to ' + full + ' textbook questions.' + medium);
  } else {
    const q = P2 + ' Chapter ' + n + ' "' + what + '": ' + total + ' textbook questions listed chapter-wise, with a free AI study helper.' + medium;
    if (nm.as && nm.en) d.push(q + ' ' + nm.as + ' ' + asTail + '।');
    d.push(q);
  }
  return { title, desc: clip(d.find(s => s.length <= MAX_DESC) || d[d.length - 1], MAX_DESC), asName: nm.as, enName: nm.en };
}

// Subject (course) hub page: bilingual title for Assamese-medium subjects.
function courseMeta(c, nChapters, answered, total) {
  const P = isAdre(c) ? c.subject : boardLabel(c) + ' ' + subShort(c), asSub = SUBJECT_AS[c.subject], asCls = CLASS_AS[c.class];
  const tail = answered > 0 ? 'Question Answer' : 'Chapter-wise Questions';
  const cands = [];
  if (isAsMedium(c) && asSub && asCls) cands.push(P + ' ' + tail + ' | ' + asCls + ' শ্ৰেণীৰ ' + asSub + (answered > 0 ? ' প্ৰশ্নোত্তৰ' : ' প্ৰশ্ন'));
  const mk = isAsMedium(c) && !isAdre(c) ? ' (Assamese Medium)' : '', P0 = isAdre(c) ? c.subject : plainLabel(c) + ' ' + subShort(c);
  cands.push(P + mk + ' ' + tail, P0 + mk + ' ' + tail, P0 + mk + ' Questions', P + ' ' + tail);
  // Search Console: students type "class 9 maths assamese medium", so Assamese-medium school subjects keep those words together.
  if (isAsMedium(c) && !isAdre(c)) return asCourseMeta(c, nChapters, answered, total);
  const title = pick(cands);
  let desc = P + (c.class === 9 || c.class === 10 ? ' (ASSEB)' : c.class === 6 || c.class === 7 ? ' (SCERT)' : '') + (isAsMedium(c) && !isAdre(c) ? ' (Assamese medium)' : '') + ': ' + nChapters + ' chapters with ' + total + ' textbook questions' +
    (answered > 0 ? ', and ready-made solutions for ' + answered + ' of them' : '') + '. Free on Jonaki AI.';
  return { title, desc: clip(desc, MAX_DESC) };
}

// Subject hub page of an Assamese-medium school class.
function asCourseMeta(c, nChapters, answered, total) {
  const asSub = SUBJECT_AS[c.subject], asCls = CLASS_AS[c.class], word = answered > 0 ? ' Question Answer' : ' Questions';
  const name = plainLabel(c) + ' ' + (c.subject === 'First Flight' ? 'English First Flight' : subShort(c));
  const mk = c.subject === 'Assamese' ? '' : ' Assamese Medium';   // the subject name already says it
  const as = asCls && asSub ? ' | ' + asCls + ' শ্ৰেণী' + (c.subject === 'Assamese' ? 'ৰ ' : ' ') + asSub : '';
  const title = pick([name + mk + word + as, name + mk + word, name + mk]);
  const board = c.class === 9 || c.class === 10 ? ' (SEBA/ASSEB)' : (c.class === 6 || c.class === 7 ? ' (SCERT)' : '');
  const head = name + (mk ? ' Assamese medium' : '') + board + ': ' + nChapters + (nChapters === 1 ? ' chapter, ' : ' chapters, ') + total + ' textbook questions' +
    (answered >= total && total > 0 ? ', all with step-by-step solutions' : answered > 0 ? ', ' + answered + ' with solutions' : ', listed chapter-wise') + '.';
  const local = asCls && asSub ? ' ' + asCls + ' শ্ৰেণীৰ ' + asSub + 'ৰ প্ৰশ্ন।' : '';
  const desc = [head + local + ' Free on Jonaki AI.', head + local, head + ' Free on Jonaki AI.'].find(d => d.length <= MAX_DESC) || head;
  // Students also type "class x science" or "class vii english assamese medium", so the description names both spellings when it still fits.
  const roman = ROMAN[c.class], both = roman && desc.replace('Class ' + c.class, 'Class ' + c.class + ' (Class ' + roman + ')');
  if (c.class === 10 && c.subject === 'Science') return { title, desc: clip(head.replace('Class 10', 'Class 10 (Class X)') + ' Free on Jonaki AI.', MAX_DESC) };
  return { title, desc: clip(both && both.length <= MAX_DESC ? both : desc, MAX_DESC) };
}

// Class hub page (/class-N/).
function classMeta(cls, subjects, questions) {
  const c = { class: cls }, name = cls === 19 ? 'ADRE and SSC CHSL' : 'Class ' + cls, pre = (cls === 9 || cls === 10) ? 'SEBA ' + name : name;
  const asCls = CLASS_AS[cls];
  const title = pick([pre + ' Question Answer, Notes and AI Tutor' + (asCls ? ' | ' + asCls + ' শ্ৰেণী' : ''), pre + ' Questions, Notes and AI Tutor', pre + ' Study Material']);
  const tag = cls === 9 || cls === 10 ? ' (ASSEB)' : cls === 6 || cls === 7 ? ' (SCERT Assam)' : cls === 8 ? ' (SCERT, AJB)' : '';
  const desc = clip(pre + tag + ': ' + subjects + ' subjects with chapter-wise textbook questions (' + questions + ' in total) and a free AI study helper, for students in Assam.', MAX_DESC);
  return { title, desc, c };
}

module.exports = { exNo, chapterMeta, courseMeta, classMeta, chapterNames, boardLabel, classLabel, subShort, hasAs, MAX_TITLE, MAX_DESC };
