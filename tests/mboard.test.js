// Maths board for Esperto: the ready-made solution pack (its maths is checked here), the board drawing, show_step, the prompt, and the page wiring.
// Needs jsdom for the drawing tests (CI installs it). Run: node tests/mboard.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
let pass = 0, fail = 0;
const t = (n, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (extra ? '  ' + extra : '')); } };

// ---- the pack, with no browser
const win0 = {}; vm.runInNewContext(read('tests/fixtures/mboard-test-pack.js'), { window: win0 });   // the sample pack (Ex 3.1 Q7) is a test fixture now, it is no longer shipped
const P = win0.MBOARD_PACKS, pk = P['m10c3-a7'];
const shipped = {}; vm.runInNewContext(read('public/mboard-packs.js'), { window: shipped });
t('the shipped packs file loads and holds no pack for Ex 3.1 Q7 (removed on purpose)', !!shipped.MBOARD_PACKS && !shipped.MBOARD_PACKS['m10c3-a7']);
t('the sample pack for Class 10 Maths Ex 3.1 Q7 (m10c3-a7) is valid', !!pk && pk.id === 'm10c3-a7' && pk.steps.length === 5);
t('the question in the pack is the very text of the Maths course data', read('maths10.js').includes(pk.question));
t('every pack step has a title, lines, drawing and a teaching note', Object.keys(P).every(k => P[k].steps.every(s => s.title && s.lines.length && s.note && Array.isArray(s.draw))));

// maths checks: each table pair lies on its line; the lines meet at (2, 3); the x-axis points; the vertices
const eqOf = {}; pk.steps.forEach(s => (s.draw || []).forEach(o => { if (o.t === 'line') eqOf[o.id] = o.eq; }));
const ok = (eq, x, y) => Math.abs(eq[0] * x + eq[1] * y + eq[2]) < 1e-9;
t('the two lines are x - y + 1 = 0 and 3x + 2y - 12 = 0', JSON.stringify(eqOf.L1) === '[1,-1,1]' && JSON.stringify(eqOf.L2) === '[3,2,-12]');
t('every (x, y) pair in the tables lies on its own line', pk.steps.filter(s => s.table).every(s => s.table.xs.length === s.table.ys.length && s.table.xs.every((x, i) => ok(s.table.eq, x, s.table.ys[i]))));
t('every plotted point of a step with a table is one of the table points', pk.steps.filter(s => s.table).every(s => s.draw.filter(o => o.t === 'pt').every(o => s.table.xs.some((x, i) => x === o.x && s.table.ys[i] === o.y))));
t('the lines meet at (2, 3), and it lies on both lines', ok(eqOf.L1, 2, 3) && ok(eqOf.L2, 2, 3));
const det = eqOf.L1[0] * eqOf.L2[1] - eqOf.L2[0] * eqOf.L1[1], mx = (eqOf.L1[1] * eqOf.L2[2] - eqOf.L2[1] * eqOf.L1[2]) / det, my = (eqOf.L2[0] * eqOf.L1[2] - eqOf.L1[0] * eqOf.L2[2]) / det;
t('solving the pair by Cramer gives the same meeting point', mx === 2 && my === 3);
const xi = e => -e[2] / e[0];   // y = 0 -> x = -c / a
t('the lines cut the x-axis at x = -1 and x = 4', xi(eqOf.L1) === -1 && xi(eqOf.L2) === 4);
const tri = pk.steps[4].draw.find(o => o.t === 'poly').pts;
t('the shaded triangle has the vertices A(-1,0), B(4,0), C(2,3)', JSON.stringify(tri) === '[[-1,0],[4,0],[2,3]]');
t('the final answer matches', /\(2, 3\)/.test(pk.answer) && /\(-1, 0\)/.test(pk.answer) && /\(4, 0\)/.test(pk.answer) && pk.answerBoard === 'A(\u22121, 0), B(4, 0), C(2, 3)');
t('every point and label of the pack is inside the plane', pk.steps.every(s => s.draw.every(o => o.x == null || (o.x >= pk.plane.x[0] && o.x <= pk.plane.x[1] && o.y >= pk.plane.y[0] && o.y <= pk.plane.y[1]))));
t('the pack uses no emoji', !/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(JSON.stringify(pk)));

