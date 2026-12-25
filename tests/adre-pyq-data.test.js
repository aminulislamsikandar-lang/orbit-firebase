// Checks seo-content/pyq/*.json: structure, answers equal the official key copied into the file, nothing silently missing.
// Run: node tests/adre-pyq-data.test.js
const fs = require('fs'), path = require('path'), assert = require('assert');
const dir = path.join(__dirname, '..', 'seo-content', 'pyq');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.json'))) {
  const d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  ok(d.id && f === d.id + '.json', f + ': id matches file name');
  if (d.kind === 'memory-based' || d.kind === 'solved-unverified') {   // papers without an official key (recalled, or solved by Jonaki): they must say so and may never claim to be verified
    ok(d.source && d.source.officialKey === false && d.source.officialVerified === false && d.source.name && d.source.note, f + ': marked as unofficial and unverified');
    const ids = new Set();
    for (const q of d.questions) {
      ok(!ids.has(q.no) && (ids.add(q.no), true), f + ' Q' + q.no + ': unique number');
      ok(q.type === 'mcq' && q.o.length === 4 && q.o.every((x) => typeof x === 'string' && x.trim()) && new Set(q.o).size === 4, f + ' Q' + q.no + ': four distinct non-empty options');
      ok(Number.isInteger(q.a) && q.a >= 0 && q.a < 4, f + ' Q' + q.no + ': answer index in range (0 to 3)');
      ok(q.q && (d.kind !== 'memory-based' || q.topic), f + ' Q' + q.no + ': text (and topic for recalled papers)');
    }
    ok(d.questions.length === d.totalQuestionsListed, f + ': question count matches totalQuestionsListed');
    ok(d.questions.some((q) => q.review), f + ': doubtful answers are flagged for review');
    continue;
  }
  ok(d.source && d.source.paperPdf && d.source.answerKeyPdf && typeof d.source.officialVerified === 'boolean', f + ': source and verification status are stated');
  ok(d.negativeMarking === 0.25 && d.marks === 150 && d.minutes === 180, f + ': pattern matches the printed paper');
  const nos = d.questions.map((q) => q.no);
  ok(new Set(nos).size === nos.length, f + ': question numbers are unique');
  const sectionRange = (k) => { const [a, b] = d.sections[k].paperQuestionNos.split('-').map(Number); return [a, b]; };
  for (const q of d.questions) {
    ok(q.type === 'mcq' && q.o.length === 4 && q.o.every((x) => typeof x === 'string' && x.trim()), f + ' Q' + q.no + ': four non-empty options');
    ok(Number.isInteger(q.a) && q.a >= 0 && q.a < 4, f + ' Q' + q.no + ': answer index in range');
    ok('ABCD'[q.a] === d.officialKey[q.no], f + ' Q' + q.no + ': answer equals the official key (' + d.officialKey[q.no] + ')');
    ok(d.sections[q.section] && d.sections[q.section].included !== false, f + ' Q' + q.no + ': belongs to an included section');
    const [lo, hi] = sectionRange(q.section);
    ok(q.no >= lo && q.no <= hi, f + ' Q' + q.no + ': sits inside its section range');
    ok(q.e || q.review, f + ' Q' + q.no + ': has an explanation or a review flag');
  }
  const covered = new Set(nos), skipped = d.notIncluded.map((x) => String(x.no)).join(',');
  for (let i = 1; i <= d.totalQuestionsInPaper; i++) {
    const inMaths = d.sections.maths && i >= 81 && i <= 115;
    if (!covered.has(i) && !inMaths) ok(d.notIncluded.some((x) => x.no === i), f + ' Q' + i + ': missing question must be listed in notIncluded (' + skipped + ')');
  }
  ok(Object.keys(d.officialKey).length === d.totalQuestionsInPaper, f + ': full official key is stored');
}
console.log(n + ' passed, 0 failed');
