/* Kısaca · karşılama, dil/ülke ayarı, isteğe bağlı hesap ve cihazlar arası eşitleme */
(function () {
  'use strict';
  var SB_URL = 'https://rhwymmgrvvudrdhnmhwk.supabase.co', SB_KEY = 'sb_publishable_XxZ7ATjRIupBvnF0Fy5N6A_EQAC1Reg';
  var P = window.KISACA_PREFS, T = window.T, LANG = window.LANG || 'tr';
  var COUNTRIES = [
    { c: 'TR', tr: 'Türkiye', en: 'Türkiye', live: true },
    { c: 'DE', tr: 'Almanya', en: 'Germany' },
    { c: 'GB', tr: 'Birleşik Krallık', en: 'United Kingdom' },
    { c: 'US', tr: 'ABD', en: 'United States' },
    { c: 'AZ', tr: 'Azerbaycan', en: 'Azerbaijan' }
  ];
  var LANGS = [{ l: 'tr', n: 'Türkçe' }, { l: 'en', n: 'English' }];
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var root = window.KISACA_ROUTED ? '/' : '';
  var ICON_USER = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  var ICON_GLOBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/></svg>';

  /* ---------- diyalog altyapısı ---------- */
  var lastFocus = null;
  function dialog(cls, label) {
    var back = el('div', 'dlg-back ' + (cls || ''));
    var box = el('div', 'dlg'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', label);
    back.appendChild(box);
    back.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !back.classList.contains('dlg--welcome')) close(back);
      if (e.key === 'Tab') {
        var f = [].slice.call(box.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], select'));
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    back.addEventListener('click', function (e) { if (e.target === back && !back.classList.contains('dlg--welcome')) close(back); });
    lastFocus = document.activeElement;
    document.body.appendChild(back); document.body.classList.add('dlg-open');
    return box;
  }
  function close(back) { back.remove(); document.body.classList.remove('dlg-open'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function focusFirst(box) { setTimeout(function () { var f = box.querySelector('[autofocus], button, input'); if (f) f.focus(); }, 30); }

  /* ---------- dil ve ülke seçimi ---------- */
  function suggestLang() { var n = (navigator.languages && navigator.languages[0]) || navigator.language || 'tr'; return /^tr/i.test(n) ? 'tr' : 'en'; }
  function prefsForm(box, onDone, isWelcome) {
    var cur = P.get();
    var lang = cur.lang || (isWelcome ? suggestLang() : LANG), country = cur.country || 'TR';
    var f = el('form', 'prefs');
    f.appendChild(el('h2', null, T('Dil ve ülke')));
    f.appendChild(el('p', 'dlg-sub', T('Haberleri hangi dilde okumak istersin, hangi ülkenin gündemini takip edersin? Bunları ayrı seçebilirsin.')));
    function group(title, items, name, val, render) {
      var fs = el('fieldset', 'opt-group'); fs.appendChild(el('legend', null, title));
      items.forEach(function (it) {
        var lab = el('label', 'opt' + (it.disabled ? ' is-off' : ''));
        var r = el('input'); r.type = 'radio'; r.name = name; r.value = it.v; r.checked = it.v === val; r.disabled = !!it.disabled;
        lab.appendChild(r); var sp = el('span', null, it.t); lab.appendChild(sp);
        if (it.note) lab.appendChild(el('small', null, it.note));
        fs.appendChild(lab);
      });
      return fs;
    }
    f.appendChild(group(T('Dil'), LANGS.map(function (x) { return { v: x.l, t: x.n }; }), 'lang', lang));
    if (isWelcome && !cur.lang) f.appendChild(el('p', 'dlg-hint', T('Cihazının diline göre önerildi.')));
    f.appendChild(group(T('Ülke'), COUNTRIES.map(function (x) { return { v: x.c, t: LANG === 'en' ? x.en : x.tr, disabled: !x.live, note: x.live ? null : T('yakında') }; }), 'country', country));
    var N = window.KISACA_NOTIFY;
    if (N && !isWelcome) {
      var ns = N.settings();
      var fsn = el('fieldset', 'opt-group'); fsn.appendChild(el('legend', null, T('Bildirimler')));
      [['news', T('Sabah haberleri'), '08.00'], ['game', T('Oyun hatırlatması'), '12.45']].forEach(function (x) {
        var lab = el('label', 'opt'); var cb = el('input'); cb.type = 'checkbox'; cb.name = 'n-' + x[0]; cb.checked = ns[x[0]];
        lab.appendChild(cb); lab.appendChild(el('span', null, x[1])); lab.appendChild(el('small', null, x[2]));
        fsn.appendChild(lab);
      });
      fsn.appendChild(el('p', 'dlg-hint', T('Saatler seçtiğin ülkenin saatine göredir. Oyunları bitirdiysen o gün hatırlatma gelmez.')));
      f.appendChild(fsn);
    }
    var go = el('button', 'btn', isWelcome ? T('Başla') : T('Kaydet')); go.type = 'submit';
    f.appendChild(go);
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var l = f.lang.value, c = f.country.value || 'TR';
      P.set({ lang: l, country: c, welcomed: true });
      var N = window.KISACA_NOTIFY;
      if (N) {
        if (!isWelcome) [].slice.call(f.querySelectorAll('input[name^="n-"]')).forEach(function (cb) { var n = P.get().notify || {}; n[cb.name.slice(2)] = cb.checked; P.set({ notify: n }); });
        if (!P.get().notifyAsked) N.ask(); else N.reschedule();
      }
      onDone();
      if (l !== LANG) {
        if (!window.KISACA_ROUTED) location.reload();
        else location.href = P.urlFor(l);
      }
    });
    box.appendChild(f);
  }
  function openWelcome() {
    var box = dialog('dlg--welcome', 'Kısaca');
    var s1 = el('div', 'welcome');
    s1.innerHTML = '<p class="w-logo">kısaca<i>.</i></p>';
    s1.appendChild(el('p', 'w-slogan', T('Her sabah günün haberleri, kısaca. Yanında iki dakikalık oyunlar.')));
    var c = el('button', 'btn w-go', T('Devam')); c.type = 'button'; c.setAttribute('autofocus', '');
    c.addEventListener('click', function () { s1.remove(); prefsForm(box, function () { close(box.parentNode); }, true); focusFirst(box); });
    s1.appendChild(c);
    box.appendChild(s1);
    focusFirst(box);
  }
  function openPrefs() { var box = dialog('', T('Dil ve ülke')); addClose(box); prefsForm(box, function () { close(box.parentNode); }, false); focusFirst(box); }
  function addClose(box) { var x = el('button', 'dlg-x', '×'); x.type = 'button'; x.setAttribute('aria-label', T('Kapat')); x.addEventListener('click', function () { close(box.parentNode); }); box.appendChild(x); }

  /* ---------- hesap ve eşitleme ---------- */
  var sb = null, loading = null;
  function client() {
    if (sb) return Promise.resolve(sb);
    if (loading) return loading;
    loading = new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = root + 'assets/supabase.js';
      s.onload = function () {
        sb = window.supabase.createClient(SB_URL, SB_KEY, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'implicit', storageKey: 'sb-kisaca-auth' } });
        sb.auth.onAuthStateChange(function (ev, session) {
          try { localStorage.setItem('kisaca-auth-hint', session ? '1' : ''); } catch (e) {}
          paintAccount(session);
          if (ev === 'SIGNED_IN' && session) sync();
        });
        res(sb);
      };
      s.onerror = rej; document.head.appendChild(s);
    });
    return loading;
  }
  function localKeys() {
    var out = {};
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (k && k.indexOf('kisaca:') === 0 && k !== 'kisaca:prefs') { try { out[k] = JSON.parse(localStorage.getItem(k)); } catch (e) {} }
      }
    } catch (e) {}
    return out;
  }
  function merge(key, a, b) {
    if (a == null) return b; if (b == null) return a;
    if (key === 'kisaca:stats') return (b.played || 0) > (a.played || 0) || ((b.played || 0) === (a.played || 0) && (b.max || 0) > (a.max || 0)) ? b : a;
    if (a.done && !b.done) return a; if (b.done && !a.done) return b;
    return a;
  }
  var syncing = false;
  function sync() {
    if (!sb || syncing) return Promise.resolve();
    syncing = true;
    var st = document.getElementById('acct-sync'); if (st) st.textContent = T('Eşitleniyor...');
    return sb.auth.getUser().then(function (u) {
      var user = u.data && u.data.user; if (!user) return;
      return sb.from('user_state').select('key,value').then(function (r) {
        var remote = {}; (r.data || []).forEach(function (x) { remote[x.key] = x.value; });
        var local = localKeys(), keys = {}, up = [];
        Object.keys(remote).concat(Object.keys(local)).forEach(function (k) { keys[k] = 1; });
        Object.keys(keys).forEach(function (k) {
          var m = merge(k, local[k], remote[k]);
          try { localStorage.setItem(k, JSON.stringify(m)); } catch (e) {}
          if (JSON.stringify(m) !== JSON.stringify(remote[k])) up.push({ user_id: user.id, key: k, value: m, updated_at: new Date().toISOString() });
        });
        return up.length ? sb.from('user_state').upsert(up) : null;
      });
    }).then(function () {
      if (st) st.textContent = T('Oyun ilerlemen bu hesapla eşitlendi.');
    }).catch(function () {}).then(function () { syncing = false; });
  }
  var t;
  document.addEventListener('kisaca:done', function () { if (sb) { clearTimeout(t); t = setTimeout(sync, 800); } });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && sb) sync(); });

  var acctBox = null;
  function paintAccount(session) {
    var b = document.getElementById('btn-acct'); if (b) b.classList.toggle('is-in', !!session);
    if (!acctBox) return;
    var body = acctBox.querySelector('.acct-body'); body.innerHTML = '';
    if (!session) {
      body.appendChild(el('p', 'dlg-sub', T('Hesap açmadan okuyabilir ve oynayabilirsin. Hesap açarsan serin ve puanların cihazların arasında korunur.')));
      var f = el('form', 'acct-form');
      var lab = el('label', null, T('E-posta')); lab.htmlFor = 'acct-email';
      var inp = el('input'); inp.type = 'email'; inp.id = 'acct-email'; inp.required = true; inp.autocomplete = 'email';
      var ck = el('label', 'acct-age'); var cb = el('input'); cb.type = 'checkbox'; cb.id = 'acct-age';
      ck.appendChild(cb); ck.appendChild(document.createTextNode(' ' + T('16 yaşından büyüğüm ve gizlilik metnini okudum.') + ' '));
      var pl = el('a', null, T('Gizlilik metni')); pl.href = root ? (LANG === 'en' ? '/en/gizlilik.html' : '/gizlilik.html') : 'gizlilik.html'; ck.appendChild(pl);
      var go = el('button', 'btn', T('Giriş bağlantısı gönder')); go.type = 'submit';
      var msg = el('p', 'acct-msg'); msg.setAttribute('role', 'status');
      f.appendChild(lab); f.appendChild(inp); f.appendChild(ck); f.appendChild(go); f.appendChild(msg);
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        if (!cb.checked) { msg.textContent = T('Lütfen onay kutusunu işaretle.'); cb.focus(); return; }
        msg.textContent = T('Gönderiliyor...');
        client().then(function (c) {
          return c.auth.signInWithOtp({ email: inp.value.trim(), options: { emailRedirectTo: window.KISACA_ROUTED ? location.origin + location.pathname : 'https://kisaca.vercel.app/' } });
        }).then(function (r) { msg.textContent = r && r.error ? T('Gönderilemedi: ') + r.error.message : T('Bağlantı gönderildi. E-postanı kontrol et.'); })
          .catch(function () { msg.textContent = T('Gönderilemedi: ') + 'network'; });
      });
      body.appendChild(f);
    } else {
      body.appendChild(el('p', 'acct-who', T('Giriş yapıldı') + ': ' + session.user.email));
      var s = el('p', 'dlg-sub', T('Oyun ilerlemen bu hesapla eşitlendi.')); s.id = 'acct-sync'; body.appendChild(s);
      var row = el('div', 'acct-acts');
      var dl = el('button', 'btn btn-ghost', T('Verilerimi indir')); dl.type = 'button';
      dl.addEventListener('click', function () {
        sb.from('user_state').select('key,value,updated_at').then(function (r) {
          var blob = new Blob([JSON.stringify({ email: session.user.email, exported_at: new Date().toISOString(), state: r.data || [] }, null, 2)], { type: 'application/json' });
          var a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'kisaca-verilerim.json'; document.body.appendChild(a); a.click(); a.remove();
        });
      });
      var out = el('button', 'btn btn-ghost', T('Çıkış yap')); out.type = 'button';
      out.addEventListener('click', function () { sb.auth.signOut(); });
      var del = el('button', 'btn btn-danger', T('Hesabımı sil')); del.type = 'button';
      del.addEventListener('click', function () {
        if (!window.confirm(T('Hesabın ve kayıtlı oyun ilerlemen kalıcı olarak silinecek. Devam edilsin mi?'))) return;
        sb.rpc('delete_my_account').then(function (r) {
          if (r.error) { window.alert(r.error.message); return; }
          sb.auth.signOut(); window.alert(T('Hesabın silindi.'));
        });
      });
      row.appendChild(dl); row.appendChild(out); row.appendChild(del); body.appendChild(row);
    }
  }
  function openAccount() {
    var box = dialog('', T('Hesap')); addClose(box);
    box.appendChild(el('h2', null, T('Hesap')));
    box.appendChild(el('div', 'acct-body'));
    acctBox = box;
    var obs = new MutationObserver(function () { if (!document.body.contains(box)) { acctBox = null; obs.disconnect(); } });
    obs.observe(document.body, { childList: true });
    client().then(function (c) { return c.auth.getSession(); }).then(function (r) { paintAccount(r.data.session); focusFirst(box); })
      .catch(function () { paintAccount(null); focusFirst(box); });
  }

  /* ---------- üst çubuk düğmeleri ---------- */
  function mountButtons() {
    var bar = document.querySelector('.bar .wrap'); if (!bar || document.getElementById('btn-acct')) return;
    var anchor = bar.querySelector('.btn') || null;
    var lb = el('button', 'ib ib-lang'); lb.type = 'button'; lb.id = 'btn-lang'; lb.setAttribute('aria-label', T('Dil ve ülke'));
    lb.innerHTML = ICON_GLOBE + '<span>' + LANG.toUpperCase() + '</span>';
    lb.addEventListener('click', openPrefs);
    var ab = el('button', 'ib'); ab.type = 'button'; ab.id = 'btn-acct'; ab.setAttribute('aria-label', T('Hesap')); ab.innerHTML = ICON_USER;
    ab.addEventListener('click', openAccount);
    bar.insertBefore(lb, anchor); bar.insertBefore(ab, anchor);
  }
  mountButtons();

  /* ilk açılış: karşılama */
  if (!P.get().welcomed && !/[?&]karsilama=0\b/.test(location.search) && !navigator.webdriver) openWelcome();
  /* oturum varsa ya da giriş bağlantısından dönüldüyse istemciyi yükle */
  var hint = ''; try { hint = localStorage.getItem('kisaca-auth-hint'); } catch (e) {}
  if (hint || /access_token=|type=magiclink/.test(location.hash)) client().then(function (c) { return c.auth.getSession(); }).then(function (r) { paintAccount(r.data.session); if (r.data.session) sync(); }).catch(function () {});
  window.KISACA_SHELL = { openWelcome: openWelcome, openPrefs: openPrefs, openAccount: openAccount };
})();
