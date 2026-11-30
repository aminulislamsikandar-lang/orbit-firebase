// A big .html / .json added from a question's 3-dot menu (Add video) must not hit a size error: it goes to Backblaze like an .mp4.
// Run: node tests/qvideo-big-file.test.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const rd = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8').replace(/^\uFEFF/, '');
const q = rd('public/qvideo.js'), srv = rd('server.js'), idx = rd('public/index.html'), rules = rd('firestore.rules'), cors = JSON.parse(rd('backblaze-cors-rules.json'));
let pass = 0, fail = 0;
const t = (name, ok) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name); } };
t('qvideo.js still parses', (() => { try { new vm.Script(q); return true; } catch (e) { return false; } })());
t('the old "File badi hai ... KB tak chalti hai" error is gone', !/KB tak chalti hai/.test(q));
t('a file over MAX_TEXT is uploaded with saveMp4(f, t, k), a small one still goes to Firestore (saveCode)', /f\.size > MAX_TEXT \? saveMp4\(f, t, k\) : saveCode\(k, t\)/.test(q));
t('the real limit is the server limit (maxMb) for every kind', /f\.size > maxMb \* 1048576\) return say\(\(k === "mp4"/.test(q));
t('content types sent for signing: mp4 / json / html', /CTYPE = \{ mp4: "video\/mp4", plan: "application\/json", html: "text\/html" \}/.test(q) && /contentType: ct/.test(q) && /setRequestHeader\("Content-Type", ct\)/.test(q));
t('a big record carries kind + key (no videoCode)', /if \(k !== "mp4"\) rec\.kind = k;/.test(q) && /key: key, free: k === "mp4"/.test(q));
t('server signs mp4, html and json only, each with its own content type', /CT = \{ mp4: 'video\/mp4', html: 'text\/html', json: 'application\/json' \}/.test(srv) && /ContentType: CT\[ext\]/.test(srv) && /contentType !== CT\[ext\]/.test(srv));
t('server key keeps the right extension and is still random', /'\.' \+ ext;/.test(srv) && /crypto\.randomBytes\(3\)/.test(srv));
t('upload-url is still admin only and behind VIDEO_UPLOAD', /app\.post\('\/api\/video\/upload-url', async \(req, res\) => \{\s*\n\s*if \(!isAdminReq\(req\)\)/.test(srv) && /VIDEO_UPLOAD !== 'true'/.test(srv));
t('index.html keeps `big` from the record and reads a big file through /api/video', /big:!!\(v\.key&&\(v\.kind==='plan'\|\|v\.kind==='html'\)\)/.test(idx) && /if\(!s\.code&&rec\.big\)\{[\s\S]*api\('\/api\/video',\{id:rec\.id\}\)/.test(idx));
t('big HTML still runs in the sandboxed iframe (code.html -> openHtmlVideo / VPH)', /s\.code=rec\.kind==='plan'\?\{kind:'plan',plan:JSON\.parse\(txt\)\}:\{kind:'html',html:txt\}/.test(idx));
t('firestore rule: plan/html record may carry a key (1-200 chars) or none', /in \['plan', 'html'\]\s*\n\s*&& \(!request\.resource\.data\.keys\(\)\.hasAny\(\['key'\]\)/.test(rules) && /key\.size\(\) <= 200\)\)\)\)/.test(rules));
t('the videoCode limit in the rules is unchanged (small files only)', /html\.size\(\) <= 300000/.test(rules));
t('Backblaze CORS has a PUT rule for the browser upload (s3_put)', cors.some(r => (r.allowedOperations || []).includes('s3_put') && (r.allowedOrigins || []).includes('https://orbittutorial.web.app')));
t('the old GET rule is still there', cors.some(r => (r.allowedOperations || []).includes('s3_get')));
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
