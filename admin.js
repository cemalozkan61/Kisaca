/* Kısaca · Yönetim paneli: kuyruk, baskı, geri bildirim, performans */
(function () {
  'use strict';
  var sb = window.supabase.createClient('https://rhwymmgrvvudrdhnmhwk.supabase.co', 'sb_publishable_XxZ7ATjRIupBvnF0Fy5N6A_EQAC1Reg', {
    auth: { persistSession: true, detectSessionInUrl: true, flowType: 'implicit' }
  });
  var CATS = ['Gündem', 'Dünya', 'Ekonomi', 'Spor', 'Teknoloji', 'Bilim', 'Siyaset', 'Sağlık', 'Kültür'];
  var W = { etki: 30, guncellik: 20, dogrulama: 20, ilgi: 15, ozgunluk: 15 };
  var WL = { etki: 'Toplumsal/ekonomik etki', guncellik: 'Güncellik', dogrulama: 'Bağımsız doğrulama', ilgi: 'Ülke ve okur ilgisi', ozgunluk: 'Haber değeri, özgünlük' };
  var STATUS = { draft: 'Taslak', review: 'İncelemede', published: 'Yayında', rejected: 'Reddedildi' };
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  var todayTR = function () { return new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); };
  var fmt = function (iso) { try { return new Date(iso).toLocaleString('tr-TR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Istanbul' }); } catch (e) { return iso; } };
  var state = { day: todayTR(), filter: 'review', tab: 'queue' };
  function toast(msg, bad) {
    var t = el('div', 'adm-toast' + (bad ? ' bad' : ''), msg); t.setAttribute('role', 'status');
    document.body.appendChild(t); setTimeout(function () { t.remove(); }, 3200);
  }
  function weighted(sc) {
    var tot = 0, ok = false;
    Object.keys(W).forEach(function (k) { var v = Number(sc && sc[k]); if (!isNaN(v)) { tot += v * W[k] / 100; ok = true; } });
    return ok ? Math.round(tot * 100) / 100 : null;
  }

  /* ---------- giriş ---------- */
  function show(id) { ['login', 'denied', 'app'].forEach(function (x) { $('#' + x).hidden = x !== id; }); }
  $('#login-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var email = $('#email').value.trim().toLowerCase(), msg = $('#login-msg');
    if (!email) return;
    msg.textContent = 'Gönderiliyor...';
    sb.auth.signInWithOtp({ email: email, options: { emailRedirectTo: location.origin + location.pathname } }).then(function (r) {
      msg.textContent = r.error ? 'Gönderilemedi: ' + r.error.message : 'Bağlantı gönderildi. E-postanı kontrol et.';
    });
  });
  $('#logout').addEventListener('click', function () { sb.auth.signOut().then(function () { location.reload(); }); });

  function boot(session) {
    if (!session) { show('login'); $('#logout').hidden = true; $('#who').textContent = ''; return; }
    $('#who').textContent = session.user.email; $('#logout').hidden = false;
    sb.rpc('is_admin').then(function (r) {
      if (r.error || !r.data) { show('denied'); return; }
      show('app'); start();
    });
  }
  var started = false;
  sb.auth.onAuthStateChange(function (ev, session) { if (ev === 'SIGNED_IN' || ev === 'INITIAL_SESSION' || ev === 'SIGNED_OUT') boot(session); });

  /* ---------- ayarlar ve sekmeler ---------- */
  function start() {
    if (started) return; started = true;
    $('#day').value = state.day;
    $('#day').addEventListener('change', function () { state.day = $('#day').value || todayTR(); refresh(); });
    sb.from('settings').select('key,value').then(function (r) {
      (r.data || []).forEach(function (s) {
        if (s.key === 'publish_mode') $('#mode').value = s.value;
        if (s.key === 'fallback_publish_hour') $('#fallback').value = String(s.value);
      });
    });
    function saveSetting(key, value) {
      sb.from('settings').upsert({ key: key, value: value, updated_at: new Date().toISOString() }).then(function (r) {
        $('#settings-msg').textContent = r.error ? 'Kaydedilemedi: ' + r.error.message : 'Ayar kaydedildi.';
      });
    }
    $('#mode').addEventListener('change', function () { saveSetting('publish_mode', $('#mode').value); });
    $('#fallback').addEventListener('change', function () { saveSetting('fallback_publish_hour', Number($('#fallback').value)); });
    [].slice.call(document.querySelectorAll('.adm-tabs button')).forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-t');
        [].slice.call(document.querySelectorAll('.adm-tabs button')).forEach(function (x) { x.setAttribute('aria-selected', x === b); });
        ['queue', 'edition', 'feedback', 'perf'].forEach(function (t) { $('#t-' + t).hidden = t !== state.tab; });
        refresh();
      });
    });
    [].slice.call(document.querySelectorAll('.adm-filter button')).forEach(function (b) {
      b.addEventListener('click', function () {
        state.filter = b.getAttribute('data-s');
        [].slice.call(document.querySelectorAll('.adm-filter button')).forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        loadQueue();
      });
    });
    refresh();
  }
  function refresh() {
    counts();
    ({ queue: loadQueue, edition: loadEdition, feedback: loadFeedback, perf: loadPerf })[state.tab]();
  }
  function counts() {
    sb.from('stories').select('id', { count: 'exact', head: true }).eq('status', 'review').eq('lang', 'tr').then(function (r) { $('#n-review').textContent = r.count ? r.count : ''; });
    sb.from('feedback').select('id', { count: 'exact', head: true }).eq('status', 'yeni').then(function (r) { $('#n-feedback').textContent = r.count ? r.count : ''; });
  }

  /* ---------- haber kuyruğu ---------- */
  function loadQueue() {
    var box = $('#queue'); box.innerHTML = '<p class="adm-empty">Yükleniyor...</p>';
    var q = sb.from('stories').select('*').eq('lang', 'tr').order('score', { ascending: false }).limit(200);
    if (state.filter === 'review') q = q.in('status', ['review', 'draft']); else if (state.filter) q = q.eq('status', state.filter);
    if (state.filter !== 'review') q = q.eq('edition_date', state.day);
    q.then(function (r) {
      box.innerHTML = '';
      if (r.error) { box.appendChild(el('p', 'adm-empty', 'Hata: ' + r.error.message)); return; }
      var head = el('p', 'adm-hint', state.filter === 'review'
        ? 'İncelemedeki tüm haberler (tarihten bağımsız). Onaylanan haber Keşfet\'te görünür; baskıya girmesi için Baskı sekmesinden yayımla.'
        : state.day + ' baskısına ait haberler.');
      box.appendChild(head);
      if (!r.data.length) { box.appendChild(el('p', 'adm-empty', state.filter === 'review' ? 'İncelemede bekleyen haber yok.' : 'Bu tarih ve durumda haber yok.')); return; }
      r.data.forEach(function (s) { box.appendChild(storyEditor(s)); });
    });
  }
  function storyEditor(s) {
    var f = el('form', 'adm-story'); f.setAttribute('data-c', s.category);
    var top = el('div', 'adm-story-top');
    var st = el('span', 'adm-status s-' + s.status, STATUS[s.status] || s.status); top.appendChild(st);
    if (s.sensitive) top.appendChild(el('span', 'adm-status s-sens', 'Hassas'));
    top.appendChild(el('span', 'adm-meta', (s.edition_date || '') + ' · puan ' + s.score + (s.published_at ? ' · ' + fmt(s.published_at) : '')));
    f.appendChild(top);

    function field(label, node) { var w = el('label', 'adm-f'); w.appendChild(el('span', null, label)); w.appendChild(node); return w; }
    var cat = el('select'); CATS.forEach(function (c) { var o = el('option', null, c); o.value = c; if (c === s.category) o.selected = true; cat.appendChild(o); });
    var title = el('input'); title.value = s.title; title.required = true;
    var sum = el('textarea'); sum.rows = 4; sum.value = s.summary;
    var why = el('input'); why.value = s.why || ''; why.placeholder = 'İsteğe bağlı: neden önemli?';
    var row = el('div', 'adm-row'); row.appendChild(field('Kategori', cat));
    var sens = el('input'); sens.type = 'checkbox'; sens.checked = s.sensitive;
    var sl = el('label', 'adm-check'); sl.appendChild(sens); sl.appendChild(document.createTextNode(' Hassas (elle onay şart)'));
    row.appendChild(sl);
    f.appendChild(row);
    f.appendChild(field('Başlık', title));
    f.appendChild(field('Özet', sum));
    f.appendChild(field('Neden önemli', why));

    /* kaynaklar */
    var srcBox = el('div', 'adm-srcs'); srcBox.appendChild(el('span', 'adm-label', 'Kaynaklar'));
    var list = el('div');
    function srcRow(x) {
      var r = el('div', 'adm-src');
      var n = el('input'); n.placeholder = 'Kaynak adı'; n.value = (x && x.name) || '';
      var u = el('input'); u.placeholder = 'https://...'; u.type = 'url'; u.value = (x && x.url) || '';
      var open = el('a', 'adm-open', '↗'); open.target = '_blank'; open.rel = 'noopener'; open.href = u.value || '#'; open.setAttribute('aria-label', 'Kaynağı aç');
      u.addEventListener('input', function () { open.href = u.value || '#'; });
      var del = el('button', 'adm-x', '×'); del.type = 'button'; del.setAttribute('aria-label', 'Kaynağı sil');
      del.addEventListener('click', function () { r.remove(); });
      r.appendChild(n); r.appendChild(u); r.appendChild(open); r.appendChild(del); list.appendChild(r);
    }
    (s.sources || []).filter(Boolean).forEach(srcRow);
    srcBox.appendChild(list);
    var add = el('button', 'adm-link', '+ Kaynak ekle'); add.type = 'button'; add.addEventListener('click', function () { srcRow(null); });
    srcBox.appendChild(add);
    var srcCount = (s.sources || []).filter(Boolean).length;
    if (srcCount < 2) srcBox.appendChild(el('p', 'adm-warn', 'Tek kaynak var: eleme kuralı en az iki bağımsız kaynak ya da bir birincil kaynak istiyor.'));
    f.appendChild(srcBox);

    /* puan */
    var sc = el('div', 'adm-scores'); sc.appendChild(el('span', 'adm-label', 'Önem puanı'));
    var inputs = {};
    var total = el('b', 'adm-total');
    function recompute() {
      var o = {}; Object.keys(inputs).forEach(function (k) { if (inputs[k].value !== '') o[k] = Number(inputs[k].value); });
      var w = weighted(o); total.textContent = w == null ? s.score : w;
      return { scores: o, score: w == null ? Number(s.score) : w };
    }
    Object.keys(W).forEach(function (k) {
      var r = el('label', 'adm-score');
      r.appendChild(el('span', null, WL[k] + ' (%' + W[k] + ')'));
      var i = el('input'); i.type = 'number'; i.min = 0; i.max = 100; i.step = 1; i.value = s.scores && s.scores[k] != null ? s.scores[k] : '';
      i.addEventListener('input', recompute); inputs[k] = i; r.appendChild(i); sc.appendChild(r);
    });
    var tr = el('p', 'adm-total-row'); tr.appendChild(document.createTextNode('Toplam: ')); tr.appendChild(total); sc.appendChild(tr);
    recompute();
    f.appendChild(sc);

    var notes = el('input'); notes.value = s.notes || ''; notes.placeholder = 'Editör notu (sitede görünmez)';
    f.appendChild(field('Not', notes));
    if ((s.corrections || []).length) {
      var cl = el('ul', 'adm-corr'); (s.corrections || []).forEach(function (c) { cl.appendChild(el('li', null, fmt(c.at) + ': ' + c.text)); });
      f.appendChild(field('Düzeltme geçmişi', cl));
    }

    var acts = el('div', 'adm-acts');
    function collect() {
      var srcs = [].slice.call(list.children).map(function (r) { var ins = r.querySelectorAll('input'); return { name: ins[0].value.trim(), url: ins[1].value.trim() }; }).filter(function (x) { return x.name && x.url; });
      var sco = recompute();
      return { category: cat.value, title: title.value.trim(), summary: sum.value.trim(), why: why.value.trim() || null, sources: srcs, sensitive: sens.checked, notes: notes.value.trim() || null, scores: sco.scores, score: sco.score };
    }
    function save(extra) {
      var p = Object.assign(collect(), extra || {});
      if (!p.title || !p.summary) { toast('Başlık ve özet boş olamaz.', true); return; }
      var changed = p.title !== s.title || p.summary !== s.summary || (p.why || null) !== (s.why || null) || JSON.stringify(p.sources) !== JSON.stringify(s.sources || []);
      if (s.status === 'published' && changed && !(extra && extra.status)) {
        var note = window.prompt('Yayındaki haber değişiyor. Okura gösterilecek düzeltme notu (ör. "Şüpheli sayısı 632 olarak düzeltildi."):');
        if (!note) { toast('Düzeltme notu olmadan yayındaki haber değiştirilmez.', true); return; }
        p.corrections = (s.corrections || []).concat([{ at: new Date().toISOString(), text: note.trim() }]);
      }
      if (p.status === 'published' && !s.published_at) p.published_at = new Date().toISOString();
      sb.from('stories').update(p).eq('id', s.id).select().single().then(function (r) {
        if (r.error) { toast('Kaydedilemedi: ' + r.error.message, true); return; }
        if (extra && extra.status) sb.from('stories').update({ status: extra.status, published_at: p.published_at || s.published_at || null }).eq('slug', s.slug + '-en').then(function () {});
        toast(extra && extra.status ? STATUS[extra.status] : 'Kaydedildi');
        var nf = storyEditor(r.data); f.replaceWith(nf); counts();
      });
    }
    var bSave = el('button', 'btn btn-ghost btn-sm', 'Kaydet'); bSave.type = 'button'; bSave.addEventListener('click', function () { save(); });
    var bOk = el('button', 'btn btn-sm', s.status === 'published' ? 'Yayında' : 'Onayla ve yayımla'); bOk.type = 'button'; bOk.disabled = s.status === 'published';
    bOk.addEventListener('click', function () { save({ status: 'published' }); });
    var bNo = el('button', 'btn btn-danger btn-sm', s.status === 'rejected' ? 'Reddedildi' : (s.status === 'published' ? 'Yayından kaldır' : 'Reddet')); bNo.type = 'button'; bNo.disabled = s.status === 'rejected';
    bNo.addEventListener('click', function () { if (s.status !== 'published' || window.confirm('Haber yayından kaldırılsın mı?')) save({ status: 'rejected' }); });
    acts.appendChild(bOk); acts.appendChild(bSave); acts.appendChild(bNo);
    f.appendChild(acts);
    f.addEventListener('submit', function (e) { e.preventDefault(); save(); });
    return f;
  }

  /* ---------- baskı ---------- */
  function loadEdition() {
    var box = $('#edition'); box.innerHTML = '<p class="adm-empty">Yükleniyor...</p>';
    Promise.all([
      sb.from('editions').select('*').eq('edition_date', state.day).eq('lang', 'tr').eq('country', 'TR').maybeSingle(),
      sb.from('stories').select('slug,category,title,summary,why,sources,score,status,sensitive').eq('edition_date', state.day).eq('lang', 'tr').neq('status', 'rejected').order('score', { ascending: false })
    ]).then(function (res) {
      var ed = res[0].data, stories = res[1].data || [];
      box.innerHTML = '';
      if (!ed) { box.appendChild(el('p', 'adm-empty', state.day + ' için baskı yok. Sabah görevi çalışınca burada görünür.')); return; }
      var d = ed.data || {};
      var head = el('div', 'adm-ed-head');
      head.appendChild(el('h2', null, d.dateLabel || state.day));
      head.appendChild(el('span', 'adm-status ' + (ed.published ? 's-published' : 's-review'), ed.published ? 'Yayında' : 'Taslak, yayımlanmadı'));
      box.appendChild(head);
      var pending = stories.filter(function (s) { return s.status === 'review' || s.status === 'draft'; }).length;
      var sensitive = stories.filter(function (s) { return s.sensitive && s.status !== 'published'; }).length;
      box.appendChild(el('p', 'adm-hint', 'Türkçe baskı. İngilizce baskı sabah görevinde çevrilir; buradaki düzenlemeler İngilizceye otomatik yansımaz. · ' + stories.length + ' haber · ' + pending + ' incelemede' + (sensitive ? ' · ' + sensitive + ' hassas haber elle onay bekliyor' : '') + ' · ' + (d.quiz || []).length + ' soru'));

      var ol = el('ol', 'adm-ed-list');
      (d.stories || []).forEach(function (s, i) {
        var li = el('li'); li.appendChild(el('b', null, s.title));
        li.appendChild(el('span', null, (s.tags || []).join(' · ') + (s.slug ? '' : ' · (kuyrukta karşılığı yok)')));
        ol.appendChild(li);
      });
      box.appendChild(el('h3', null, 'Ana sayfadaki sıra'));
      box.appendChild(ol);

      var acts = el('div', 'adm-acts');
      var rebuild = el('button', 'btn btn-ghost btn-sm', 'Kuyruktan yeniden oluştur'); rebuild.type = 'button';
      rebuild.title = 'Ana sayfadaki 8 haberi ve kategori listelerini, kuyruktaki güncel başlık, özet ve puanlara göre yeniden kurar. Hızlı başlıklar, günün sayısı, kısa haberler ve sorular korunur.';
      rebuild.addEventListener('click', function () {
        var nd = rebuildEdition(d, stories);
        sb.from('editions').update({ data: nd, updated_at: new Date().toISOString() }).eq('edition_date', state.day).eq('lang', 'tr').eq('country', 'TR').then(function (r) {
          if (r.error) toast('Oluşturulamadı: ' + r.error.message, true); else { toast('Baskı kuyruktan yeniden oluşturuldu'); loadEdition(); }
        });
      });
      var pub = el('button', 'btn btn-sm', ed.published ? 'İncelemedekileri de yayımla' : 'Baskıyı yayımla'); pub.type = 'button';
      pub.addEventListener('click', function () {
        if (!window.confirm(state.day + ' baskısı ve incelemedeki haberleri yayımlansın mı?')) return;
        sb.rpc('publish_edition', { p_date: state.day, p_include_sensitive: true }).then(function (r) {
          if (r.error) toast('Yayımlanamadı: ' + r.error.message, true); else { toast(r.data + ' haber yayımlandı'); counts(); loadEdition(); }
        });
      });
      var unpub = el('button', 'btn btn-danger btn-sm', 'Baskıyı geri çek'); unpub.type = 'button'; unpub.hidden = !ed.published;
      unpub.addEventListener('click', function () {
        if (!window.confirm('Baskı geri çekilirse site bir önceki yayındaki baskıyı gösterir. Devam edilsin mi?')) return;
        sb.from('editions').update({ published: false }).eq('edition_date', state.day).then(function (r) { if (r.error) toast(r.error.message, true); else { toast('Baskı geri çekildi'); loadEdition(); } });
      });
      acts.appendChild(pub); acts.appendChild(rebuild); acts.appendChild(unpub);
      box.appendChild(acts);

      var det = el('details', 'adm-json');
      det.appendChild(el('summary', null, 'Gelişmiş: baskı verisini düzenle (hızlı başlıklar, günün sayısı, sorular)'));
      var ta = el('textarea'); ta.rows = 22; ta.spellcheck = false; ta.value = JSON.stringify(d, null, 2);
      var sv = el('button', 'btn btn-ghost btn-sm', 'JSON\'u kaydet'); sv.type = 'button';
      sv.addEventListener('click', function () {
        var nd; try { nd = JSON.parse(ta.value); } catch (e) { toast('Geçersiz JSON: ' + e.message, true); return; }
        if (!Array.isArray(nd.stories) || !nd.stories.length) { toast('stories dizisi boş olamaz.', true); return; }
        sb.from('editions').update({ data: nd, updated_at: new Date().toISOString() }).eq('edition_date', state.day).eq('lang', 'tr').eq('country', 'TR').then(function (r) { if (r.error) toast(r.error.message, true); else { toast('Kaydedildi'); loadEdition(); } });
      });
      det.appendChild(ta); det.appendChild(sv);
      box.appendChild(det);
    });
  }
  function rebuildEdition(d, stories) {
    var nd = JSON.parse(JSON.stringify(d));
    var live = stories.filter(function (s) { return s.status !== 'rejected'; });
    var top = live.slice(0, 8);
    nd.stories = top.map(function (s, i) {
      var o = { slug: s.slug, tags: (i === 0 ? ['Manşet'] : []).concat([s.category]), title: s.title, summary: s.summary, sources: s.sources || [] };
      if (s.why) o.why = s.why;
      var old = (d.stories || []).filter(function (x) { return x.slug === s.slug; })[0];
      if (old && old.note) o.note = old.note;
      return o;
    });
    var rest = live.slice(8), groups = {};
    rest.forEach(function (s) { (groups[s.category] = groups[s.category] || []).push({ slug: s.slug, title: s.title, text: s.summary, source: (s.sources || [])[0] || null }); });
    nd.categories = CATS.filter(function (c) { return groups[c]; }).map(function (c) { return { name: c, items: groups[c] }; });
    return nd;
  }

  /* ---------- geri bildirim ---------- */
  var FBK = { hata: 'Haberde hata', kaynak: 'Kaynak sorunu', oneri: 'Öneri', diger: 'Diğer' };
  var FBS = { yeni: 'Yeni', incelendi: 'İncelendi', duzeltildi: 'Düzeltildi', reddedildi: 'Reddedildi' };
  function loadFeedback() {
    var box = $('#feedback'); box.innerHTML = '<p class="adm-empty">Yükleniyor...</p>';
    sb.from('feedback').select('*').order('created_at', { ascending: false }).limit(100).then(function (r) {
      box.innerHTML = '';
      if (r.error) { box.appendChild(el('p', 'adm-empty', r.error.message)); return; }
      if (!r.data.length) { box.appendChild(el('p', 'adm-empty', 'Henüz geri bildirim yok.')); return; }
      r.data.forEach(function (f) {
        var c = el('div', 'adm-fb' + (f.status === 'yeni' ? ' is-new' : ''));
        var t = el('div', 'adm-story-top');
        t.appendChild(el('span', 'adm-status s-review', FBK[f.kind] || f.kind));
        t.appendChild(el('span', 'adm-meta', fmt(f.created_at) + (f.page ? ' · ' + f.page : '')));
        c.appendChild(t);
        c.appendChild(el('p', 'adm-fb-msg', f.message));
        var sel = el('select'); sel.setAttribute('aria-label', 'Durum');
        Object.keys(FBS).forEach(function (k) { var o = el('option', null, FBS[k]); o.value = k; if (k === f.status) o.selected = true; sel.appendChild(o); });
        sel.addEventListener('change', function () {
          sb.from('feedback').update({ status: sel.value }).eq('id', f.id).then(function (x) { if (x.error) toast(x.error.message, true); else { toast('Durum güncellendi'); c.classList.toggle('is-new', sel.value === 'yeni'); counts(); } });
        });
        c.appendChild(sel);
        box.appendChild(c);
      });
    });
  }

  /* ---------- performans ---------- */
  function loadPerf() {
    var box = $('#perf'); box.innerHTML = '<p class="adm-empty">Yükleniyor...</p>';
    var since = new Date(Date.now() + 3 * 3600e3 - 6 * 864e5).toISOString().slice(0, 10);
    Promise.all([
      sb.from('story_stats').select('slug,day,views,clicks').gte('day', since),
      sb.from('feedback').select('kind,status').gte('created_at', since)
    ]).then(function (res) {
      var stats = res[0].data || [], fb = res[1].data || [];
      var by = {}, tv = 0, tc = 0;
      stats.forEach(function (s) { var o = by[s.slug] = by[s.slug] || { v: 0, c: 0 }; o.v += s.views; o.c += s.clicks; tv += s.views; tc += s.clicks; });
      var slugs = Object.keys(by).sort(function (a, b) { return by[b].v - by[a].v; }).slice(0, 25);
      var fbCount = function (k) { return fb.filter(function (x) { return x.kind === k; }).length; };
      box.innerHTML = '';
      var tiles = el('div', 'adm-tiles');
      [['Okunma', tv], ['Kaynak tıklaması', tc], ['Tıklama oranı', tv ? '%' + Math.round(1000 * tc / tv) / 10 : '–'], ['Hata bildirimi', fbCount('hata')], ['Kaynak hatası', fbCount('kaynak')], ['Tüm geri bildirim', fb.length]].forEach(function (t) {
        var d = el('div', 'adm-tile'); d.appendChild(el('span', null, t[0])); d.appendChild(el('b', null, String(t[1]))); tiles.appendChild(d);
      });
      box.appendChild(el('p', 'adm-hint', 'Son 7 gün (' + since + ' sonrası). Sayaçlar kişisel veri tutmaz: yalnızca haber başına günlük okunma ve kaynak tıklaması sayılır.'));
      box.appendChild(tiles);
      if (!slugs.length) { box.appendChild(el('p', 'adm-empty', 'Henüz ölçüm yok. Sayaçlar bugünden itibaren dolacak.')); return; }
      sb.from('stories').select('slug,title,category').in('slug', slugs).then(function (r) {
        var t = {}; (r.data || []).forEach(function (s) { t[s.slug] = s; });
        var tbl = el('table', 'adm-tbl'); var th = el('thead'); var hr = el('tr');
        ['Haber', 'Kategori', 'Okunma', 'Tıklama', 'Oran'].forEach(function (h) { var x = el('th', null, h); x.scope = 'col'; hr.appendChild(x); });
        th.appendChild(hr); tbl.appendChild(th);
        var tb = el('tbody');
        slugs.forEach(function (sl) {
          var tr = el('tr'), s = t[sl] || { title: sl, category: '' }, o = by[sl];
          tr.appendChild(el('td', null, s.title)); tr.appendChild(el('td', null, s.category));
          tr.appendChild(el('td', 'num', String(o.v))); tr.appendChild(el('td', 'num', String(o.c)));
          tr.appendChild(el('td', 'num', o.v ? '%' + Math.round(1000 * o.c / o.v) / 10 : '–'));
          tb.appendChild(tr);
        });
        tbl.appendChild(tb);
        var wrap = el('div', 'adm-tbl-wrap'); wrap.appendChild(tbl); box.appendChild(wrap);
      });
    });
  }
})();
