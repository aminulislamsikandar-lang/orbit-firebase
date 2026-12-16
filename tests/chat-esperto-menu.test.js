// 3-dot question menu: "Chat" attaches the question to the bottom chatbox (not drawn on screen), "Esperto" opens Esperto on that question with no greeting.
// Run: node tests/chat-esperto-menu.test.js
const fs = require('fs'), path = require('path');
const R = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const A = require('../ask-core.js');
let pass = 0, fail = 0;
const t = (name, ok, extra) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + name + (extra ? '  ' + extra : '')); } };

// server: the attached question reaches the AI prompt, is length limited, and never shares the plain-question cache
const q = 'Q1. Fill in the blanks:\ni) Photosynthesis is ____';
t('cleanQctx keeps the question text', A.cleanQctx(q) === q);
t('cleanQctx limits the length', A.cleanQctx('x'.repeat(5000)).length === A.MAX_QCTX && A.MAX_QCTX === 1500);
t('cleanQctx handles missing / non-string input', A.cleanQctx(undefined) === '' && A.cleanQctx(null) === '');
const withQ = A.buildAskPrompt({ text: 'part i kya hai', ctx: {}, qctx: q });
t('prompt carries the attached question and the doubt', withQ.includes('Photosynthesis is ____') && withQ.includes('Student question: part i kya hai'));
t('prompt without an attached question is unchanged', !A.buildAskPrompt({ text: 'hi there', ctx: {} }).includes('textbook question'));
const routes = R('ask-routes.js');
t('/api/ask reads qctx, passes it on and skips the answer cache', /qctx = A\.cleanQctx\(b\.qctx\)/.test(routes) && /!doc && !qctx && (!qsel && )?!g\.uk/.test(routes) && /buildAskPrompt\(\{ text, doc, ctx, qctx,/.test(routes));

// chatbox
const pb = R('public/promptbox.js');
t('promptbox exposes attachQuestion', /g\.PROMPTBOX = \{ sync, search, attachQuestion,/.test(pb));
t('promptbox sends the attached question with every ask (not for anime)', /if \(S\.qctx && !anime\) body\.qctx = S\.qctx;/.test(pb));
t('attached question is dropped when the sheet closes, the chapter changes or the box hides', /function closeSheet\(\) \{ S\.res = null; vid = null; dropQ\(\)/.test(pb) && /NAV\.ch !== S\.qch\)+ dropQ\(\)/.test(pb));
t('the question is never drawn as a chip or card (placeholder hint only)', !/qctx[^;\n]*appendChild|textContent *= *S\.qctx/.test(pb) && /setAttribute\('placeholder'/.test(pb));

// menu + handlers in the app
const ix = R('public/index.html');
t('menu has Chat then Esperto after Pin karo, before Translate question', /Pin karo'\}<\/span><\/button><button class="qmi" role="menuitem" data-act="qchat"[^>]*>\$\{I\.chat\}<span>Chat<\/span><\/button><button class="qmi" role="menuitem" data-act="qesp"[^>]*>\$\{I\.ai\}<span>Esperto<\/span><\/button><button class="qmi" role="menuitem" data-act="qtr"/.test(ix));
t('chat icon is a thin line icon (no emoji)', /\n chat:ic\('<path d="/.test(ix) && !/data-act="qchat"[^>]*>[^<]*[\u{1F300}-\u{1FAFF}]/u.test(ix));
t('handlers wired', /act==='qchat'\)qChat\(id\)/.test(ix) && /act==='qesp'\)qEsperto\(id\)/.test(ix));
t('Esperto stores the question and opens the Esperto page', /sessionStorage\.setItem\('orbit-espq'/.test(ix) && /go\('esperto'\);\n\}/.test(ix));
t('plain Esperto from the sidebar clears a stale question', /v==='esperto'\)\{try\{sessionStorage\.removeItem\('orbit-espq'\)/.test(ix));
t('Chat does not carry the hidden maths id (uses qSrc, not tagQuestion)', /function qChatText[^\n]*qSrc\(q\)/.test(ix) && !/qChatText[^\n]*tagQuestion/.test(ix));

// Esperto page
const es = R('public/esperto.html');
t('Esperto reads the question (30 min expiry) and puts it in the prompt (both prompt shapes)', /orbit-espq/.test(es) && /30\*60000/.test(es) && (es.match(/\.\.\.qLines\(\)/g) || []).length === 2 && /function qLines\(\)\{return MBP\?MB\.promptLines\(MBP\):questionLines\(\)\}/.test(es));
t('Esperto is told not to greet and starts on the question', /Do NOT greet and do NOT introduce yourself/.test(es) && /ESPQ\?\(MBP\?'Start now\. Do not greet\./.test(es) && /:'Start now\. Do not greet\. Begin directly with the textbook question/.test(es));
t('no wave, and the stored question is removed once connected', /waveUntil=ESPQ\?0:/.test(es) && /if\(ESPQ\)\{try\{sessionStorage\.removeItem\('orbit-espq'\)/.test(es));
t('without a question the greeting is unchanged', /Greet the student in two short sentences\. Say you are Esperto/.test(es));

// the app shell must be refreshed (sw.js is stale-while-revalidate: without a new version the old esperto.html / index.html open first)
const sw = R('public/sw.js');
t('sw.js shell version is bumped (v160 or newer)', (+(/orbit-shell-v(\d+)/.exec(sw) || [])[1]) >= 160);
t('Esperto starts by itself when opened with a question', /if\(ESPQ\)\{autoStarted=true;setTimeout\(\(\)=>\{if\(!connected&&!connecting\)startSession\(\)\},500\)\}/.test(es));
t('a paused audio context after the auto start is woken by one mic tap (does not end the session)', /needTap=autoStarted&&/.test(es) && /if\(needTap\)\{needTap=false;/.test(es));

console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
