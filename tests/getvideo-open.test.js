/* Tests for the relaxed Get Video rules (Class 10 maths with letters / factors, science diagram / table / "difference" questions).
 * Run:  node tests/getvideo-open.test.js        (no npm packages, no network, no real AI)
 */
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const MV = require(path.join(ROOT, 'public/mathvideo-admin.js'));
const VGMOD = require(path.join(ROOT, 'video-guard-core.js'));

let pass = 0, fail = 0;
function t(name, ok, extra) { if (ok) { pass++; console.log('PASS  ' + name); } else { fail++; console.log('FAIL  ' + name + (extra ? '  -> ' + extra : '')); } }

// a plan with one step per entry of `stepLines` (each entry = the board lines of that step)
function plan(stepLines, note) {
  return { id: 't', type: 'equation', version: 1, title: { en: 'a', hg: 'a', hi: 'a' },
    steps: stepLines.map((lines, i) => ({ cap: { en: 'a', hg: 'a', hi: 'a' }, say: { en: 'a', hi: 'एक' },
      anim: Object.assign({ lines: lines, highlight: [] }, i === stepLines.length - 1 && note ? { note: note } : {}) })) };
}

console.log('--- 1. Validator: a plan with letters can show several values ---');
const algebra = plan([['p(x) = x^2 - 3x - 4'], ['4 - 6 - 4', '= -6'], ['0 - 0 - 4', '= -4']], 'Answer: p(2) = -6');
const vAlg = MV.validate(algebra, { question: 'p(x) = x^2 - 3x - 4, find p(2) and p(0)' });
t('algebra plan with two values: no errors', vAlg.errors.length === 0, JSON.stringify(vAlg.errors));
t('algebra plan: the value change is only a warning', vAlg.warnings.some(w => /value badal gayi/.test(w)));
const pureNum = plan([['4 - 6 - 4', '= -6'], ['0 - 0 - 4', '= -4']], 'Answer: -4');
t('pure number plan: a value change is STILL an error', MV.validate(pureNum, { question: '4 - 6 - 4' }).errors.some(e => /value badal gayi/.test(e)));
const badArith = plan([['p(x) = x^2 - 3x - 4'], ['4 - 6 - 4 = -9']], 'Answer: -9');
t('algebra plan: a wrong sum inside one line is still an error', MV.validate(badArith, { question: 'p(x) = x^2 - 3x - 4' }).errors.some(e => /dono side barabar nahi/.test(e)));
const factors = plan([['140 = 2 × 2 × 5 × 7'], ['140 ÷ 2 = 70', '70 ÷ 2 = 35'], ['140 = 2 × 2 × 5 × 7']], 'Answer: 140 = 2 × 2 × 5 × 7');
t('prime factor plan is accepted', MV.validate(factors, { question: 'Express 140 as a product of its prime factors' }).errors.length === 0);
const factorsBad = plan([['140 = 2 × 2 × 5 × 8']], 'Answer: 140 = 2 × 2 × 5 × 8');
t('prime factor plan with a wrong product is rejected', MV.validate(factorsBad, { question: 'Express 140 as a product of its prime factors' }).errors.length > 0);

console.log('--- 2. Server prompts and routes ---');
const src = fs.readFileSync(path.join(ROOT, 'server.js'), 'utf8');
const a = src.indexOf("const MV = require('./public/mathvideo-admin.js');"), b = src.indexOf("app.post('/api/mathvideo/generate'");
const S = new vm.Script('(function(require){' + src.slice(a, b) + '\nreturn {mvQuality,MV_SYSTEM,MV_ALGEBRA_RE,mvSystem};})');
const sv = S.runInThisContext()(p => (/video-guard/.test(p) ? VGMOD : MV));
t('maths prompt no longer limits to plain arithmetic', !/cannot be solved with plain number arithmetic/.test(sv.MV_SYSTEM) && /Class 6-10/.test(sv.MV_SYSTEM));
t('maths prompt has the LETTERS section (factors / polynomials)', /LETTERS section/.test(sv.MV_SYSTEM) && /prime factors/.test(sv.MV_SYSTEM) && /polynomials/.test(sv.MV_SYSTEM));
t('maths prompt keeps "unsupported" only for non-maths text', /If the text is not a school maths question at all, reply exactly/.test(sv.MV_SYSTEM));
t('the power prompt still switches (replace targets kept)', /powers written with \^/.test(sv.mvSystem(2, '(-2)^3 ka answer batao')));
const sci = src.slice(src.indexOf('const SCI_SYSTEM'), src.indexOf('function sciQuality'));
t('science prompt no longer refuses diagram / table / options', !/experiment table or an activity to do/.test(sci) && /Every real science question IS supported/.test(sci) && /Difference between A and B/i.test(sci));
const unsupRoutes = src.split('if (plan.unsupported) {').slice(1).map(x => x.slice(0, 330));
t('both routes found', unsupRoutes.length === 2);
t('an AI "unsupported" is not cached (maths + science)', unsupRoutes.every(x => !/MV_CACHE\.set/.test(x.slice(0, x.indexOf('mvFix(plan)') > 0 ? x.indexOf('mvFix(plan)') : 330))));

console.log('--- 3. Quality gate ---');
const six = { steps: Array.from({ length: 6 }, () => ({ anim: { lines: ['x'], cues: [{ point: { line: 0 } }] } })) };
const nlMsg = q => sv.mvQuality(six, q).some(m => /number line/.test(m));
t('small plain sum still asks for the number line', nlMsg('(-8) + 5'));
t('polynomial question does not ask for a number line', !nlMsg("p(x) = x^2 - 3x - 4 \u09B9'\u09B2\u09C7 p(2), p(0)"));
t('3x - 4 = 5 does not ask for a number line', !nlMsg('3x - 4 = 5'));
t('prime factor question does not ask for a number line', !nlMsg('(i) 140'));
t('algebra detector ignores "(i) 140", "2nd", "5th"', !sv.MV_ALGEBRA_RE.test('(i) 140') && !sv.MV_ALGEBRA_RE.test('2nd term') && !sv.MV_ALGEBRA_RE.test('5th term'));

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
