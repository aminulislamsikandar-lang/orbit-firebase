// Real "last changed" dates for sitemap.xml, taken from the git history of the files that hold a page's content.
// If git is not available (or the file is not committed yet), the date is null and the sitemap simply leaves lastmod out.
// No network. A page's date is the newest commit date of its course data file(s) and, for solution pages, of its solutions file(s).
const fs = require('fs'), path = require('path'), cp = require('child_process');
const ROOT = __dirname;
const cache = new Map();

function gitDate(rel) {
  if (cache.has(rel)) return cache.get(rel);
  let d = null;
  try {
    const out = cp.execFileSync('git', ['log', '-1', '--format=%cs', '--', rel], { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], timeout: 10000 }).toString().trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) d = out;
  } catch (e) { d = null; }
  cache.set(rel, d);
  return d;
}

// Course data files = questions.js + every file it require()s. A course lives in the file that declares its id.
let sources = null;
function courseFiles(course) {
  if (!sources) {
    sources = [];
    let q = '';
    try { q = fs.readFileSync(path.join(ROOT, 'questions.js'), 'utf8'); } catch (e) {}
    const names = ['questions.js'].concat((q.match(/require\('\.\/([A-Za-z0-9_.-]+\.js)'\)/g) || []).map(s => /'\.\/(.+)'/.exec(s)[1]));
    for (const n of new Set(names)) { try { sources.push({ n, t: fs.readFileSync(path.join(ROOT, n), 'utf8') }); } catch (e) {} }
  }
  const re = new RegExp("\\bid:\\s*['\"]" + course.id.replace(/[^A-Za-z0-9_-]/g, '') + "['\"]");
  const hit = sources.filter(s => re.test(s.t)).map(s => s.n);
  if (hit.length) return hit;
  if (course.exam === 'SSC CHSL') return ['chsl.js'];
  return course.class === 19 ? ['adre.js', 'adre-more.js', 'adre-more-data.json'] : [];   // ADRE courses are generated from these files
}

const newest = dates => dates.filter(Boolean).sort().pop() || null;
// files: array of paths relative to the repo root
const lastmodOf = files => newest(files.map(gitDate));

module.exports = { lastmodOf, courseFiles, gitDate, newest };
