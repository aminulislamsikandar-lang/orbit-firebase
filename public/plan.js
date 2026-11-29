/* plan.js - the optional FREE PLAN on the student's screen (server side: plan-core.js, switched on with Render env FREE_PLAN=on).
 *
 * While the plan is on and the student has no Plus: a small "Free 09:42" countdown in the top-right corner, a lock on chapters after the free ones,
 * a "free time over" page, and the Upgrade page (sidebar item): see the block below. Pro = the Razorpay payment (OrbitPay.checkout({ plan: "classes" }), the price box with the coupon field).
 * The two pages are normal app views (VIEW 'planover' / 'plan', like the Exam pages): the app header and the prompt box stay on screen.
 * If the app can not open a view (Kid mode) the old bottom sheets are used, so the wall never disappears.
 * With FREE_PLAN off the server answers { on:false } and this file does nothing at all.
 *
 * The time is counted by the server (POST /api/plan/tick every 15 seconds while the app is visible and the student is active).
 * The countdown here is only a display; the real locks are the 402 answers of the server (plan_time_over / plan_locked).
 * The free chapters are counted by POSITION in the course (the first chapter of every class and subject is free), exactly like the server does it,
 * so a course whose first chapter is numbered 2 (for example Class 7 Maths, Assamese) still opens its first chapter.
 * It does not touch any existing screen: it only adds its own elements and watches the chapter list. The pages are strings with every value escaped.
 */
