// Google AdSense switch for the public (logged-out) pages that build-seo.js generates.
// Ads stay OFF until `client` is filled. After AdSense approves the site:
//   1. client: your publisher id, e.g. 'ca-pub-1234567890123456'
//   2. slot: the ad unit id (a number string) of one responsive display unit
//   3. node build-seo.js (firebase deploy does this) writes public/ads.txt and adds the ad units
// Ads are NEVER placed inside the app, kid modes or login, only on generated chapter pages of Class 9 and above that are indexable (not thin).
module.exports = { client: '', slot: '', minClass: 9 };
