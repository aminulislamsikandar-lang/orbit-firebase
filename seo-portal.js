// The public study portal: /boards/ (Board -> Medium -> Class), /govt-exams/ and /search/. Called by build-seo.js.
// Rule: an empty section is only a "Coming soon" label on a page that has real content. No separate empty pages are made (thin pages hurt SEO and AdSense).
const CATALOG = require('./public/catalog.js');

const MEDIUMS = [['assamese-medium', 'Assamese', 'অসমীয়া মাধ্যম'], ['english-medium', 'English', 'English medium']];
const AJB_IDS = new Set(Object.values(CATALOG.content.ajb).flat().map(r => r[0]));
const isAjbCourse = c => AJB_IDS.has(c.id) || /-ajb$/.test(c.id);
const BOARDS = [
  { id: 'seba', name: 'SEBA', long: 'Assam state board, HSLC', classes: [9, 10], has: c => (c.class === 9 || c.class === 10) && !isAjbCourse(c) },
  { id: 'ncert', name: 'NCERT', long: 'Class 11 and 12 (HS)', classes: [11, 12], has: c => c.class === 11 || c.class === 12 },
  { id: 'ajb', name: 'AJB', long: 'Assam Jatiya Bidyalay', classes: [1, 2, 3, 4, 5, 6, 7, 8], has: isAjbCourse },
  { id: 'scert', name: 'SCERT', long: 'Assam Class 6 to 8', classes: [6, 7, 8], has: c => c.class >= 6 && c.class <= 8 && !/-ajb$/.test(c.id) }
];
const JUNIOR = ['English', 'English Grammar', 'Assamese', 'Hindi', 'Arabic', 'Mathematics', 'Science', 'Social Science'];
const SENIOR9 = ['English', 'English Grammar', 'Assamese', 'Hindi', 'Arabic', 'Mathematics', 'Advanced Maths', 'Science', 'Social Science'];
const STREAMS = [
  ['science', 'Science', ['Physics', 'Chemistry', 'Biology', 'Mathematics', 'English']],
  ['arts', 'Arts', ['Political Science', 'History', 'Geography', 'Indian Geography', 'Economics', 'Education', 'Logic and Philosophy', 'Sociology', 'Understanding Society', 'English']],
  ['commerce', 'Commerce', ['Accountancy', 'Business Studies', 'Economics', 'English']]
];
const AS_SUBJECT = { 'Mathematics': 'গণিত', 'Advanced Maths': 'উচ্চতৰ গণিত', 'Science': 'বিজ্ঞান', 'Social Science': 'সমাজ বিজ্ঞান', 'English': 'ইংৰাজী', 'Assamese': 'অসমীয়া', 'Hindi': 'হিন্দী', 'Arabic': 'আৰবী', 'English Grammar': 'ইংৰাজী ব্যাকৰণ', 'Political Science': 'ৰাষ্ট্ৰবিজ্ঞান', 'History': 'বুৰঞ্জী', 'Geography': 'ভূগোল', 'Indian Geography': 'ভাৰতৰ ভূগোল', 'Logic and Philosophy': 'তৰ্কবিজ্ঞান', 'Sociology': 'সমাজবিজ্ঞান', 'Understanding Society': 'সমাজক বুজা', 'Physics': 'পদাৰ্থ বিজ্ঞান', 'Chemistry': 'ৰসায়ন বিজ্ঞান', 'Biology': 'জীৱ বিজ্ঞান' };
const subjectKey = s => s === 'First Flight' ? 'English' : s === 'General Science' ? 'Science' : s;

const soon = label => '<span class="ps">' + label + '<em>Coming soon</em></span>';
const tile = (href, title, sub) => '<a class="pt" href="' + href + '"><strong>' + title + '</strong>' + (sub ? '<span>' + sub + '</span>' : '') + '</a>';
const grid = items => '<div class="pg">' + items.join('') + '</div>';
const sec = (id, title, html) => '<section class="pc" id="' + id + '"><h2>' + title + '</h2>' + html + '</section>';
const jump = list => '<p class="pj">' + list.map(x => '<a href="#' + x[0] + '">' + x[1] + '</a>').join('') + '</p>';

