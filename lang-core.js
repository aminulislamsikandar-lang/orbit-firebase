// lang-core.js - the DEFAULT LANGUAGE of the AI "extras" (Mnemonic, Analogy, Explain like a kid, Key points, Common mistakes, Kahani, Example).
// An Assamese-medium student gets them in Assamese, an English-medium student in Hinglish, so nobody has to press Translate first.
// Left alone on purpose: "Full marks answer" and "Practice MCQ" (they are written the way the exam wants them), the main AI answer, and the student's own custom courses.
// Pure functions (no Express, no Firebase): tests/lang.test.js runs them directly. The browser can ask for another language with { lang: 'en' | 'hing' | 'as' | 'bn' } (a future setting).
'use strict';

const KINDS = new Set(['mnemonic', 'analogy', 'kid', 'points', 'mistakes', 'story', 'example']);
const ASKED = new Set(['en', 'hing', 'as', 'bn']);

// course.medium: 'Assamese' -> as, 'English' (or none) -> hing, any other medium (Bengali ...) -> the subject's own default. A custom course (the student's own notes) keeps its own language.
function defaultLang(course) {
  if (!course || course.custom) return '';
  const m = String(course.medium || 'English');
  return m === 'Assamese' ? 'as' : m === 'English' ? 'hing' : '';
}

// '' = no change (the subject's profile decides, as before).
function langFor({ course, kind, asked }) {
  if (!KINDS.has(kind)) return '';
  if (typeof asked === 'string' && ASKED.has(asked)) return asked;
  return defaultLang(course);
}

// The sentence added to the prompt and to the system text (the profiles say "in simple English"; this replaces it).
function rule(lang, cls) {
  const keep = 'Keep numbers, formulas, symbols, names, and any English words or quoted English sentences that belong to the lesson exactly as they are: explain them in the chosen language, do not translate the quoted sentence itself.';
  if (lang === 'as') return `- LANGUAGE: Write this whole extra help in simple Assamese (Assamese script, use ৰ and ৱ correctly) that a Class ${cls || ''} student can read easily; this replaces any other language named above. ${keep}`;
  if (lang === 'hing') return `- LANGUAGE: Write this whole extra help in Hinglish (Hindi written in English/Roman letters, simple everyday words, the way students talk); this replaces any other language named above. ${keep}`;
  if (lang === 'bn') return `- LANGUAGE: Write this whole extra help in simple Bengali (Bengali script) that a Class ${cls || ''} student can read easily; this replaces any other language named above. ${keep}`;
  if (lang === 'en') return '- LANGUAGE: Write this whole extra help in simple English for a school student; this replaces any other language named above. Keep numbers, formulas and symbols as they are.';
  return '';
}

// Everything /api/more needs from the language: which language, the rule, the system text and the cache-key part (so an English copy is never served for a Hinglish request).
function moreParts({ course, kind, asked, systemMore }) {
  const lang = langFor({ course, kind, asked }), r = rule(lang, course && course.class);
  return { lang, rule: r, system: r ? systemMore + '\n' + r : systemMore, keyPart: lang ? '|' + lang : '' };
}

module.exports = { KINDS, ASKED, defaultLang, langFor, rule, moreParts };
