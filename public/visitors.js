// Landing page end: "Visited people today / till today". A visit counts only after a real person action and 5 seconds on screen.
// Open the site once with ?nocount=1 on your own phone/laptop to leave it out (?nocount=0 counts it again).
(function () {
  var data = null, watching = false;
  function show() {
    var box = document.getElementById('visitors');
    if (!box || !data) return;
    ['today', 'total'].forEach(function (k) {
      var el = box.querySelector('[data-visit="' + k + '"]'), v = Number(data[k]).toLocaleString('en-IN');
      if (el.textContent !== v) el.textContent = v;
    });
    if (box.hidden) box.hidden = false;
  }
  function send(body, token) {
    var headers = { 'Content-Type': 'application/json' };
    if (token) headers.Authorization = 'Bearer ' + token;
    return fetch((window.ORBIT_API || '') + '/api/visit', { method: 'POST', headers: headers, body: JSON.stringify(body) })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
        if (!j) return false;
        data = j; show();
        if (j.off) { try { localStorage.setItem('jonaki-nocount', '1'); } catch (e) {} }
        if (!watching) { watching = true; new MutationObserver(show).observe(document.documentElement, { childList: true, subtree: true }); }
        return true;
      }).catch(function () { return false; });
  }
  send({});   // show the numbers, count nothing yet

  var id, old = '';
  try {
    var q = /[?&]nocount=([01])/.exec(location.search);
    if (q) localStorage.setItem('jonaki-nocount', q[1]);
    // ?nocount=1 also takes back what this browser already added (no login needed)
    if (q && q[1] === '1' && localStorage.getItem('jonaki-vid')) send({ id: localStorage.getItem('jonaki-vid'), nocount: true });
    if (localStorage.getItem('jonaki-nocount') === '1' || navigator.webdriver) return;
    id = localStorage.getItem('jonaki-vid');
    if (!id) {
      id = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (n) { return ('0' + n.toString(16)).slice(-2); }).join('');
      localStorage.setItem('jonaki-vid', id);
    }
    old = localStorage.getItem('jonaki-visit') || '';
  } catch (e) { return; }   // storage blocked: cannot tell a repeat visit apart, so do not count

  var checked = false;
  function checkLogin() {   // signed in: the server checks whether this account is left out
    if (checked || !window.CLOUD || !window.CLOUD.token) return;
    window.CLOUD.token().then(function (t) {
      if (!t || checked) return;
      checked = true;
      send({ id: id, old: old }, t).then(function (ok) { if (!ok) checked = false; });
    }).catch(function () {});
  }

  var acted = false, seconds = 0, sent = false, events = ['pointerdown', 'touchstart', 'scroll', 'keydown', 'mousemove'];
  function act(e) { if (e.isTrusted) acted = true; }
  events.forEach(function (n) { addEventListener(n, act, { passive: true, capture: true }); });
  setInterval(function () {
    checkLogin();
    if (document.visibilityState !== 'visible') return;
    seconds++;
    if (seconds < 5 || !acted || sent || localStorage.getItem('jonaki-nocount') === '1') return;
    sent = true;
    send({ id: id, old: old }).then(function (ok) {
      if (!ok) { sent = false; seconds = 0; }
    });
  }, 1000);
})();
