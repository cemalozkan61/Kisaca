/* Kısaca · Keşfet: kategoriler, arama, Önemli / En yeni, kontrollü yükleme */
(function () {
  'use strict';
  var SB = 'https://rhwymmgrvvudrdhnmhwk.supabase.co/rest/v1/';
  var KEY = 'sb_publishable_XxZ7ATjRIupBvnF0Fy5N6A_EQAC1Reg';
  var PAGE = 10, AD_EVERY = 6;
  var LANG = window.LANG || 'tr', COUNTRY = (window.KISACA_PREFS && window.KISACA_PREFS.country()) || 'TR';
  var CATS = [
    { n: 'Gündem', d: 'Türkiye\'den günün olayları' },
    { n: 'Dünya', d: 'Uluslararası gelişmeler' },
    { n: 'Ekonomi', d: 'Piyasalar, şirketler, para' },
    { n: 'Spor', d: 'Futbol, basketbol ve fazlası' },
    { n: 'Teknoloji', d: 'Yapay zekâ, internet, cihazlar' },
    { n: 'Bilim', d: 'Uzay, doğa, araştırma' },
    { n: 'Siyaset', d: 'Seçimler, meclis, diplomasi' },
    { n: 'Sağlık', d: 'Tıp, halk sağlığı' },
    { n: 'Kültür', d: 'Sanat, kitap, sinema' }
  ];
  var ICONS = {
    'Gündem': '<path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h4"/>',
    'Dünya': '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9s-1.3 6.4-3.9 9c-2.6-2.6-3.9-5.6-3.9-9S9.4 5.6 12 3z"/>',
    'Ekonomi': '<path d="M4 19h16M6 16l4-5 3 3 5-7"/><path d="M15 7h3v3"/>',
    'Spor': '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4 2.9-1.5 4.7h-5L8 10.4z"/><path d="M12 3v4.5M21 10.5h-5M17.5 19.5l-3-4.4M6.5 19.5l3-4.4M3 10.5h5"/>',
    'Teknoloji': '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 10h4v4h-4zM9.5 3v4M14.5 3v4M9.5 17v4M14.5 17v4M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
    'Bilim': '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
    'Siyaset': '<path d="M4 20h16M6 20v-8M10 20v-8M14 20v-8M18 20v-8M3 12h18M12 4l9 5H3z"/>',
    'Sağlık': '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M7 12h2.5l1.5-2.5 2 5 1.5-2.5H17"/>',
    'Kültür': '<path d="M5 4h9a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h9"/>'
  };
  var $ = function (s) { return document.querySelector(s); };
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var params = new URLSearchParams(location.search);
  var state = { cat: params.get('kat') || '', sort: params.get('sira') === 'yeni' ? 'yeni' : 'onemli', q: params.get('q') || '', offset: 0, total: 0, busy: false };
  if (state.cat && !CATS.some(function (c) { return c.n === state.cat; })) state.cat = '';

  function api(path, count) {
    var h = { apikey: KEY, Authorization: 'Bearer ' + KEY };
    if (count) h.Prefer = 'count=exact';
    return fetch(SB + path, { headers: h }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      var cr = r.headers.get('content-range'); var total = cr ? Number(cr.split('/')[1]) : null;
      return r.json().then(function (rows) { return { rows: rows, total: total }; });
    });
  }
  function track(slug, kind) {
    if (!slug) return;
    try { fetch(SB + 'rpc/track', { method: 'POST', keepalive: true, headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_slug: slug, p_kind: kind }) }); } catch (e) {}
  }
  function syncUrl() {
    var p = new URLSearchParams();
    if (state.cat) p.set('kat', state.cat);
    if (state.sort === 'yeni') p.set('sira', 'yeni');
    if (state.q) p.set('q', state.q);
    var s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }
  var fmtDate = function (iso) {
    try { return new Date(iso).toLocaleString(LANG === 'en' ? 'en-GB' : 'tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }); } catch (e) { return ''; }
  };

  /* ilgi alanı kartları */
  var counts = {};
  function renderTopics() {
    var box = $('#topics'); box.innerHTML = '';
    var all = el('button', 'topic topic--all'); all.type = 'button'; all.setAttribute('aria-pressed', !state.cat);
    all.appendChild(el('b', null, T('Tümü')));
    all.appendChild(el('small', null, T('{n} haber', { n: counts._ || 0 })));
    all.addEventListener('click', function () { setCat(''); });
    box.appendChild(all);
    CATS.forEach(function (c) {
      var b = el('button', 'topic art'); b.type = 'button'; b.setAttribute('data-c', c.n); b.setAttribute('aria-pressed', state.cat === c.n);
      b.innerHTML = '<svg class="ico" aria-hidden="true" viewBox="0 0 24 24">' + ICONS[c.n] + '</svg>';
      b.appendChild(el('b', null, T(c.n)));
      b.appendChild(el('small', null, counts[c.n] ? T('{n} haber', { n: counts[c.n] }) + ' · ' + T(c.d) : T(c.d)));
      b.addEventListener('click', function () { setCat(state.cat === c.n ? '' : c.n); });
      box.appendChild(b);
    });
  }
  function setCat(c) { state.cat = c; renderTopics(); reload(); }

  /* akış */
  function query(offset) {
    var q = 'stories?select=id,slug,category,title,summary,why,sources,score,published_at,updated_at,ai_summary,corrections' +
      '&status=eq.published&lang=eq.' + LANG + '&country=eq.' + COUNTRY;
    if (state.cat) q += '&category=eq.' + encodeURIComponent(state.cat);
    if (state.q) q += (LANG === 'en' ? '&or=(title.ilike.*' + encodeURIComponent(state.q.replace(/[*,()]/g, ' ')) + '*,summary.ilike.*' + encodeURIComponent(state.q.replace(/[*,()]/g, ' ')) + '*)' : '&fts=wfts(turkish).' + encodeURIComponent(state.q));
    q += state.sort === 'yeni' ? '&order=published_at.desc,score.desc' : '&order=score.desc,published_at.desc';
    return q + '&limit=' + PAGE + '&offset=' + offset;
  }
  function card(s) {
    var li = el('li', 'fcard'); li.setAttribute('data-c', s.category);
    var top = el('p', 'fcard-top');
    var ch = el('span', 'chip', T(s.category)); ch.setAttribute('data-c', s.category); top.appendChild(ch);
    top.appendChild(el('span', 'ftime', fmtDate(s.published_at)));
    li.appendChild(top);
    li.appendChild(el('h3', null, s.title));
    if (s.summary && s.summary !== s.title) li.appendChild(el('p', 'fsum', s.summary));
    if (s.why) li.appendChild(el('p', 'why', s.why));
    var src = el('p', 'src');
    src.appendChild(document.createTextNode(T('Kaynak: ')));
    (s.sources || []).filter(Boolean).forEach(function (x, i) {
      if (i) src.appendChild(document.createTextNode(', '));
      var a = el('a', null, x.name); a.href = x.url; a.target = '_blank'; a.rel = 'noopener'; a.addEventListener('click', function () { track(s.slug, 'click'); }); src.appendChild(a);
    });
    li.appendChild(src);
    var meta = el('p', 'meta');
    var upd = s.updated_at && s.published_at && (Date.parse(s.updated_at) - Date.parse(s.published_at) > 6e5);
    meta.appendChild(el('span', null, upd ? T('Güncellendi {t}', { t: fmtDate(s.updated_at) }) : T('Yayımlandı {t}', { t: fmtDate(s.published_at) })));
    if (s.ai_summary) { var ai = el('a', null, T('Yapay zekâ ile özetlendi')); ai.href = 'yontem.html#yapay-zeka'; meta.appendChild(ai); }
    var nc = (s.corrections || []).length;
    var cr = el('a', null, nc ? T('{n} düzeltme', { n: nc }) : T('Hata bildir')); cr.href = 'yontem.html#duzeltme'; meta.appendChild(cr);
    li.appendChild(meta);
    return li;
  }
  function adItem(n) {
    if (!window.KISACA_ADS || !window.KISACA_ADS.on) return null;
    var li = el('li', 'fad'); li.appendChild(window.KISACA_ADS.mount('kesfet-akis-' + n)); return li;
  }
  function load(reset) {
    if (state.busy) return; state.busy = true;
    var feed = $('#feed'), more = $('#more');
    if (reset) { state.offset = 0; feed.innerHTML = ''; feed.setAttribute('aria-busy', 'true'); }
    more.disabled = true; more.textContent = T('Yükleniyor...');
    api(query(state.offset), true).then(function (res) {
      if (res.total != null) state.total = res.total;
      var start = state.offset;
      res.rows.forEach(function (s, i) {
        feed.appendChild(card(s));
        var n = start + i + 1;
        if (n % AD_EVERY === 0 && n < state.total) { var ad = adItem(n / AD_EVERY); if (ad) feed.appendChild(ad); }
      });
      state.offset += res.rows.length;
      var label = (state.cat ? T(state.cat) : T('Tüm haberler')) + (state.q ? ' · "' + state.q + '"' : '');
      $('#feed-h').textContent = label;
      $('#feed-count').textContent = state.total ? T('{t} haberden {n} tanesi gösteriliyor.', { t: state.total, n: state.offset }) : '';
      if (!state.total) {
        var empty = el('li', 'fempty');
        empty.appendChild(el('b', null, state.q ? T('Bu aramayla eşleşen haber yok.') : T('Bu kategoride henüz haber yok.')));
        empty.appendChild(el('span', null, state.q ? T('Farklı bir kelime dene ya da kategori filtresini kaldır.') : T('Yeni baskılarla birlikte bu alan dolacak.')));
        feed.appendChild(empty);
      }
      more.hidden = state.offset >= state.total;
      if (!reset && res.rows.length) { var first = feed.children[feed.children.length - res.rows.length]; if (first) first.setAttribute('tabindex', '-1'), first.focus({ preventScroll: true }); }
    }).catch(function () {
      if (reset) { var e = el('li', 'fempty'); e.appendChild(el('b', null, T('Haberler yüklenemedi.'))); e.appendChild(el('span', null, T('Bağlantını kontrol edip sayfayı yenile.'))); feed.appendChild(e); }
    }).then(function () {
      state.busy = false; feed.removeAttribute('aria-busy'); more.disabled = false; more.textContent = T('Daha fazla göster');
    });
  }
  function reload() { syncUrl(); load(true); }

  /* sıralama */
  [].slice.call(document.querySelectorAll('.seg button')).forEach(function (b) {
    b.setAttribute('aria-checked', b.getAttribute('data-sort') === state.sort);
    b.addEventListener('click', function () {
      state.sort = b.getAttribute('data-sort');
      [].slice.call(document.querySelectorAll('.seg button')).forEach(function (x) { x.setAttribute('aria-checked', x === b); });
      reload();
    });
  });
  $('#more').addEventListener('click', function () { load(false); });

  /* arama */
  var input = $('#ara'), clear = $('#ara-temizle'), t;
  input.value = state.q; clear.hidden = !state.q;
  input.addEventListener('input', function () {
    clear.hidden = !input.value;
    clearTimeout(t);
    t = setTimeout(function () { var v = input.value.trim(); if (v === state.q) return; state.q = v; reload(); }, 350);
  });
  $('#search-form').addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(t); state.q = input.value.trim(); reload(); input.blur(); });
  clear.addEventListener('click', function () { input.value = ''; clear.hidden = true; state.q = ''; reload(); input.focus(); });

  renderTopics();
  reload();
  api('stories?select=category&status=eq.published&lang=eq.' + LANG + '&country=eq.' + COUNTRY).then(function (res) {
    counts = { _: res.rows.length };
    res.rows.forEach(function (r) { counts[r.category] = (counts[r.category] || 0) + 1; });
    renderTopics();
  }).catch(function () {});
})();
