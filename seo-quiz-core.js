// Approved chapter quizzes (MCQs the AI wrote from the chapter notes, checked by the admin) printed as plain HTML on the chapter pages.
// Data: seo-content/quizzes/<courseId>-<chapterNo>.json = { easy:[{q,o:[4],a,e}], medium:[...], hard:[...] }, written by scripts/export-quizzes.js
// from the Firestore `quizzes` collection (status approved only). Used by build-seo.js. No network, no randomness.
const fs = require('fs'), path = require('path');
const LEVELS = ['easy', 'medium', 'hard'];
const LABEL = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hasAs = s => /[\u0980-\u09FF]/.test(String(s || ''));
const str = (v, max) => typeof v === 'string' ? v.trim().slice(0, max) : '';

// Keeps only well-formed items: a question, exactly 4 different options, a right-option position 0 to 3, a short reason.
function cleanItems(arr) {
  const out = [];
  for (const it of Array.isArray(arr) ? arr : []) {
    if (!it) continue;
    const q = str(it.q, 400), o = (Array.isArray(it.o) ? it.o : []).map(x => str(x, 200)), a = it.a, e = str(it.e, 400);
    if (!q || o.length !== 4 || o.some(x => !x) || new Set(o).size !== 4 || !Number.isInteger(a) || a < 0 || a > 3) continue;
    out.push({ q, o, a, e });
  }
  return out;
}

// Firestore docs [{course, ch, level, status, items}] -> { 'course-ch': {easy:[],medium:[],hard:[]} }; only approved docs, only clean items.
function groupDocs(docs) {
  const files = {};
  for (const d of docs || []) {
    if (!d || d.status !== 'approved' || !LEVELS.includes(d.level) || !/^[A-Za-z0-9_-]+$/.test(String(d.course || '')) || !Number.isInteger(d.ch)) continue;
    const items = cleanItems(d.items);
    if (!items.length) continue;
    const k = d.course + '-' + d.ch;
    (files[k] = files[k] || {})[d.level] = items;
  }
  return files;
}

// Reads every file in dir. Returns { 'course-ch': { easy:[...], ... } } with clean items only.
function loadQuizzes(dir) {
  const data = {};
  let names = [];
  try { names = fs.readdirSync(dir).filter(f => /^[A-Za-z0-9_-]+\.json$/.test(f)).sort(); } catch (e) { return data; }
  for (const f of names) {
    let j; try { j = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { continue; }
    const q = {};
    for (const lv of LEVELS) { const items = cleanItems(j && j[lv]); if (items.length) q[lv] = items; }
    if (Object.keys(q).length) { Object.defineProperty(q, '_file', { value: f, enumerable: false }); data[f.replace(/\.json$/, '')] = q; }
  }
  return data;
}

const count = q => q ? LEVELS.reduce((n, lv) => n + (q[lv] ? q[lv].length : 0), 0) : 0;

function renderQuiz(q) {
  if (!count(q)) return '';
  let h = '<h2>Practice MCQs with answers</h2>';
  for (const lv of LEVELS) {
    if (!q[lv]) continue;
    h += '<h3>' + LABEL[lv] + '</h3><ol>' + q[lv].map(it => {
      const L = hasAs(it.q) ? ' lang="as"' : '';
      return '<li' + L + '><p>' + esc(it.q) + '</p><ol type="a">' + it.o.map(o => '<li>' + esc(o) + '</li>').join('') + '</ol>' +
        '<p><strong>Answer:</strong> (' + 'abcd'[it.a] + ') ' + esc(it.o[it.a]) + (it.e ? '. ' + esc(it.e) : '') + '</p></li>';
    }).join('') + '</ol>';
  }
  return h;
}

module.exports = { cleanItems, groupDocs, loadQuizzes, renderQuiz, count, LEVELS };
