// Pure helpers for the public-page ads (used by build-seo.js, tested by tests/ads.test.js). No ads unless the config has a publisher id.
const CLIENT_RE = /^ca-pub-\d{10,20}$/, SLOT_RE = /^\d{6,20}$/;
const enabled = cfg => !!(cfg && CLIENT_RE.test(cfg.client || ''));
// Class 9 and above only: younger students are under 13 and fall under Google's child-directed rules (no personalised ads).
const classOk = (cfg, cls) => { const n = Number(cls); return Number.isFinite(n) && n >= ((cfg && cfg.minClass) || 9); };
const adsTxt = cfg => enabled(cfg) ? 'google.com, ' + cfg.client.replace(/^ca-/, '') + ', DIRECT, f08c47fec0942fa0\n' : '';
// One responsive unit. The loader script is included once per page (first = true).
function adSlot(cfg, cls, first) {
  if (!enabled(cfg) || !classOk(cfg, cls) || !SLOT_RE.test(cfg.slot || '')) return '';
  return (first ? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + cfg.client + '" crossorigin="anonymous"></script>' : '') +
    '<aside class="ad" aria-label="Advertisement"><small>Advertisement</small><ins class="adsbygoogle" style="display:block" data-ad-client="' + cfg.client + '" data-ad-slot="' + cfg.slot + '" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(adsbygoogle=window.adsbygoogle||[]).push({});</script></aside>';
}
// Adult exam-practice pages (ADRE MCQs): job aspirants are adults, so no class limit. Used by build-seo.js on the four ADRE practice pages only.
const adSlotAdult = (cfg, first) => adSlot(cfg, 99, first);
const slotOk = cfg => enabled(cfg) && SLOT_RE.test(cfg.slot || '');
// Shown as soon as the publisher id is set, so the AdSense reviewer can read it before any ad unit exists.
const privacyAds = cfg => enabled(cfg)
  ? '<li><b>Ads on public pages:</b> the public study pages of Class 9 and above and the ADRE exam practice pages (the pages you can open without signing in) may show ads from Google AdSense. Google and its partners may use cookies to show and measure ads. You can manage ad personalisation at <a href="https://adssettings.google.com" rel="noopener">adssettings.google.com</a>. There are no ads inside the Jonaki app after sign-in, in Kid mode, or on pages for Class 8 and below.</li>' : '';
module.exports = { adSlotAdult, slotOk, enabled, classOk, adsTxt, adSlot, privacyAds };
