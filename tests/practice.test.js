// The Practice page's "AI se sawaal banao": practice-core.js (one MCQ, checks, no repeats) and the /api/practice route (BYOAK only, run against fakes).
// Run: node tests/practice.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/^\uFEFF/, '').replace(/\r\n/g, '\n');
const P = require(path.join(ROOT, 'practice-core.js')), RECALL = require(path.join(ROOT, 'recall-core.js')), LOCK = require(path.join(ROOT, 'course-lock-core.js'));
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const NOTES = 'Plants make their own food by photosynthesis. They use sunlight, water and carbon dioxide. The green pigment chlorophyll catches the sunlight. Oxygen is released into the air. Roots take in water from the soil. Leaves are the kitchen of the plant. The stem carries water and food to every part of the plant. Flowers make seeds for new plants.';
const course = { id: 'c5-sci', class: 5, subject: 'Science' };
const ch = { no: 1, title: 'Plants', context: NOTES, sections: [{ title: 'Q', questions: [{ id: 'q1', no: 1, text: 'Why do plants need light?' }] }] };
const item = (q, a, ev) => ({ q, o: ['Roots', 'Leaves', 'Stem', 'Flowers'], a, e: 'Because the notes say so.', ev });
const good = (q, ev = 'The green pigment chlorophyll catches the sunlight') => item(q, 1, ev);
const noRng = () => 0.5;