// ---- the module without a browser: lookup, line clipping, prompt, tool
const gl = { window: win0, globalThis: win0 }; win0.document = undefined;
vm.runInNewContext(read('public/mboard.js'), Object.assign({}, gl, { window: win0 }));
const MB = win0.MBOARD;
win0.MBOARD_PACKS = { 'm10c3-a7': pk };   // packFor reads the packs at call time
t('packFor finds the pack by id, also with a prefix, and null for others', MB.packFor('m10c3-a7') === pk && MB.packFor('xx-m10c3-a7') === pk && MB.packFor('m10c3-a8') === null && MB.packFor('') === null && MB.packFor(undefined) === null);
const ends = MB._t.clipLine(pk.plane, eqOf.L1);
t('a line is cut at the edge of the plane, both ends on the line and on the box', ends && ends.every(p => ok(eqOf.L1, p[0], p[1])) && ends.every(p => p[0] === -3 || p[0] === 6 || p[1] === -2 || p[1] === 7));
t('a line that misses the plane gives null', MB._t.clipLine(pk.plane, [1, 0, -50]) === null);
const tool = MB.tool();
t('the tool is show_step with a whole number n', tool.name === 'show_step' && tool.parameters.properties.n.type === 'INTEGER' && tool.parameters.required[0] === 'n');
const lines = MB.promptLines(pk), prompt = lines.join('\n');
t('the prompt tells Esperto to follow the prepared solution, never calculate, and not to greet', /Do not greet/.test(prompt) && /Do not solve or calculate on your own/.test(prompt) && /CHECKED/.test(prompt));
t('the prompt has every step with its teaching note and the final answer', pk.steps.every((s, i) => prompt.includes('Step ' + (i + 1) + ' - ' + s.title) && prompt.includes(s.note)) && prompt.includes(pk.answer));
t('the prompt says nothing is pressed and the step limit is 5', /Never ask the student to press anything/.test(prompt) && /above 5/.test(prompt));
t('no prompt line mentions show_on_board (the page filters those lines out in this mode)', !lines.some(l => /show_on_board/.test(l)));

