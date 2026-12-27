// Turns the ready-made Solutions (public/solutions/<chapter>.js, used by the in-app "Solution" button) into plain HTML
// that a search engine can read without running JavaScript. Used only by build-seo.js. No network, no randomness.
// Block types (see the header of public/solutions-data.js): p, lbl, ans, note, table, ladder.
const fs = require('fs'), path = require('path'), vm = require('vm');

const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Reads every public/solutions/*.js file in a sandbox (they only set window.SOLN_DATA) and returns { questionId: entry }.
function loadSolutions(dir) {
  const data = {};
  let files = [];
  try { files = fs.readdirSync(dir).filter(f => /^[A-Za-z0-9_-]+\.js$/.test(f)).sort(); } catch (e) { return data; }
  for (const f of files) {
    const sandbox = { window: {} };
    try { vm.runInNewContext(fs.readFileSync(path.join(dir, f), 'utf8'), sandbox, { timeout: 5000 }); } catch (e) { continue; }
    const d = sandbox.window.SOLN_DATA || {};
    for (const id of Object.keys(d)) Object.defineProperty(d[id], '_file', { value: f, enumerable: false });
    Object.assign(data, d);
  }
  return data;
}

// Inline text: **bold**, {{top|bottom}} fractions (can be nested), newline = line break, spaces after a newline = indent.
function inline(text) {
  let s = esc(text);
  let guard = 0;
  const fr = /\{\{([^{}|]*)\|([^{}]*)\}\}/;
  while (fr.test(s) && guard++ < 50) s = s.replace(fr, (m, a, b) => '<span class="fr"><sup>' + a + '</sup>&frasl;<sub>' + b + '</sub></span>');
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  return s.split('\n').map(line => line.replace(/^( +)/, m => '&nbsp;'.repeat(m.length))).join('<br>');
}

function table(b) {
  return '<table><tr>' + (b.head || []).map(x => '<th>' + inline(x) + '</th>').join('') + '</tr>' +
    (b.rows || []).map(r => '<tr>' + r.map(x => '<td>' + inline(x) + '</td>').join('') + '</tr>').join('') + '</table>';
}
function ladder(b) {
  const cols = (b.cols || []).map(col => '<table class="ladder">' + col.map(r => '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>').join('');
  return cols + (b.eq ? '<p>' + inline(b.eq) + '</p>' : '');
}
function block(b) {
  switch (b && b.t) {
    case 'p': return '<p>' + inline(b.x) + '</p>';
    case 'lbl': return '<p><u>' + inline(b.x) + '</u></p>';
    case 'ans': return '<p class="ans"><strong>' + inline(b.x) + '</strong></p>';
    case 'note': return '<p class="note"><small>' + inline(b.x) + '</small></p>';
    case 'table': return table(b);
    case 'ladder': return ladder(b);
    // only diagrams marked pub (our own trusted SVG) are printed on the public page
    case 'fig': return b.pub ? '<figure>' + b.svg + (b.cap ? '<figcaption>' + esc(b.cap) + '</figcaption>' : '') + '</figure>' : '';
    default: return '';
  }
}
const blocks = arr => (arr || []).map(block).join('');

// One question's solution as an HTML block (Assamese text, so lang="as"). Returns '' when there is nothing to show.
function renderSolution(entry, label) {
  if (!entry) return '';
  // entry.figPub: the question's diagram(s) in entry.fig are our own SVG and may be printed on the public page
  const lead = entry.figPub ? [].concat(entry.fig || []).map(v => '<figure>' + v.replace(/^<svg /, '<svg style="max-width:100%;height:auto" ') + '</figure>').join('') : '';
  let h = lead + blocks(entry.blocks);
  if (entry.parts) h += entry.parts.map(p => '<h4>' + inline(p.h) + '</h4>' + blocks(p.blocks)).join('');
  if (Array.isArray(entry.tail)) h += blocks(entry.tail);
  if (!h) return '';
  const en = entry.lang === 'en';   // English-medium solutions (Class 9 Advanced Maths): English label, lang="en"
  return '<div class="sol" lang="' + (en ? 'en' : 'as') + '"><p class="sl"><strong>' + esc(label || (en ? 'Solution' : 'সমাধান')) + '</strong></p>' + h + '</div>';
}

// Plain text of a solution (for word counts and tests): all tags removed.
const toText = html => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&frasl;/g, '/').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

module.exports = { loadSolutions, renderSolution, inline, toText };
