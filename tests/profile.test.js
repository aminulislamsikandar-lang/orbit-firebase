// Student name + phone form: files, rules and service worker must stay in step.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const rd = f => fs.readFileSync(path.join(root, f), 'utf8').replace(/^﻿/, '');
let pass = 0, fail = 0;
const t = (m, c) => { if (c) pass++; else { fail++; console.log('FAIL ' + m); } };
const prof = rd('public/profile.js'), rules = rd('firestore.rules'), sw = rd('public/sw.js'), idx = rd('public/index.html'), cloud = rd('public/cloud.js');
// run the pure helpers in a tiny fake window
const g = { document: { addEventListener() {} }, localStorage: {} }; new Function('window', 'localStorage', prof)(g, {});
const P = g.PROFILE;
t('phone: 10 digits starting 6-9 is valid', P.validPhone('9876543210') && !P.validPhone('1234567890') && !P.validPhone('98765') && !P.validPhone('98765432101'));
t('phone: +91 and spaces are removed', P.cleanPhone('+91 98765 43210') === '9876543210' && P.cleanPhone('91-9876543210') === '9876543210');
t('name: 2 to 60 characters', P.validName('Ab') && !P.validName('A') && !P.validName(' ') && !P.validName('x'.repeat(61)));
t('rules: studentProfiles owner write, admin read and delete', /match \/studentProfiles\/\{uid\}/.test(rules) && /phone\.matches\('\^\[6-9\]\[0-9\]\{9\}\$'\)/.test(rules) && /allow delete: if isAdmin\(\)/.test(rules.split('match /studentProfiles')[1].split('match /subscriptions')[0]));
t('cloud.js: CLOUD.profile get / set / list / remove', /window\.CLOUD\.profile = \{/.test(cloud) && /studentProfiles/.test(cloud));
t('index.html loads profile.js', /<script src="\/profile\.js"><\/script>/.test(idx));
t('sw.js: profile.js is cached and the cache version moved on', /'\/profile\.js'/.test(sw) && /orbit-shell-v[12][0-9]\d/.test(sw));
t('students.html: noindex and admin list uses CLOUD.profile.list', /noindex/.test(rd('public/students.html')) && /CLOUD\.profile\.list/.test(rd('public/students.html')));
console.log(pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
