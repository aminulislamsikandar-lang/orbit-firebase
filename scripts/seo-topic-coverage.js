// Which of the 100 planned search topics (seo-content/seo-topics.json) already have a real page on the site?
// Read-only report: node scripts/seo-topic-coverage.js   (does not change any page)
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const topics = JSON.parse(fs.readFileSync(path.join(ROOT, 'seo-content/seo-topics.json'), 'utf8'));
const ex = s => '/exam-updates/' + s + '/';
const MAP = {
  'JON-005': ex('adre-grade-3'), 'JON-006': ex('adre-grade-4'), 'JON-007': ex('adre-grade-3'), 'JON-009': ex('adre-grade-3'), 'JON-010': ex('adre-grade-4'),
  'JON-008': '/adre-book.html',
  'JON-011': ex('assam-police-constable'), 'JON-012': ex('assam-police-si'), 'JON-013': ex('assam-police-constable'),
  'JON-014': ex('apsc-cce'), 'JON-015': ex('apsc-cce'), 'JON-018': ex('gauhati-high-court'),
  'JON-019': ex('assam-tet'), 'JON-020': ex('assam-tet'), 'JON-023': ex('forest-and-home-guard'),
  'JON-046': ex('hslc-class-10'), 'JON-047': ex('hs-class-12'),
  'JON-053': ex('gauhati-university'), 'JON-054': ex('dibrugarh-university'), 'JON-069': ex('gauhati-university'), 'JON-070': ex('dibrugarh-university'),
  'JON-048': '/class-10/', 'JON-049': '/class-10/', 'JON-050': '/class-11/'
};
const missing = [], rows = [];
for (const t of topics) {
  const u = MAP[t.id];
  if (u) { const f = path.join(ROOT, 'public', u.replace(/\/$/, ''), u.endsWith('/') ? 'index.html' : ''); if (!fs.existsSync(u.endsWith('/') ? f : path.join(ROOT, 'public', u))) missing.push(t.id + ' -> ' + u); }
  rows.push([t.id, t.category, t.priority, u || '-', t.title]);
}
const by = {}; rows.forEach(r => { (by[r[1]] = by[r[1]] || { all: 0, done: 0 }).all++; if (r[3] !== '-') by[r[1]].done++; });
console.log('Topic coverage (a page exists on the site):');
Object.keys(by).forEach(k => console.log('  ' + k.padEnd(24) + by[k].done + ' / ' + by[k].all));
console.log('Total ' + rows.filter(r => r[3] !== '-').length + ' / ' + rows.length);
if (missing.length) { console.log('MAPPED BUT FILE NOT FOUND:\n  ' + missing.join('\n  ')); process.exitCode = 1; }
if (process.argv.includes('--gaps')) rows.filter(r => r[3] === '-').forEach(r => console.log(r.join(' | ')));