// runs in the browser on /search/ (its source is copied into the page)
function searchPage() {
  var q = new URLSearchParams(location.search).get('q') || '', i = document.getElementById('sq'), o = document.getElementById('sr'), d = [];
  var SAME = { maths: 'math', mathematic: 'math', sst: 'social science', gk: 'gk', phy: 'physics', chem: 'chemistry', bio: 'biology', eng: 'english', pol: 'political', polsci: 'political science', geo: 'geography', eco: 'economics', hslc: 'class 10', '6th': '6', '7th': '7', '8th': '8', '9th': '9', '10th': '10', '11th': '11', '12th': '12', x: '10', ix: '9', xi: '11', xii: '12', si: 'si', গণিত: 'math', বিজ্ঞান: 'science', অসমীয়া: 'assamese', ইংৰাজী: 'english', শ্ৰেণী: 'class', অধ্যায়: 'chapter' };
  var SKIP = { notes: 1, note: 1, solution: 1, solutions: 1, question: 1, questions: 1, answer: 1, answers: 1, the: 1, of: 1, in: 1 };
  i.value = q;
  function n(s) { return s.toLowerCase().replace(/[^a-z0-9\u0980-\u09ff]+/g, ' ').trim(); }
  function words(s) { return n(s).split(' ').map(function (w) { return Object.prototype.hasOwnProperty.call(SAME, w) ? SAME[w] : w; }).join(' ').split(' ').filter(function (w) { return w && !SKIP[w]; }); }
  function run() {
    var w = words(i.value); o.textContent = '';
    if (!w.length) { o.textContent = 'Type a class, subject, chapter or exam, or tap an example above.'; return; }
    // "class 10" means that class, not "chapter 10" of another one
    var cm = (' ' + w.join(' ') + ' ').match(/ class (\d+) /);
    var r = d.filter(function (x) { var t = ' ' + n(x[0]) + ' '; if (cm && t.indexOf(' class ' + cm[1] + ' ') < 0) return false; return w.every(function (k) { return /^\d+$/.test(k) ? t.indexOf(' ' + k + ' ') >= 0 : t.indexOf(' ' + k) >= 0; }); });
    var rank = { Subject: 0, 'Govt exam': 0, Class: 1, Board: 1, 'Book and notes': 2, Chapter: 3 };
    r.sort(function (a, b) { return rank[a[2]] - rank[b[2]] || a[0].length - b[0].length; });
    if (!r.length) { o.textContent = 'Nothing found. Try the subject name with the class number, for example Class 10 Science.'; return; }
    r.slice(0, 60).forEach(function (x) { var a = document.createElement('a'); a.className = 'pt'; a.href = x[1]; var s = document.createElement('strong'); s.textContent = x[0]; var g = document.createElement('span'); g.textContent = x[2]; a.append(s, g); o.append(a); });
  }
  i.addEventListener('input', run);
  fetch('/search-index.json').then(function (r) { return r.json(); }).then(function (j) { d = j; run(); }).catch(function () { o.textContent = 'Search could not load. Please refresh.'; });
}

