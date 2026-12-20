// Approved MCQs with answers on chapter pages: only clean, approved items; plain HTML; pages stay unchanged when there is no quiz file.
// Run: node tests/seo-quiz.test.js
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = path.join(__dirname, '..'), QDIR = path.join(ROOT, 'seo-content', 'quizzes'), PUB = path.join(ROOT, 'public');
const QC = require(path.join(ROOT, 'seo-quiz-core.js'));
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const good = { q: 'Which gas is released? <b>', o: ['H2', 'O2', 'CO2', 'N2'], a: 2, e: 'Because of the reaction.' };

t('cleanItems keeps a good item and drops malformed ones', QC.cleanItems([good, { q: 'x', o: ['a', 'a', 'b', 'c'], a: 0 }, { q: 'x', o: ['a', 'b', 'c'], a: 0 }, { q: 'x', o: ['a', 'b', 'c', 'd'], a: 4 }, { q: '', o: ['a', 'b', 'c', 'd'], a: 0 }, null]).length === 1);
const g = QC.groupDocs([{ course: 'c10-science', ch: 1, level: 'easy', status: 'approved', items: [good] }, { course: 'c10-science', ch: 1, level: 'hard', status: 'pending', items: [good] }, { course: 'c10-science', ch: 2, level: 'medium', status: 'approved', items: [] }, { course: '../x', ch: 1, level: 'easy', status: 'approved', items: [good] }]);
t('groupDocs exports only approved, non-empty, safe-named quizzes', Object.keys(g).join() === 'c10-science-1' && !g['c10-science-1'].hard && g['c10-science-1'].easy.length === 1);
const h = QC.renderQuiz({ easy: [good] });
t('renderQuiz prints question, 4 options, answer letter and reason, escaped', /<h2>Practice MCQs with answers<\/h2>/.test(h) && (h.match(/<li>(H2|O2|CO2|N2)<\/li>/g) || []).length === 4 && h.includes('<strong>Answer:</strong> (c) CO2. Because') && h.includes('&lt;b&gt;') && !/<b>/.test(h));
t('no quiz means no output', QC.renderQuiz({}) === '' && QC.count(null) === 0);

// integration: put a fixture file in place, build, look at the page, remove it, build again
const build = () => cp.execFileSync('node', [path.join(ROOT, 'build-seo.js')], { cwd: ROOT, stdio: 'pipe' });
const Q = require(path.join(ROOT, 'questions-public.js'));
const course = Q.courses.find(c => c.id === 'c10-science'), ch = course.chapters.find(x => x.sections && x.sections.some(s => s.questions.length));
const slugDir = d => fs.readdirSync(path.join(PUB, 'class-10', 'science')).map(n => path.join(PUB, 'class-10', 'science', n, 'index.html')).find(p => new RegExp('<h1>[^<]*Chapter ' + ch.no + ':').test(fs.readFileSync(p, 'utf8')));
const file = path.join(QDIR, 'c10-science-' + ch.no + '.json'), existed = fs.existsSync(file);
let before, withQuiz, after;
try {
  if (existed) throw new Error('fixture name already used by real data; skipping integration');
  build(); before = fs.readFileSync(slugDir(), 'utf8');
  fs.mkdirSync(QDIR, { recursive: true });
  fs.writeFileSync(file, JSON.stringify({ easy: [good, Object.assign({}, good, { q: 'Second?' })], medium: [good] }));
  build(); withQuiz = fs.readFileSync(slugDir(), 'utf8');
} catch (e) { if (!existed) throw e; } finally { if (!existed) { try { fs.unlinkSync(file); } catch (e) {} try { fs.rmdirSync(QDIR); } catch (e) {} } }
if (!existed) {
  build(); after = fs.readFileSync(slugDir(), 'utf8');
  t('chapter page prints the quiz with answers when a quiz file exists', /Practice MCQs with answers/.test(withQuiz) && (withQuiz.match(/<strong>Answer:<\/strong> \(c\)/g) || []).length === 3 && /<h3>Easy<\/h3>/.test(withQuiz) && /<h3>Medium<\/h3>/.test(withQuiz) && !/<h3>Hard<\/h3>/.test(withQuiz));
  t('quiz page is indexable and its schema says it has practice MCQs', !/noindex/.test(withQuiz) && /Exercise questions with practice MCQs|Exercise questions with solutions/.test(withQuiz));
  t('without a quiz file the page has no MCQ block (and is back to the old output)', !/Practice MCQs with answers/.test(before) && before === after);
}
console.log(fail ? fail + ' FAILED, ' + pass + ' passed' : 'seo-quiz ok (' + pass + ' checks)');
process.exit(fail ? 1 : 0);