(async () => {
  // ---- practice-core.js ----
  t('cleanSeen: only real strings, trimmed, 300 characters each, 30 at most', same(P.cleanSeen(['a ', '', 5, null, 'b']), ['a', 'b']) && P.cleanSeen(Array(50).fill('q')).length === 30 && P.cleanSeen(['x'.repeat(900)])[0].length === 300 && same(P.cleanSeen('nope'), []));
  const pr = P.buildPrompt(course, ch, 'easy', 'REF TEXT', ['Old question one?']);
  t('prompt: the level rule, 3 questions, the notes as the only truth, and the earlier questions to avoid', /EASY/.test(pr) && /Write 3 different questions/.test(pr) && /REF TEXT/.test(pr) && /Chapter: Plants/.test(pr) && /Do NOT repeat or reword/.test(pr) && /- Old question one\?/.test(pr) && !/Do NOT repeat/.test(P.buildPrompt(course, ch, 'easy', 'R', [])));

  let asked = [];
  const ask = txt => async (sys, prompt) => { asked.push({ sys, prompt }); return { text: txt }; };
  let r = await P.generate({ course, ch, level: 'hard', seen: [], rng: noRng, ask: ask(JSON.stringify([good('Which part catches sunlight?')])) });
  t('generate: one question with four options, the right position, the reason and the level; the proof phrase is not passed on', r.ok && r.item.q === 'Which part catches sunlight?' && r.item.o.length === 4 && r.item.o[r.item.a] === 'Leaves' && r.item.e && r.item.l === 'hard' && !('ev' in r.item) && asked.length === 1 && /Textbook reference/.test(asked[0].prompt));
  r = await P.generate({ course, ch, level: 'nonsense', ask: ask(JSON.stringify([good('Which part catches sunlight?')])) });
  t('generate: an unknown level becomes medium', r.ok && r.item.l === 'medium');
  r = await P.generate({ course, ch, seen: ['which part catches sunlight?'], ask: ask(JSON.stringify([good('Which part catches sunlight?'), good('What do roots take in from the soil?', 'Roots take in water from the soil')])) });
  t('generate: a question the student already had (any capitals) is skipped, the next good one is used', r.ok && r.item.q === 'What do roots take in from the soil?');
  r = await P.generate({ course, ch, seen: ['Which part catches sunlight?'], ask: ask(JSON.stringify([good('Which part catches sunlight?')])) });
  t('generate: only repeats left -> code "repeat"', !r.ok && r.code === 'repeat');
  r = await P.generate({ course, ch, ask: ask(JSON.stringify([good('Which part is the kitchen?', 'this phrase is not in the notes at all')])) });
  t('generate: a question whose proof is not in the notes is thrown away -> "too_few"', !r.ok && r.code === 'too_few');
  r = await P.generate({ course, ch, ask: ask(JSON.stringify([{ q: 'Which one?', o: ['a', 'a', 'b', 'c'], a: 0, e: 'x', ev: 'The green pigment chlorophyll catches the sunlight' }])) });
  t('generate: two equal options are refused', !r.ok && r.code === 'too_few');
  r = await P.generate({ course, ch, ask: ask('this is not json') });
  t('generate: text that is not JSON -> "bad_json"', !r.ok && r.code === 'bad_json');
  r = await P.generate({ course, ch, ask: async () => ({ text: '', status: 429 }) });
  t('generate: the AI giving nothing -> "ai_failed" with its status', !r.ok && r.code === 'ai_failed' && r.status === 429);
  r = await P.generate({ course, ch: { no: 2, title: 'Empty', sections: [] }, ask: async () => { throw new Error('must not be asked'); } });
  t('generate: a chapter with too few notes never reaches the AI -> "notes_short"', !r.ok && r.code === 'notes_short');
  r = await P.generate({ course, ch, ask: ask('```json\n' + JSON.stringify([good('Which part catches sunlight?')]) + '\n```') });
  t('generate: a fenced JSON answer still works', r.ok);

  // ---- server: /api/practice (the route block runs against fakes) ----
  const src = read('server.js');
  const i0 = src.indexOf('// ---- Practice page: ONE AI multiple-choice question'), i1 = src.indexOf("app.post('/api/talk/turn'");
  t('server: the practice route exists, before the talk route', i0 > 0 && i1 > i0 && /require\('\.\/practice-core\.js'\)/.test(src));
  const block = src.slice(i0, i1), routes = {}, app = { post: (p, h) => { routes[p] = h; } };
  const QUIZ = { courses: [{ id: 'c5-sci', class: 5, subject: 'Science', chapters: [ch, { no: 2, title: 'Empty', sections: [] }, { no: 3, title: 'Locked', locked: true, context: NOTES, sections: [{ questions: [{ id: 'z' }] }] }] }] };
  let gCalls = [], gReply = { text: JSON.stringify([good('Which part catches sunlight?')]) }, guardOk = true;
  const mkRes = () => { const x = { code: 200, body: null, status(c) { x.code = c; return x; }, json(b) { x.body = b; return x; } }; return x; };
  new Function('app', 'PRACTICE', 'RECALL', 'QUIZ', 'userKeyOf', 'guardAI', 'geminiFor', 'failMsgFor', block)(
    app, P, RECALL, QUIZ, req => String(req.headers['x-user-key'] || ''), async (req, res) => { if (!guardOk) { res.status(429).json({ error: 'slow' }); return false; } return true; },
    async (req, system, prompt, opts) => { gCalls.push({ system, prompt, opts }); return gReply; }, (req, s) => 'AI error ' + s);
  const KEY = 'AIza' + 'k'.repeat(30);
  const call = async (body, key = KEY) => { const rs = mkRes(); await routes['/api/practice']({ body, headers: key ? { 'x-user-key': key } : {}, user: { uid: 'stu1' } }, rs); return rs; };

  let rs = await call({ course: 'c5-sci', ch: 1 }, '');
  t('no parent key: refused (403, need_parent_key) before any AI call', rs.code === 403 && rs.body.code === 'need_parent_key' && gCalls.length === 0);
  rs = await call({ course: 'nope', ch: 1 }); t('an unknown course is refused (400)', rs.code === 400 && gCalls.length === 0);
  rs = await call({ course: 'c5-sci', ch: 9 }); t('an unknown chapter is refused (400)', rs.code === 400 && gCalls.length === 0);
  rs = await call({ course: 'c5-sci', ch: 2 }); t('a chapter without questions ("coming soon") is refused (400)', rs.code === 400 && /coming soon/.test(rs.body.error) && gCalls.length === 0);
  rs = await call({ course: 'c5-sci', ch: 3 }); t('a locked chapter is refused (400)', rs.code === 400 && gCalls.length === 0);
  guardOk = false; rs = await call({ course: 'c5-sci', ch: 1 }); t('the shared AI guard (rate limit) can stop it before the AI is called', rs.code === 429 && gCalls.length === 0); guardOk = true;
  rs = await call({ course: 'c5-sci', ch: 1, level: 'easy', seen: ['Old question?'] });
  t('success: one AI call with json on and the parent key path, answer = { item }', rs.code === 200 && rs.body.item && rs.body.item.o.length === 4 && rs.body.item.o[rs.body.item.a] === 'Leaves' && gCalls.length === 1 && gCalls[0].opts.json === true && /EASY/.test(gCalls[0].prompt) && /Old question\?/.test(gCalls[0].prompt) && /chlorophyll/.test(gCalls[0].prompt));
  gReply = { text: '', status: 429 }; rs = await call({ course: 'c5-sci', ch: 1 });
  t('the AI failing gives the key-aware error message (502)', rs.code === 502 && rs.body.error === 'AI error 429');
  gReply = { text: 'garbage' }; rs = await call({ course: 'c5-sci', ch: 1 });
  t('an answer that is not JSON gives a friendly "dobara dabao" (502)', rs.code === 502 && /Dobara dabao/.test(rs.body.error));
  gReply = { text: JSON.stringify([good('Which part catches sunlight?')]) }; rs = await call({ course: 'c5-sci', ch: 1, seen: ['Which part catches sunlight?'] });
  t('only questions the student already had -> "purana sawaal" note, not an error page (502)', rs.code === 502 && /purana sawaal/.test(rs.body.error));
  t('nothing is stored or logged on the server for this route', !/FSDB|\.set\(|\.add\(|console\./.test(block));

  // ---- wiring ----
  t('the course lock covers /practice (a student cannot practise another course)', LOCK.GATED.has('/practice'));
  t('the route sits behind the login check (the /api auth middleware comes first)', src.indexOf('verifyIdToken') > 0 && src.indexOf('verifyIdToken') < src.indexOf("app.post('/api/practice'"));
  console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
})();