function build(ctx) {
  const { classes, out, page, add, crumbs, esc, lastmod } = ctx;
  const all = Object.values(classes).flat();   // { c, cBase, nCh, nQ, nSol, date }
  const inMed = (x, med) => CATALOG.inMedium(x.c, med);
  const boardRows = b => all.filter(x => b.has(x.c));
  const search = [];   // [title, url, group]
  for (const d of ['boards', 'govt-exams', 'search']) ctx.clean(d);   // 100% generated: drop pages of boards or classes that no longer exist
  const emit = (url, title, desc, trail, body, opts) => {
    const o = opts || {};
    const nav = '<nav class="bc"><a href="/">Home</a>' + trail.slice(0, -1).map(t => ' › <a href="' + t[1] + '">' + esc(t[0]) + '</a>').join('') + ' › ' + esc(trail[trail.length - 1][0]) + '</nav>';
    out(url, page({ title, desc, url, robots: o.noindex ? 'noindex, follow' : 'index, follow', ld: crumbs([['Jonaki', '/']].concat(trail)), body: nav + body }));
    if (!o.noindex) add(url, o.pr || '0.8', o.lm || null);
  };
  const classUrl = (b, m, n) => '/boards/' + b.id + '/' + m[0] + '/class-' + n + '/';

  // one subject card: a link when the course exists, "Coming soon" when it does not
  const subjectCards = (rows, names, medium) => {
    const used = new Set(), cards = [];
    for (const name of names) {
      const found = rows.filter(x => subjectKey(x.c.subject) === name);
      if (!found.length) { cards.push(soon(esc(name))); continue; }
      for (const x of found) {
        used.add(x);
        const label = x.c.subject === 'First Flight' ? 'English: First Flight' : name;
        const as = medium === 'Assamese' && AS_SUBJECT[name] ? '<i lang="as">' + AS_SUBJECT[name] + '</i>' : '';
        cards.push(tile(x.cBase, esc(label) + as, x.nCh + (x.nCh === 1 ? ' chapter' : ' chapters') + ' · ' + (x.nSol ? x.nSol + ' solutions' : x.nQ + ' questions')));
      }
    }
    return { html: cards, used };
  };
  const soonList = names => grid(names.map(n => soon(esc(n))));

  function classPage(b, m, n, rows) {
    const [mslug, med, medAs] = m, url = classUrl(b, m, n), senior = n >= 11;
    const name = b.name + ' Class ' + n + ' ' + med + ' Medium';
    let qa = '', names;
    if (senior) {
      names = [...new Set(STREAMS.flatMap(s => s[2]))];
      qa = STREAMS.map(s => '<h3 id="' + s[0] + '">' + s[1] + '</h3>' + grid(subjectCards(rows, s[2], med).html)).join('');
    } else {
      names = n >= 9 ? SENIOR9 : JUNIOR;
      const extraNames = [...new Set(rows.map(x => subjectKey(x.c.subject)))].filter(s => !names.includes(s));
      names = names.concat(extraNames);
      qa = grid(subjectCards(rows, names, med).html);
    }
    const revision = (ctx.STATIC['class-' + n] || []).map(x => tile(x.url, esc(x.title), 'Quick revision'));
    const updates = n === 10 && b.id === 'seba' ? [tile('/exam-updates/hslc-class-10/', 'HSLC Class 10', 'Dates, admit card, result')]
      : n === 12 ? [tile('/exam-updates/hs-class-12/', 'HS Class 12', 'Dates, admit card, result')] : [];
    const notes = b.id === 'seba' && n === 10 ? [tile('/seba-class-10-notes/', 'Class 10 notes', 'Summary and key points, both mediums')] : [];
    // Books, PYQ and sample papers follow the same subjects as the answers above, so each one has its place ready
    const bySubject = tail => senior ? STREAMS.map(s => '<h3>' + s[1] + '</h3>' + soonList(s[2].map(x => x + tail))).join('') : soonList(names.map(x => x + tail));
    const body = '<h1>' + esc(name) + '</h1>' +
      '<p class="pl">Textbook question answers for ' + esc(b.name) + ' Class ' + n + ', ' + med + ' medium' + (med === 'Assamese' ? ' (' + medAs + ')' : '') + '. Pick a subject, then a chapter.</p>' +
      '<p class="pm">' + MEDIUMS.map(x => x[0] === mslug ? '<b>' + x[1] + ' medium</b>' : (boardRows(b).some(r => r.c.class === n && inMed(r, x[1])) ? '<a href="' + classUrl(b, x, n) + '">' + x[1] + ' medium</a>' : '')).join('') + '</p>' +
      jump([['qa', 'Question answers'], ['books', 'Books'], ['pyq', 'PYQ'], ['sample', 'Sample papers'], ['updates', 'Exam updates']].concat(senior ? STREAMS.map(s => [s[0], s[1]]) : [])) +
      sec('qa', 'Textbook question answers', qa) +
      (notes.length + revision.length ? sec('notes', 'Notes and quick revision', grid(notes.concat(revision))) : '') +
      sec('books', 'Books', bySubject(' book')) +
      sec('pyq', 'Previous year question papers', '<p class="pl">' + (n === 10 || n === 12 ? 'Board exam papers, subject by subject.' : 'School exam papers, subject by subject.') + '</p>' + bySubject(' papers')) +
      sec('sample', 'Sample papers', bySubject(' sample paper')) +
      sec('updates', 'Exam updates', grid(updates.length ? updates : [soon('Class ' + n + ' notices')]));
    const solved = rows.reduce((t, x) => t + x.nSol, 0);
    emit(url, name + ' Question Answer | Jonaki AI',
      name + ': chapter-wise textbook question answers for ' + rows.length + (rows.length === 1 ? ' subject' : ' subjects') + (solved ? ', ' + solved + ' solved questions' : '') + '. Books, PYQ and sample papers.',
      [['Boards', '/boards/'], [b.name, '/boards/' + b.id + '/'], [med + ' medium, Class ' + n, url]], body, { lm: lastmod(rows.map(x => x.date)) });
    search.push([name, url, 'Class']);
  }

  const boardCards = [];
  for (const b of BOARDS) {
    const rows = boardRows(b);
    if (!rows.length) { boardCards.push(soon(b.name)); continue; }
    const blocks = MEDIUMS.map(m => {
      const cards = b.classes.map(n => {
        const r = rows.filter(x => x.c.class === n && inMed(x, m[1]));
        if (!r.length) return soon('Class ' + n);
        classPage(b, m, n, r);
        const solved = r.reduce((t, x) => t + x.nSol, 0);
        return tile(classUrl(b, m, n), 'Class ' + n, r.length + (r.length === 1 ? ' subject' : ' subjects') + (solved ? ' · ' + solved + ' solutions' : ''));
      });
      return sec(m[0], m[1] + ' medium' + (m[1] === 'Assamese' ? ' <span lang="as">' + m[2] + '</span>' : ''), grid(cards));
    }).join('');
    const url = '/boards/' + b.id + '/';
    emit(url, b.name + ' Question Answer: Class-wise Solutions | Jonaki AI',
      b.name + ' (' + b.long + ') textbook question answers, class by class in Assamese and English medium. Free to read on Jonaki AI.',
      [['Boards', '/boards/'], [b.name, url]], '<h1>' + b.name + ': choose medium and class</h1><p class="pl">' + b.long + '. Pick your medium, then your class.</p>' + jump(MEDIUMS.map(m => [m[0], m[1] + ' medium'])) + blocks, { pr: '0.9' });
    boardCards.push(tile(url, b.name, b.long));
    search.push([b.name + ' board', url, 'Board']);
  }
  // small courses of Class 2 and 3 do not belong to one of the boards above
  const early = all.filter(x => x.c.class < 6 && !isAjbCourse(x.c));
  emit('/boards/', 'Boards: SEBA, NCERT, AJB, SCERT Question Answer | Jonaki AI',
    'Choose your board, medium and class to read textbook question answers: SEBA Class 9 and 10, NCERT Class 11 and 12, AJB and SCERT classes. Free on Jonaki AI.',
    [['Boards', '/boards/']], '<h1>Choose your board</h1><p class="pl">Board, then medium, then class. Three taps to your subject.</p>' + grid(boardCards) +
    (early.length ? sec('early', 'Primary classes', grid(early.map(x => tile(x.cBase, 'Class ' + x.c.class + ' ' + esc(x.c.subject), x.nQ + ' questions')))) : ''), { pr: '0.9' });

  // ---------- Govt exams ----------
  const ex = (slug, title, sub) => tile('/exam-updates/' + slug + '/', title, sub);
  const hasSlug = s => ctx.exams.includes(s);
  const examPage = (url, title, desc, name, h1, lead, parts) => {
    emit(url, title, desc, [['Govt exams', '/govt-exams/'], [name, url]], '<h1>' + h1 + '</h1><p class="pl">' + lead + '</p>' + jump(parts.map(p => [p[0], p[1]])) + parts.map(p => sec(p[0], p[1], p[2])).join(''), { pr: '0.9' });
    search.push([name, url, 'Govt exam']);
  };
  examPage('/govt-exams/adre/', 'ADRE Grade 3 and 4: Syllabus, PYQ, Books, Practice | Jonaki AI',
    'ADRE Grade III and IV in one place: eligibility, syllabus, practice MCQs with answers, guide books and latest exam updates.', 'ADRE', 'ADRE Grade 3 and Grade 4',
    'Eligibility, syllabus, practice and books for the Assam Direct Recruitment Examination.', [
      ['grade-3', 'Grade III', grid([ex('adre-grade-3', 'Eligibility', 'Who can apply'), ex('adre-grade-3', 'Syllabus', 'What to study'), tile('#practice', 'Practice MCQs', 'With answers'), soon('Grade III mock test'), ex('adre-grade-3', 'Exam updates', 'Notices and dates')])],
      ['grade-4', 'Grade IV', grid([ex('adre-grade-4', 'Eligibility', 'Who can apply'), ex('adre-grade-4', 'Syllabus', 'What to study'), tile('#practice', 'Practice MCQs', 'With answers'), soon('Grade IV mock test'), ex('adre-grade-4', 'Exam updates', 'Notices and dates')])],
      ['practice', 'Practice and mock test', grid([tile('/adre-gk-mcq/', 'GK MCQs', 'With answers, English'), tile('/adre-gk-mcq-as/', 'GK MCQs <i lang="as">অসমীয়া</i>', 'With answers'),
        tile('/adre-maths-reasoning-english-mcq/', 'Maths, Reasoning, English', 'MCQs with answers'), tile('/adre-maths-reasoning-english-mcq-as/', 'Maths, Reasoning <i lang="as">অসমীয়া</i>', 'MCQs with answers'),
        tile('/assam-history-culture-mcq/', 'Assam history and culture', 'MCQs with answers'), soon('Full-length mock test')])],
      ['pyq', 'Previous year questions', soonList(['ADRE 2022 Grade III', 'ADRE 2022 Grade IV', 'ADRE 2020', 'PYQ solutions'])],
      ['books', 'Books', grid([tile('/adre-book-complete.html', 'Complete guide book', 'All subjects'), tile('/adre-book-assamese.html', 'Guide book <i lang="as">অসমীয়া</i>', 'ADRE in Assamese')])],
      ['subjects', 'Subject-wise books', grid([tile('/adre-book-gk.html', 'GK', 'Guide book'), tile('/adre-book-maths.html', 'Maths', 'Guide book'), soon('English'), soon('Reasoning'), soon('Science')])]
    ]);
  examPage('/govt-exams/assam-police-si/', 'Assam Police SI: Syllabus, PYQ, Book, Exam Updates | Jonaki AI',
    'Assam Police Sub-Inspector preparation: eligibility, syllabus, previous year questions with answers, guide book and exam updates.', 'Assam Police SI', 'Assam Police Sub-Inspector (SI)',
    'Eligibility, syllabus, previous year questions and the guide book.', [
      ['info', 'Eligibility and syllabus', grid([ex('assam-police-si', 'Eligibility and syllabus', 'Selection and job role')])],
      ['pyq', 'Previous year questions', grid([tile('/assam-police-si-2025-pyq/', 'SI 2025', 'Questions with answers'), tile('/assam-police-si-2020-pyq/', 'SI 2020', 'Memory-based paper'), soon('Older papers')])],
      ['practice', 'Mock test', soonList(['Full-length mock test'])],
      ['books', 'Books', grid([tile('/police-si-book.html', 'Police SI guide book', 'Read online')])],
      ['updates', 'Exam updates', grid([ex('assam-police-si', 'Latest notices', 'Official sources')])]
    ]);
  examPage('/govt-exams/assam-police-constable/', 'Assam Police Constable: PYQ with Answers, Updates | Jonaki AI',
    'Assam Police Constable previous year question papers with answers and the latest exam updates.', 'Assam Police Constable', 'Assam Police Constable',
    'Previous year papers with answers and exam updates.', [
      ['pyq', 'Previous year questions', grid([tile('/assam-police-constable-cwt-2025-paper-2-pyq/', '2025 Paper II', 'With answers'), tile('/assam-police-constable-2020-set-1-pyq/', '2020 Set 1', 'With answers'), tile('/assam-police-constable-2020-set-2-pyq/', '2020 Set 2', 'With answers')])],
      ['info', 'Eligibility and syllabus', soonList(['Eligibility', 'Syllabus'])],
      ['practice', 'Mock test and books', soonList(['Mock test', 'Guide book'])],
      ['updates', 'Exam updates', grid([ex('assam-police-constable', 'Latest notices', 'Official sources')])]
    ]);
  const others = [['apsc-cce', 'APSC CCE'], ['assam-tet', 'Assam TET'], ['dhs-assam', 'DHS Assam'], ['assam-pat', 'Assam PAT (Polytechnic)'], ['assam-iti', 'Assam ITI'], ['assam-cee', 'Assam CEE']].filter(x => hasSlug(x[0]));
  emit('/govt-exams/', 'Assam Govt Exams: ADRE, Police, APSC, TET | Jonaki AI',
    'Assam government exam preparation: ADRE, Assam Police SI and Constable, APSC and TET. Syllabus, previous year questions, books and updates.',
    [['Govt exams', '/govt-exams/']], '<h1>Govt exam preparation</h1><p class="pl">Pick your exam to see its syllabus, questions, books and updates.</p>' +
    grid([tile('/govt-exams/adre/', 'ADRE', 'Grade III and IV'), tile('/govt-exams/assam-police-si/', 'Assam Police SI', 'PYQ and book'), tile('/govt-exams/assam-police-constable/', 'Police Constable', 'PYQ with answers'), tile('/class-19/', 'ADRE and SSC practice', 'Chapter-wise questions')]) +
    sec('more', 'More exams', grid(others.map(x => ex(x[0], x[1], 'Updates')).concat([tile('/exam-updates/', 'All exam updates', 'Every exam in one list')]))), { pr: '0.9' });

  // ---------- Search ----------
  for (const x of all) search.push([x.cName, x.cBase, 'Subject']);
  for (const ch of ctx.chapters) search.push([ch.title, ch.url, 'Chapter']);
  for (const [t, u] of [['ADRE guide book', '/adre-book-complete.html'], ['Police SI guide book', '/police-si-book.html'], ['Class 10 Maths formulas', '/class-10/maths-formulas/'], ['SEBA Class 10 notes', '/seba-class-10-notes/']]) search.push([t, u, 'Book and notes']);
  ctx.write('search-index.json', JSON.stringify(search));
  const script = '<script>(' + searchPage.toString() + ')()</script>';
  emit('/search/', 'Search Jonaki AI', 'Search classes, subjects, chapters and exams on Jonaki AI.', [['Search', '/search/']],
    '<h1>Search</h1><form class="pf" action="/search/"><input id="sq" name="q" type="search" placeholder="Class 10 science, ADRE, history chapter 2" aria-label="Search"><button>Search</button></form><p class="pj" id="se">' + ['Class 10 Maths', 'Class 10 Science', 'Class 12 Chemistry', 'Class 9 SST', 'ADRE', 'Police SI'].map(t => '<a href="/search/?q=' + encodeURIComponent(t) + '">' + t + '</a>').join('') + '</p><div class="pg" id="sr"></div>' + script, { noindex: true });
}
module.exports = { build, BOARDS };
