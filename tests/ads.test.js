// Public-page ads (ads-core.js + ads-config.js + build-seo.js): off until a publisher id is set, Class 9+ only, never in the app.
// Run: node tests/ads.test.js
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const A = require(path.join(ROOT, 'ads-core.js')), cfg0 = require(path.join(ROOT, 'ads-config.js'));
const seo = read('build-seo.js'), idx = read('public/index.html'), sw = read('public/sw.js'), ign = read('.gitignore');
let pass = 0, fail = 0;
const t = (n, ok, x) => { if (ok) pass++; else { fail++; console.log('FAIL  ' + n + (x ? '  ' + x : '')); } };
const on = { client: 'ca-pub-1234567890123456', slot: '1234567890', minClass: 9 };

t('shipped config: publisher id set (ads.txt) but NO ad unit yet, so no ad boxes', /^ca-pub-\d{10,20}$/.test(cfg0.client) && cfg0.slot === '' && A.adSlot(cfg0, 10, true) === '');
t('publisher id set: privacy page already explains ad cookies', /may show ads from Google AdSense/.test(A.privacyAds(cfg0)));
t('ads.txt is written from the shipped config', A.adsTxt(cfg0) === 'google.com, ' + cfg0.client.replace(/^ca-/, '') + ', DIRECT, f08c47fec0942fa0\n');
t('no publisher id: nothing at all (no ads.txt, no boxes, no privacy text)', A.adsTxt({ client: '', slot: '1234567890' }) === '' && A.adSlot({ client: '', slot: '1234567890' }, 10, true) === '' && A.privacyAds({ client: '' }) === '');
t('bad publisher id never enables ads', !A.enabled({ client: 'pub-1' }) && !A.enabled({ client: '<script>' }) && !A.enabled(null));
t('on: Class 9, 10 and 12 get the unit; the loader script only when first', /adsbygoogle\.js\?client=ca-pub-1234567890123456/.test(A.adSlot(on, 9, true)) && A.adSlot(on, 10, false).indexOf('<script async') < 0 && /class="adsbygoogle"/.test(A.adSlot(on, 12, false)));
t('on: Class 8 and below get NO ad (children under 13)', [1, 2, 3, 6, 7, 8].every(c => A.adSlot(on, c, true) === ''));
t('on: unit needs a numeric slot id', A.adSlot({ ...on, slot: '' }, 10, true) === '' && A.adSlot({ ...on, slot: 'x"><b>' }, 10, true) === '');
t('on: ad is labelled "Advertisement"', /aria-label="Advertisement"/.test(A.adSlot(on, 10, true)) && />Advertisement</.test(A.adSlot(on, 10, true)));
t('ads.txt line is the AdSense format', A.adsTxt(on) === 'google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n');
t('on: privacy page says there are no ads in the app, Kid mode or Class 8 and below', /no ads inside the Jonaki app/.test(A.privacyAds(on)) && /Class 8 and below/.test(A.privacyAds(on)));
t('build-seo adds ads only to chapter pages with original content', (seo.match(/if \(original\) b \+= AD\.adSlot/g) || []).length === 2);
t('the app and service worker never load AdSense', !/googlesyndication|adsbygoogle/.test(idx) && !/googlesyndication|adsbygoogle/.test(sw));
t('generated ads.txt is git-ignored', /^public\/ads\.txt$/m.test(ign));
t('on: adult exam-practice pages get the unit at any class; off without a slot', /adsbygoogle/.test(A.adSlotAdult(on, true)) && A.adSlotAdult(on, false).indexOf('<script async') < 0 && A.adSlotAdult(cfg0, true) === '');
t('build-seo puts the adult unit only on the ADRE practice pages (top and bottom, two templates)', (seo.match(/AD\.adSlotAdult/g) || []).length === 4);
t('privacy text names the ADRE practice pages', /ADRE exam practice pages/.test(A.privacyAds(on)));
console.log(pass + ' passed, ' + fail + ' failed'); process.exit(fail ? 1 : 0);