(function (g) {
  "use strict";
  function fmt(s) { s = Math.max(0, Math.floor(s)); var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? "0" : "") + m + ":" + (r < 10 ? "0" : "") + r; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // The three plans, in the words of the Upgrade page. One place, used by the page and by the fallback sheet.
  function lines(st) {
    var mins = Math.round((st.seconds || 1200) / 60), ch = st.chapters || 1;
    return {
      mins: mins,
      lite: [ch === 1 ? "First chapter of every course" : "First " + ch + " chapters of every course", mins + " minutes of study per day", "Bolo: letters, tables and poems, fully free", "Free videos", "Add 1 AI key of your own (BYOAK)"],
      pro: ["Everything in Lite", "All chapters", "No daily time limit", "All videos", "Full AI answers, translate and diagrams", "Mentor", "Add up to 3 AI keys of your own (BYOAK)"],
      max: ["Everything in Pro", "Add unlimited AI keys (BYOAK)", "10 video lectures per request, per day", "A video for every Maths and Grammar chapter", "More powerful virtual lab and 3D models", "Almost every Science topic"]
    };
  }
  var PRO_SUB = "Complete learning, no limits", LITE_SUB = "Build a daily study habit", MAX_SUB = "The most complete way to learn";
  var MAX_NOTE = "Pro Max features are added to your account after you subscribe.";

  var CLOCK = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path></svg>';
  var CHECK = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none;margin-top:3px"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>';
  var WA_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M3 21l1.65-4.9A8.5 8.5 0 1 1 8 19.35L3 21z"></path><path d="M9 10c0 3 2.5 5 5 5l1.2-1.4-1.9-1-.9.7c-.9-.4-1.6-1.1-2-2l.7-.9-1-1.9L9 10z"></path></svg>';

  // \"Aaj ka free time khatam\" page: two ways on, Upgrade or the parent's own AI key.
  function overHTML() {
    return '<div class="soon" style="margin-top:90px">' + CLOCK +
      '<h2 style="font-size:28px;margin:18px 0 0;color:var(--tx)">Aaj ka free time khatam</h2>' +
      '<p style="font-size:18px">Kal phir aao, ya Upgrade karo.</p>' +
      '<button type="button" class="btn" data-plan="plans" style="padding:16px 50px;font-size:20px;margin-top:22px;border-radius:14px">Upgrade karo</button>' +
      '<div><button type="button" class="chip" data-plan="byoak" style="margin-top:14px">Ya apni AI key lagao</button></div>' +
      '<p style="font-size:15px;margin-top:20px">Jo answers device mein saved hai, wo offline dekh sakte ho.</p></div>';
  }

  function waUrl(st) {
    var n = String(st.whatsapp || "").replace(/[^0-9]/g, ""), who = st.email ? " My email: " + st.email + "." : "";
    return n ? "https://wa.me/" + n + "?text=" + encodeURIComponent("Hi, I want Orbit Pro Max." + who) : "";
  }

  // Upgrade page: three plan cards (Lite, Pro, Pro Max), the Pro Max WhatsApp panel (hidden until its button is pressed) and the BYOAK line.
  // st = { seconds, chapters, plus, tier, pay: { enabled, rupees, days }, promax: { rupees, days }, whatsapp, email, admin, canPay }.
  function plansHTML(st) {
    var L = lines(st), pay = st.pay || {}, can = !!pay.enabled && st.canPay !== false, tier = st.tier || (st.plus ? "pro" : "lite"), mx = st.promax || {};
    var li = function (a) { return a.map(function (t) { return '<li style="display:flex;gap:8px;align-items:flex-start">' + CHECK + '<span>' + esc(t) + '</span></li>'; }).join(""); };
    var ul = 'style="list-style:none;margin:18px 0 0;padding:0;display:flex;flex-direction:column;gap:10px;font-size:14px;line-height:1.45"';
    var btn = function (act, label, extra, dis) { return '<button type="button" class="btn" data-plan="' + act + '" style="width:100%;padding:12px 14px;margin-top:16px;font-size:16px;' + (extra || "") + '"' + (dis ? " disabled" : "") + '>' + esc(label) + '</button>'; };
    var cur = function (label) { return '<button type="button" class="btn" disabled style="width:100%;padding:12px 14px;margin-top:16px;font-size:16px;background:transparent;color:var(--mut)">' + esc(label) + '</button>'; };
    var proPrice = pay.enabled ? 'Rs ' + esc(pay.rupees) : "Rs --", proPer = pay.enabled ? "per " + esc(pay.days) + " days" : "payment not started yet";
    var maxPrice = mx.rupees > 0 ? 'Rs ' + esc(mx.rupees) : "Talk to admin", maxPer = mx.rupees > 0 ? "per " + esc(mx.days || 365) + " days" : "price on WhatsApp";
    var head = function (icon, name, badge) { return '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-size:19px">' + esc(name) + '</b>' + (badge ? '<span style="font-size:11px;font-weight:600;padding:3px 9px;border-radius:99px;background:var(--onbg);color:var(--on)">' + esc(badge) + '</span>' : '') + '</div>'; };
    var cardCss = 'class="plx-card" style="background:var(--card);border-radius:18px;padding:22px 20px;display:flex;flex-direction:column"';
    var lite = '<div ' + cardCss + '>' + head("", "Orbit Lite") + '<p class="mut" style="margin:6px 0 16px;font-size:14px;min-height:38px">' + LITE_SUB + '</p>' +
      '<div style="font-size:30px;font-weight:600;line-height:1.1">Rs 0</div><div class="mut" style="font-size:13px;margin:2px 0 0">free forever</div>' +
      cur(tier === "lite" ? "Your plan" : "Included") + '<ul ' + ul + '>' + li(L.lite) + '</ul></div>';
    var pro = '<div class="plx-card plx-pro" style="background:var(--on);color:var(--onbg);border-radius:18px;padding:22px 20px;display:flex;flex-direction:column">' + head("", "Orbit Pro", "Most popular") + '<p style="margin:6px 0 16px;font-size:14px;opacity:.75;min-height:38px">' + PRO_SUB + '</p>' +
      '<div style="font-size:30px;font-weight:600;line-height:1.1">' + proPrice + '</div><div style="font-size:13px;opacity:.75;margin:2px 0 0">' + proPer + '</div>' +
      (tier === "lite" ? btn("buy", "Upgrade", "background:var(--onbg);color:var(--on)", !can) : '<button type="button" class="btn" disabled style="width:100%;padding:12px 14px;margin-top:16px;font-size:16px;background:transparent;color:var(--onbg);opacity:.75">' + (tier === "pro" ? "Your plan" : "Included") + '</button>') +
      '<ul ' + ul + '>' + li(L.pro) + '</ul></div>';
    var max = '<div ' + cardCss + '>' + head("", "Orbit Pro Max") + '<p class="mut" style="margin:6px 0 16px;font-size:14px;min-height:38px">' + MAX_SUB + '</p>' +
      '<div style="font-size:' + (mx.rupees > 0 ? 30 : 24) + 'px;font-weight:600;line-height:1.3">' + maxPrice + '</div><div class="mut" style="font-size:13px;margin:2px 0 0">' + maxPer + '</div>' +
      (tier === "promax" ? cur("Your plan") : btn("max", "Get Pro Max", "")) + '<ul ' + ul + '>' + li(L.max) + '</ul></div>';
    var wa = waUrl(st);
    var panel = '<div id="plan-wa" hidden style="background:var(--card);border-radius:18px;padding:22px 20px;margin-top:12px;text-align:center"><b style="font-size:19px">Talk to the admin to get Pro Max</b>' +
      '<p class="mut" style="margin:6px 0 0;font-size:14px">Message us on WhatsApp and we will set up your plan.</p>' +
      (wa ? '<a class="btn" href="' + esc(wa) + '" target="_blank" rel="noopener" style="display:inline-block;text-decoration:none;margin-top:14px">' + WA_ICON + 'Chat on WhatsApp</a>' : '<p class="mut" style="margin:12px 0 0">The admin WhatsApp number is not set yet.</p>') + '</div>';
    var key = '<div style="background:var(--card);border-radius:14px;padding:14px 18px;margin-top:12px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:14px"><span class="mut">Do not want to pay? Add your own AI key for more AI use.</span>' +
      '<button type="button" class="chip" data-plan="byoak">Your AI key</button></div>';
    var adm = st.admin ? '<div style="background:var(--card);border-radius:14px;padding:16px 18px;margin-top:12px"><b style="font-size:16px">Admin: set a student\'s plan</b>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><input id="plan-adm-email" type="email" placeholder="student@email.com" aria-label="Student email" style="flex:2;min-width:180px;padding:10px;border:1px solid var(--ln);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit">' +
      '<select id="plan-adm-tier" aria-label="Plan" style="padding:10px;border:1px solid var(--ln);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit"><option value="pro">Pro</option><option value="promax">Pro Max</option></select>' +
      '<input id="plan-adm-days" type="number" min="1" max="3650" value="365" aria-label="Days" style="width:84px;padding:10px;border:1px solid var(--ln);border-radius:10px;background:var(--bg);color:var(--tx);font:inherit"></div>' +
      '<button type="button" class="btn" data-plan="admset" style="margin-top:10px">Set plan</button><p id="plan-adm-msg" class="mut" role="status" style="margin:8px 0 0;font-size:13px"></p></div>' : "";
    return '<style>.plx-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px;align-items:stretch}</style>' +
      '<div style="text-align:center;margin:10px 0 18px"><h1 style="font-size:28px;margin:0">Choose the right plan for your child</h1><p class="mut" style="font-size:15px;margin:6px 0 0">Switch anytime. No hidden costs.</p></div>' +
      '<div class="plx-grid">' + lite + pro + max + '</div><p class="mut" style="font-size:12.5px;margin:12px 0 0;text-align:center">' + MAX_NOTE + '</p>' + panel + key +
      '<p class="mut" style="font-size:12.5px;text-align:center;margin:12px 0 0">' + esc(pay.enabled ? "Pro payment: UPI, card, netbanking (Razorpay)" : "Pro payment has not started yet.") + '</p>' + adm;
  }

  var T = { fmt: fmt, esc: esc, lines: lines, overHTML: overHTML, plansHTML: plansHTML };
  if (typeof document === "undefined") { if (typeof module !== "undefined" && module.exports) module.exports = { _t: T }; return; }

  // The lock icon is built with DOM calls (the app forbids innerHTML assignments in client files).
  function lockIcon() {
    var NS = "http://www.w3.org/2000/svg";
    function el(tag, attrs) { var e = document.createElementNS(NS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }
    var svg = el("svg", { viewBox: "0 0 24 24", width: "20", height: "20", fill: "none", stroke: "currentColor", "stroke-width": "1.75", "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" });
    svg.appendChild(el("rect", { x: "4", y: "11", width: "16", height: "10", rx: "2" }));
    svg.appendChild(el("path", { d: "M8 11V7a4 4 0 0 1 8 0v4" }));
    return svg;
  }
  var S = { on: false, plus: false, tier: "lite", keyLimit: 3, whatsapp: "", promax: {}, admin: false, left: 0, seconds: 1200, chapters: 1, pay: {}, unsent: 0, active: Date.now(), busy: false, shown: false, ready: false };
  var timerEl = null, sheet = null, origFetch = g.fetch ? g.fetch.bind(g) : null;

  function user() { return g.orbitUser ? g.orbitUser() : null; }
  function limited() { return S.on && !S.plus && !!user(); }
  function h(tag, props, kids) {
    var e = document.createElement(tag);
    for (var k in (props || {})) { if (k === "text") e.textContent = props[k]; else if (k === "style") e.style.cssText = props[k]; else e[k] = props[k]; }
    (kids || []).forEach(function (c) { if (c) e.appendChild(c); });
    return e;
  }

  // Own calls use the original fetch, so the 402 watcher below never reacts to them twice.
  function call(path) {
    if (!origFetch || !g.CLOUD || !g.CLOUD.token) return Promise.reject(new Error("no cloud"));
    var body = arguments[1] || {};
    return g.CLOUD.token().then(function (tok) {
      if (!tok) throw new Error("not logged in");
      return origFetch((g.ORBIT_API || "") + path, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tok }, body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
    }).then(function (r) { return r.json().then(function (j) { if (!r.ok) { var e = new Error(j.error || "error"); e.code = j.code; throw e; } return j; }); });
  }

  function apply(j) {
    if (!j) return;
    S.tier = j.tier || (j.plus ? "pro" : "lite"); S.keyLimit = j.keyLimit > 0 ? j.keyLimit : 3; S.whatsapp = j.whatsapp || ""; S.promax = j.promax || {}; S.admin = !!j.admin;   // also when the plan is off: BYOAK reads the key limit from here
    if (!j.on) { S.on = false; S.ready = true; draw(); return; }
    var was = S.plus;
    S.on = true; S.plus = !!j.plus; S.seconds = j.seconds || 1200; S.chapters = j.chapters || 1; S.pay = j.pay || {};
    S.left = S.plus ? 0 : (j.left == null ? S.left : j.left);
    if (S.left > 0) S.shown = false;
    S.ready = true; draw();
    if (S.plus && !was && g.orbitRedraw) g.orbitRedraw();   // a student who just got Plus: the chapter list is drawn again without the locks
  }
  function refresh() { if (!user()) return Promise.resolve(); return call("/api/plan").then(apply).catch(function () {}); }

  // ---- the small countdown (fixed in the top-right corner, so it survives every redraw of the app) ----
  function draw() {
    if (!timerEl) {
      timerEl = h("button", { type: "button", id: "plan-timer", style: "position:fixed;top:calc(28px + env(safe-area-inset-top,0px));right:14px;z-index:850;border:0;background:none;padding:2px 4px;font:12px system-ui,sans-serif;color:var(--mut,#777);font-variant-numeric:tabular-nums;cursor:pointer" });
      timerEl.setAttribute("aria-label", "Free time baaki. Plan dekhne ke liye dabao");
      timerEl.onclick = showPlans;
      document.body.appendChild(timerEl);
    }
    var on = limited();
    timerEl.style.display = on ? "block" : "none";
    if (on) timerEl.textContent = "Free " + fmt(S.left);
    decorate();
  }

  // ---- lock icon on the chapters after the free ones; tapping one opens the plan sheet instead of the chapter ----
  var st = document.createElement("style");
  st.textContent = 'button.row[data-plan-lock="1"]{opacity:.55}';
  document.head.appendChild(st);
  // 1-based place of a chapter row in its list (the same count as the server's chapterNo: the position in the course, not the chapter number).
  function position(row) {
    var p = row.parentNode, n = 0;
    if (!p) return 0;
    for (var k = 0; k < p.children.length; k++) {
      var c = p.children[k];
      if (c.tagName === "BUTTON" && c.classList.contains("row")) { n++; if (c === row) return n; }
    }
    return 0;
  }
  T.position = position;
  function decorate() {
    var rows = document.querySelectorAll('#app button.row[data-p="chapter"]');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i], n = position(row), lock = limited() && n > S.chapters;
      if (lock && row.getAttribute("data-plan-lock") !== "1") {
        row.setAttribute("data-plan-lock", "1");
        var go = row.querySelector(".rgo"); if (go) { while (go.firstChild) go.removeChild(go.firstChild); go.appendChild(lockIcon()); }
      }
    }
  }
  g.addEventListener("click", function (e) {
    var row = e.target && e.target.closest ? e.target.closest('button.row[data-plan-lock="1"]') : null;
    if (!row || !limited()) return;
    e.preventDefault(); e.stopImmediatePropagation();
    sayWall("chapter");
  }, true);
  if (typeof MutationObserver !== "undefined") {
    var pend = false;
    new MutationObserver(function () { if (pend) return; pend = true; (g.requestAnimationFrame || setTimeout)(function () { pend = false; decorate(); }); })
      .observe(document.body, { childList: true, subtree: true });
  }

  // ---- sheets ----
  function closeSheet() { if (sheet) { sheet.remove(); sheet = null; } }
  function openSheet(box) {
    closeSheet();
    sheet = h("div", { style: "position:fixed;inset:0;z-index:2900;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center" }, [box]);
    sheet.setAttribute("role", "dialog");
    sheet.onclick = function (e) { if (e.target === sheet) closeSheet(); };
    document.body.appendChild(sheet);
  }
  var BOX = "background:var(--bg,#f4f2ec);color:var(--tx,#111);width:100%;max-width:480px;max-height:92vh;overflow:auto;border-radius:20px 20px 0 0;padding:20px;padding-bottom:calc(20px + env(safe-area-inset-bottom,0px));box-sizing:border-box;font-family:system-ui,sans-serif";
  function muted(t, extra) { return h("p", { text: t, style: "color:var(--mut,#666);margin:6px 0 0;" + (extra || "") }); }

  // The two pages are app views (go('plan') / go('planover')); false when the app did not open them (Kid mode), then the sheets below are used.
  function openView(v) {
    if (typeof g.orbitGo !== "function") return false;
    closeSheet();
    try { g.orbitGo(v); } catch (e) { return false; }
    return !!g.orbitView && g.orbitView() === v;
  }
  function viewHTML(view) {
    if (!S.on && view === "planover") return "";
    return view === "planover" ? overHTML() : plansHTML({ seconds: S.seconds, chapters: S.chapters, plus: S.plus, tier: S.tier, pay: S.pay, promax: S.promax, whatsapp: S.whatsapp, email: (user() || {}).email || "", admin: S.admin, canPay: !!g.OrbitPay });
  }

  function sayWall(kind) {
    var time = kind === "time";
    if (time && openView("planover")) return;
    var up = h("button", { type: "button", text: "Upgrade karo", className: "btn", style: "padding:12px 26px" });
    up.onclick = showPlans;
    var ok = h("button", { type: "button", text: "Theek hai", style: "border:0;background:none;color:var(--mut,#666);font-size:15px;padding:12px 16px;cursor:pointer" });
    ok.onclick = closeSheet;
    var key = h("button", { type: "button", text: "Ya apni AI key lagao", className: "chip", style: "margin-top:12px" });
    key.onclick = function () { closeSheet(); openByoak(); };
    openSheet(h("div", { style: BOX + ";text-align:center" }, [
      h("h2", { text: time ? "Aaj ka free time khatam" : "Ye chapter Pro mein khulta hai", style: "margin:4px 0 0;font-size:21px" }),
      muted(time ? "Kal phir aao, ya Upgrade karo." : "Lite plan mein sirf " + (S.chapters === 1 ? "pehla chapter" : "pehle " + S.chapters + " chapters") + " khula hai."),
      time ? muted("Jo answers device mein saved hai, wo offline dekh sakte ho.", "font-size:13px") : null,
      h("div", { style: "display:flex;gap:6px;justify-content:center;align-items:center;margin-top:16px" }, [up, ok]),
      key
    ]));
  }
  function openByoak() { if (typeof g.orbitGo === "function") { try { g.orbitGo("ai"); } catch (e) { /* the sheet stays closed */ } } }

  function card(title, price, lines, extra, strong) {
    return h("div", { className: "card", style: strong ? "box-shadow:0 0 0 2px var(--tx,#111)" : "" }, [
      h("div", { style: "display:flex;justify-content:space-between;align-items:baseline" }, [h("b", { text: title, style: "font-size:18px" }), h("span", { text: price, style: "color:var(--mut,#666)" })]),
      h("ul", { style: "margin:10px 0 0;padding-left:18px;line-height:1.9" }, lines.map(function (t) { return h("li", { text: t }); })),
      extra
    ]);
  }
  // Kid mode and other places where the app can not open the page: the same three plans in a bottom sheet.
  function showPlans() {
    if (openView("plan")) return;
    var L = lines(S), pay = S.pay || {}, mx = S.promax || {};
    var buy = h("button", { type: "button", text: "Upgrade", className: "btn", style: "width:100%;padding:13px 16px;margin-top:12px" });
    if (!pay.enabled || !g.OrbitPay || S.tier !== "lite") buy.disabled = true;
    buy.onclick = function () { closeSheet(); if (g.OrbitPay) (g.OrbitPay.checkout || g.OrbitPay.start)({ plan: "classes" }); };
    var wa = waUrl({ whatsapp: S.whatsapp, email: (user() || {}).email || "" });
    var max = wa ? h("a", { href: wa, target: "_blank", rel: "noopener", text: "Get Pro Max on WhatsApp", className: "btn", style: "display:block;text-align:center;text-decoration:none;margin-top:12px" }) : null;
    var lite = card("Orbit Lite", "Rs 0", L.lite, S.tier === "lite" ? h("p", { text: "Your plan", style: "color:var(--mut,#666);margin:8px 0 0" }) : null);
    var pro = card("Orbit Pro", pay.enabled ? "Rs " + pay.rupees + " / " + pay.days + " days" : "", L.pro, buy, true);
    var mxc = card("Orbit Pro Max", mx.rupees > 0 ? "Rs " + mx.rupees + " / " + (mx.days || 365) + " days" : "Talk to admin", L.max, max);
    var close = h("button", { type: "button", text: "Close", style: "border:0;background:none;color:var(--mut,#666);font-size:15px;padding:12px;width:100%;cursor:pointer" });
    close.onclick = closeSheet;
    openSheet(h("div", { style: BOX }, [h("h2", { text: "Choose your plan", style: "margin:4px 0 0;font-size:24px" }), lite, pro, mxc, close]));
  }

  // ---- the server's 402 answers (plan_time_over / plan_locked) from any existing request show the sheet ----
  if (origFetch) {
    g.fetch = function () {
      return origFetch.apply(g, arguments).then(function (r) {
        if (r && r.status === 402) r.clone().json().then(function (j) {
          if (j && j.code === "plan_time_over") { S.left = 0; S.shown = true; draw(); sayWall("time"); }
          else if (j && j.code === "plan_locked") sayWall("chapter");
        }).catch(function () {});
        return r;
      });
    };
  }

  // ---- heartbeat: 1 second ticks; every 15 active seconds the server is told and answers with the real time left ----
  ["pointerdown", "keydown", "touchstart", "scroll"].forEach(function (ev) { g.addEventListener(ev, function () { S.active = Date.now(); }, { capture: true, passive: true }); });
  function send() {
    var n = S.unsent; S.unsent = 0; S.busy = true;
    call("/api/plan/tick", { seconds: n }).then(apply).catch(function () { S.unsent += n; }).then(function () { S.busy = false; });
  }
  setInterval(function () {
    if (!limited()) { draw(); return; }
    var live = document.visibilityState === "visible" && Date.now() - S.active < 60000;
    if (live && S.left > 0) { S.left--; S.unsent++; }
    if (!S.busy && (S.unsent >= 15 || (S.left === 0 && S.unsent > 0))) send();
    if (S.left === 0 && !S.shown) { S.shown = true; sayWall("time"); }
    draw();
  }, 1000);

  // first read when somebody is logged in (and again when the tab comes back, and after a payment)
  var waits = 0;
  (function first() { if (user()) { refresh(); return; } if (++waits < 120) setTimeout(first, 1500); })();
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") refresh(); });
  g.addEventListener("orbit-paid", function () {
    closeSheet();
    setTimeout(function () {
      refresh().then(function () {
        var v = g.orbitView ? g.orbitView() : "";
        if (S.plus && (v === "plan" || v === "planover") && g.orbitGo) g.orbitGo("home");   // the wall page is no longer needed
      });
    }, 1500);
  });

  // buttons of the two pages
  function admSet(btn) {
    var $ = function (id) { return document.getElementById(id); }, msg = $("plan-adm-msg");
    if (!msg) return;
    var email = ($("plan-adm-email") || {}).value, tier = ($("plan-adm-tier") || {}).value, days = Number(($("plan-adm-days") || {}).value);
    msg.textContent = "Saving…"; btn.disabled = true;
    call("/api/plan/admin/set", { email: email, tier: tier, days: days })
      .then(function (j) { msg.textContent = "Done: " + j.email + " is now " + (j.tier === "promax" ? "Pro Max" : "Pro") + " until " + new Date(j.until).toISOString().slice(0, 10) + "."; })
      .catch(function (e) { msg.textContent = (e && e.message) || "Could not save. Try again."; })
      .then(function () { btn.disabled = false; });
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-plan]") : null;
    if (!b || b.disabled) return;
    var a = b.getAttribute("data-plan");
    if (a === "plans") showPlans();
    else if (a === "buy" && g.OrbitPay) (g.OrbitPay.checkout || g.OrbitPay.start)({ plan: "classes" });
    else if (a === "byoak") { closeSheet(); openByoak(); }
    else if (a === "max") { var p = document.getElementById("plan-wa"); if (p) { p.hidden = false; if (p.scrollIntoView) p.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }
    else if (a === "admset") admSet(b);
  });

  g.PLAN = { refresh: refresh, showPlans: showPlans, viewHTML: viewHTML, state: S, _t: T };
  if (typeof module !== "undefined" && module.exports) module.exports = g.PLAN;
})(typeof window !== "undefined" ? window : globalThis);