// ---- the board in a browser (jsdom)
let JSDOM; try { ({ JSDOM } = require('jsdom')); } catch (e) { console.log('SKIP drawing tests: jsdom is not installed'); }
if (JSDOM) {
  const dom = new JSDOM('<!doctype html><html><head></head><body><div id="b"></div></body></html>', { runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window; w.eval(read('public/mboard-packs.js')); w.eval(read('public/mboard.js'));
  const B = w.MBOARD, root = w.document.getElementById('b'), q = s => root.querySelectorAll(s);
  t('open builds the question, an empty plane and no steps yet', B.open(pk, root) && /x – y \+ 1 = 0/.test(root.textContent) && !!root.querySelector('svg') && q('.mb-step').length === 0 && q('.mb-line').length === 0 && B.state().shown === 0);
  t('the plane has grid lines, axes and tick numbers with a proper minus sign', q('.mb-grid').length > 10 && q('.mb-axis').length === 2 && /\u22123/.test(root.querySelector('svg').textContent) && /\u22122/.test(root.querySelector('svg').textContent));
  t('the board has no buttons, links or inputs: nothing for the student to tap', q('button, a, input, select, textarea').length === 0);
  let r = B.show(1);
  t('show_step(1): step card 1 with its table, 3 points and the first line', r.result === 'ok' && r.step === 1 && r.of === 5 && q('.mb-step').length === 1 && q('.mb-step table').length === 1 && q('.mb-pt').length === 3 && q('.mb-line').length === 1 && q('.mb-step.cur').length === 1);
  t('the answer to Esperto tells where we are, what is on the board and what is next', r.title === pk.steps[0].title && r.on_board.includes('y = x + 1') && r.next === 'Step 2 of 5: ' + pk.steps[1].title);
  t('the first line is drawn by animation (dash offset) and sits in the blue colour', q('.mb-line')[0].getAttribute('stroke') === '#2563eb' && q('.mb-line')[0].style.strokeDasharray !== '');
  r = B.show(3);
  t('jumping to step 3 reveals step 2 and 3 as well, only step 3 is current', q('.mb-step').length === 3 && q('.mb-step.cur').length === 1 && q('.mb-step.cur')[0].getAttribute('data-n') === '3' && q('.mb-line').length === 2);
  t('the steps that were skipped over appear at once (no animation delay on their points)', [...q('[data-s="2"].mb-pt')].every(e => e.style.animationDelay === ''));
  t('step 3 has the ring and the label at the meeting point', q('.mb-ring').length === 1 && [...q('.mb-lab')].some(e => /C \(2, 3\)/.test(e.textContent)));
  r = B.show(4); r = B.show(5);
  t('step 5 shades the triangle below the lines and the last answer gives the final answer', q('.mb-poly').length === 1 && /^This was the last step/.test(r.next) && r.next.includes(pk.answer));
  t('x-axis points A and B are labelled', [...q('.mb-lab')].some(e => /A \(\u22121, 0\)/.test(e.textContent)) && [...q('.mb-lab')].some(e => /B \(4, 0\)/.test(e.textContent)));
  const before = q('.mb-step').length; r = B.show(2);
  t('calling an earlier step again replays its drawing and keeps every later step', r.step === 2 && q('.mb-step').length === before && q('.mb-step.cur')[0].getAttribute('data-n') === '2' && q('[data-s="2"].mb-line').length === 1 && q('.mb-poly').length === 1 && q('.mb-line').length === 2);
  t('a replayed step is not drawn twice', q('[data-s="2"].mb-pt').length === 3);
  t('steps out of range or not numbers give an error and change nothing', B.show(0).error && B.show(6).error && B.show('x').error && B.show(undefined).error && q('.mb-step').length === before);
  t('a number given as text or a fraction is accepted as a whole number', B.show('3').step === 3 && B.show(3.9).step === 3);
  B.close(); t('close empties the board', root.textContent === '' && !B.active() && B.show(1).error === 'no board is open');
  // reduced motion: no delays, no dash animation
  const d2 = new JSDOM('<!doctype html><body><div id="b"></div></body>', { runScripts: 'outside-only', pretendToBeVisual: true });
  d2.window.matchMedia = () => ({ matches: true }); d2.window.eval(read('public/mboard-packs.js')); d2.window.eval(read('public/mboard.js'));
  const B2 = d2.window.MBOARD, r2 = d2.window.document.getElementById('b'); B2.open(pk, r2); B2.show(1);
  t('with reduced motion the line is drawn at once and the polygon is shown at its final opacity', r2.querySelector('.mb-line').style.strokeDasharray === '' && !r2.querySelector('.mb-step').classList.contains('new'));
}

// ---- the page wiring
const H = read('public/esperto.html'), IDX = read('public/index.html'), SW = read('public/sw.js');
t('esperto.html loads the packs and the board after the animations and before the main script', H.indexOf('/esperto-anim.js') < H.indexOf('/mboard-packs.js') && H.indexOf('/mboard-packs.js') < H.indexOf('/mboard.js') && H.indexOf('/mboard.js') < H.indexOf('let ESPQ=null'));
t('the board area is in the page, hidden until a pack is open', /<div id="mboard" class="hide"/.test(H));
t('Maths mode makes the robot small and hides the chat list and the pickers', /\.app\.mathon \.stage\{position:absolute/.test(H) && /\.app\.mathon \.pickers,\.app\.mathon #chat/.test(H));
t('Esperto reads the question id and looks up a pack for it', /qid:String\(j\.qid\|\|''\)\.slice\(0,40\)/.test(H) && /MB\.packFor\(ESPQ\.qid\)/.test(H));
t('in Maths mode the tools are only show_step, and the tool call moves the board', /const t=MBP\?\[MB\.tool\(\)\]:\[BOARD_TOOL\]/.test(H) && /fc\.name==='show_step'&&MBP\)res=MB\.show\(\(fc\.args\|\|\{\}\)\.n\)/.test(H));
t('in Maths mode the start message points at the board, no greeting', /The question and its board are on the student screen/.test(H));
t('the 3-dot menu passes the question id to Esperto', /ts:Date\.now\(\),qid:String\(id\)\.slice\(0,40\)/.test(IDX));
t('the service worker keeps the packs and the board for offline and the cache version moved up', SW.includes("'/mboard-packs.js'") && SW.includes("'/mboard.js'") && Number((/orbit-shell-v(\d+)/.exec(SW) || [])[1]) >= 178);
t('other questions and subjects are untouched: without a pack nothing changes (MBP is null, board stays hidden)', /const MB=window\.MBOARD\|\|null,MBP=\(MB&&ESPQ&&ESPQ\.qid\)\?MB\.packFor\(ESPQ\.qid\):null;\s*if\(MBP&&MB\.open/.test(H));

console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
