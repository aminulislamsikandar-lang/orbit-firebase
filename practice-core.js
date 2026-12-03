// practice-core.js - ONE AI multiple-choice question for the chapter's Practice page (the "AI se sawaal banao" button). Pure: the caller passes the AI function.
// Same rules as the admin quiz (quiz-core.js): only the chapter's own notes, 4 different options, one right answer, and a word-for-word phrase from the notes that proves it.
// The server (/api/practice) only lets a student with the parent's Gemini key (BYOAK) use it, so the parent's key pays for it. Nothing is stored on the server.
'use strict';
const { reference } = require('./recall-core');
const LV = require('./levels-core');
const QZ = require('./quiz-core');

const LEVELS = QZ.LEVELS, MIN_REF = QZ.MIN_REF;
const CANDIDATES = 3;          // the model writes 3 so one good, new question is almost always left after the checks
const MAX_SEEN = 30, SEEN_LEN = 300;

// the questions this student already had (sent back by the phone): cleaned, so they are only data for the prompt
function cleanSeen(arr) {
  if (!Array.isArray(arr)) return [];
  const out = [];
  for (const s of arr) { if (typeof s === 'string' && s.trim()) out.push(s.trim().slice(0, SEEN_LEN)); if (out.length >= MAX_SEEN) break; }
  return out;
}

function buildPrompt(course, ch, level, ref, seen) {
  const avoid = seen.length ? `\nThe student already had these questions. Do NOT repeat or reword any of them:\n${seen.map(s => '- ' + s).join('\n')}\n` : '';
  return `Class ${course.class || ''} ${course.subject || ''}\nChapter: ${ch.title}\n\n${QZ.LEVEL_RULE[level]}\nLanguage level: ${LV.styleHint(course.class)}\nWrite ${CANDIDATES} different questions.\n${avoid}\nTextbook reference (the only truth):\n"""\n${ref}\n"""`;
}

// ask(system, prompt) -> Promise<{text, status}>. Result: {ok:true, item:{q,o,a,e,l}} | {ok:false, code, status?}
async function generate(opts) {
  const { course, ch, ask } = opts, level = LEVELS.includes(opts.level) ? opts.level : 'medium', seen = cleanSeen(opts.seen);
  const ref = reference(ch);
  if (ref.length < MIN_REF) return { ok: false, code: 'notes_short' };
  const r = await ask(QZ.SYSTEM, buildPrompt(course, ch, level, ref, seen));
  if (!r || !r.text) return { ok: false, code: 'ai_failed', status: r && r.status };
  const out = QZ.parseQuiz(r.text, ref, CANDIDATES, opts.rng);
  if (!out) return { ok: false, code: 'bad_json' };
  const had = new Set(seen.map(QZ.norm)), hit = out.items.find(it => !had.has(QZ.norm(it.q)));
  if (!hit) return { ok: false, code: out.items.length ? 'repeat' : 'too_few' };
  return { ok: true, item: { q: hit.q, o: hit.o, a: hit.a, e: hit.e, l: level } };
}

module.exports = { LEVELS, CANDIDATES, MAX_SEEN, cleanSeen, buildPrompt, generate };
