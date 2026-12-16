// public/profile.js  -  asks each student for their name and phone number once, after login.
// The form opens on the first tap after the app is open and the student is logged in but has no saved profile. It cannot be closed without saving.
// Saved in Firestore studentProfiles/{uid} (window.CLOUD.profile, see cloud.js and firestore.rules). Once saved (or found), a flag stays on the device
// so the app does not ask the server again. Not shown in Kid mode (the parent's phone is used there) and never when the cloud is not reachable.
(function (g) {
  'use strict';
  var doc = g.document, sheet = null, checking = false, done = false;

  function user() { try { return g.orbitUser ? g.orbitUser() : null; } catch (e) { return null; } }
  function kid() { try { return !!(g.orbitKid && g.orbitKid().on); } catch (e) { return false; } }
  function key(u) { return 'orbit_profile_' + u.uid; }
  function flagged(u) { try { return localStorage.getItem(key(u)) === '1'; } catch (e) { return false; } }
  function flag(u) { try { localStorage.setItem(key(u), '1'); } catch (e) {} }

  function validName(v) { v = String(v || '').trim(); return v.length >= 2 && v.length <= 60; }
  function cleanPhone(v) { v = String(v || '').replace(/[\s\-]/g, ''); if (/^(\+91|91)/.test(v) && v.replace(/^(\+91|91)/, '').length === 10) v = v.replace(/^(\+91|91)/, ''); return v; }
  function validPhone(v) { return /^[6-9][0-9]{9}$/.test(v); }

  function css() {
    if (doc.getElementById('profile-css')) return;
    var st = doc.createElement('style'); st.id = 'profile-css';
    st.textContent =
      '#pfw{position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px}' +
      '#pfw .pf{background:var(--card,#fff);color:var(--tx,#111);border:1px solid var(--ln,#cfcac0);border-radius:16px;width:100%;max-width:380px;padding:20px}' +
      '#pfw h2{margin:0 0 4px;font-size:20px}#pfw p{margin:0 0 14px;color:var(--mut,#6b6b6b);font-size:14px;line-height:1.4}' +
      '#pfw label{display:block;font-size:13px;font-weight:600;margin:10px 0 4px}' +
      '#pfw input{width:100%;min-height:44px;border:1px solid var(--ln,#cfcac0);border-radius:12px;padding:10px 12px;font-size:16px;background:var(--bg,#f4f2ec);color:var(--tx,#111)}' +
      '#pfw .pferr{color:#c0392b;font-size:13px;min-height:18px;margin-top:8px}' +
      '#pfw button{width:100%;min-height:46px;margin-top:6px;border:0;border-radius:12px;background:#16a34a;color:#fff;font-weight:700;font-size:16px}' +
      '#pfw button[disabled]{opacity:.6}';
    doc.head.appendChild(st);
  }

  function el(tag, attrs, text) {
    var e = doc.createElement(tag), k;
    for (k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  function close() { if (sheet && sheet.parentNode) sheet.parentNode.removeChild(sheet); sheet = null; }

  function open(u) {
    if (sheet) return;
    css();
    sheet = doc.createElement('div'); sheet.id = 'pfw';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'pft');
    var f = el('form', { 'class': 'pf', autocomplete: 'on', novalidate: '' });
    f.appendChild(el('h2', { id: 'pft' }, 'Apni jaankari bharo'));
    f.appendChild(el('p', {}, 'Naam aur mobile number sirf ek baar pooche jaate hain.'));
    f.appendChild(el('label', { 'for': 'pfn' }, 'Naam'));
    f.appendChild(el('input', { id: 'pfn', name: 'name', type: 'text', autocomplete: 'name', maxlength: '60' }));
    f.appendChild(el('label', { 'for': 'pfp' }, 'Mobile number (10 digit)'));
    f.appendChild(el('input', { id: 'pfp', name: 'tel', type: 'tel', inputmode: 'numeric', autocomplete: 'tel', maxlength: '14' }));
    f.appendChild(el('div', { 'class': 'pferr', id: 'pfe', role: 'alert' }));
    f.appendChild(el('button', { type: 'submit' }, 'Save karo'));
    sheet.appendChild(f);
    doc.body.appendChild(sheet);
    var n = sheet.querySelector('#pfn'), p = sheet.querySelector('#pfp'), e = sheet.querySelector('#pfe'), b = sheet.querySelector('button');
    if (u && u.name) n.value = u.name;
    setTimeout(function () { try { (n.value ? p : n).focus(); } catch (x) {} }, 50);
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var name = n.value.trim(), phone = cleanPhone(p.value);
      if (!validName(name)) { e.textContent = 'Poora naam likho (kam se kam 2 akshar).'; return; }
      if (!validPhone(phone)) { e.textContent = '10 digit ka sahi mobile number likho.'; return; }
      e.textContent = ''; b.disabled = true; b.textContent = 'Save ho raha hai...';
      g.CLOUD.profile.set(name, phone).then(function () {
        flag(u); done = true; close();
      }).catch(function () {
        b.disabled = false; b.textContent = 'Save karo'; e.textContent = 'Save nahi ho paya. Internet dekho aur dobara try karo.';
      });
    });
  }

  // Runs on the first tap: look once whether this account already has a profile; open the form if not.
  function onTap() {
    if (done || sheet || checking) return;
    var u = user();
    if (!u || !g.CLOUD || !g.CLOUD.profile || kid()) return;
    if (flagged(u)) return;
    checking = true;
    g.CLOUD.profile.get().then(function (d) {
      if (d && d.name && d.phone) { flag(u); done = true; return; }
      var again = user();
      if (again && again.uid === u.uid && !kid()) open(u);
    }).catch(function () { /* cloud not reachable: try again on a later tap */ }).then(function () { checking = false; });
  }

  doc.addEventListener('click', onTap, true);
  doc.addEventListener('touchend', onTap, true);
  // public/esperto.html (iframe) asks for the class saved in the student's account; 0 = none yet, then Esperto's own class picker stays open.
  // COURSE is a top-level let of index.html, so it is visible here (classic scripts share the global lexical scope).
  g.orbitMedium = function () { try { return (COURSE && COURSE.med) || ''; } catch (e) { return ''; } };
  g.orbitClass = function () { try { return COURSE && +COURSE.cls > 0 ? +COURSE.cls : 0; } catch (e) { return 0; } };
  g.PROFILE = { open: function () { var u = user(); if (u) open(u); }, validPhone: validPhone, cleanPhone: cleanPhone, validName: validName };
})(window);
