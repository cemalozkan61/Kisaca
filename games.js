/* Kısaca: Günün Oyunları
   Her gün iki sabit oyun (Günün İşlemi, Gündem Testi) ve haftanın gününe göre değişen bir bonus. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  var TZ = 3 * 3600e3, DAY = 864e5;
  var today = function () { return new Date(Date.now() + TZ).toISOString().slice(0, 10); };
  var weekday = function (d) { return new Date(d + 'T12:00:00Z').getUTCDay(); }; /* 0 = Pazar */
  var dayIndex = function (d) { return Math.round(Date.parse(d + 'T00:00:00Z') / DAY); };
  var store = {
    get: function (k) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* saklama kapalı */ } }
  };
  var STAR = function (n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); };
  var norm = function (s) { return String(s).toLocaleUpperCase('tr-TR').replace(/[^A-ZÇĞİÖŞÜ0-9]/g, ''); };
  var fmt = function (n) { return Number(n).toLocaleString(window.LANG === 'en' ? 'en-GB' : 'tr-TR'); };
  var OL = function (x) { return window.LANG === 'en' && x[2] ? x[2] : x[0]; };

  /* ---------- bonus içerik bankası (her gün kendiliğinden döner) ---------- */
  var ORDERS = [
    { e: [['İlk iPhone tanıtıldı', 2007, 'The first iPhone is unveiled'], ['Curiosity Mars\'a indi', 2012, 'Curiosity lands on Mars'], ['James Webb Teleskobu fırlatıldı', 2021, 'The James Webb Telescope launches']] },
    { e: [['İstanbul\'un fethi', 1453, 'The Ottoman conquest of Constantinople'], ['Kolomb Amerika kıyılarına ulaştı', 1492, 'Columbus reaches the Americas'], ['Fransız Devrimi', 1789, 'The French Revolution']] },
    { e: [['TBMM açıldı', 1920, 'Türkiye\'s Grand National Assembly opens'], ['Cumhuriyet ilan edildi', 1923, 'The Republic of Türkiye is proclaimed'], ['Kadınlar milletvekili seçme ve seçilme hakkı kazandı', 1934, 'Women in Türkiye win the right to vote and stand in national elections']] },
    { e: [['İnsan Ay\'a ayak bastı', 1969, 'Humans walk on the Moon'], ['Berlin Duvarı yıkıldı', 1989, 'The Berlin Wall falls'], ['İlk web sitesi yayına girdi', 1991, 'The first website goes live']] },
    { e: [['Newton\'un Principia\'sı yayımlandı', 1687, 'Newton\'s Principia is published'], ['Darwin\'in Türlerin Kökeni yayımlandı', 1859, 'Darwin\'s On the Origin of Species is published'], ['Einstein özel göreliliği yayımladı', 1905, 'Einstein publishes special relativity']] },
    { e: [['Titanik battı', 1912, 'The Titanic sinks'], ['Birinci Dünya Savaşı başladı', 1914, 'The First World War begins'], ['Lozan Antlaşması imzalandı', 1923, 'The Treaty of Lausanne is signed']] },
    { e: [['Sputnik 1 fırlatıldı', 1957, 'Sputnik 1 is launched'], ['Yuri Gagarin uzaya çıktı', 1961, 'Yuri Gagarin goes to space'], ['Apollo 11 Ay\'a indi', 1969, 'Apollo 11 lands on the Moon']] },
    { e: [['Euro banknotları tedavüle girdi', 2002, 'Euro banknotes enter circulation'], ['Facebook kuruldu', 2004, 'Facebook is founded'], ['YouTube kuruldu', 2005, 'YouTube is founded']] },
    { e: [['Boğaziçi Köprüsü açıldı', 1973, 'Istanbul\'s first Bosphorus Bridge opens'], ['Fatih Sultan Mehmet Köprüsü açıldı', 1988, 'The Fatih Sultan Mehmet Bridge opens'], ['Marmaray hizmete girdi', 2013, 'The Marmaray rail tunnel opens']] },
    { e: [['Türkiye NATO\'ya katıldı', 1952, 'Türkiye joins NATO'], ['TRT televizyon yayınına başladı', 1968, 'TRT starts television broadcasts'], ['İlk Türk astronot uzaya gitti', 2024, 'The first Turkish astronaut goes to space']] }
  ];
  var GUESSES = [
    { q: 'Dünya ile Ay arası ortalama kaç kilometre?', a: 384400, u: 'km', i: 'Işık bu yolu yaklaşık 1,3 saniyede alır.', en: ['What is the average distance between the Earth and the Moon in kilometres?', 'km', 'Light covers it in about 1.3 seconds.'] },
    { q: 'Everest Dağı kaç metre yüksekliğinde?', a: 8849, u: 'm', i: 'Bu değer 2020\'de Çin ve Nepal\'in ortak ölçümüyle açıklandı.', en: ['How high is Mount Everest in metres?', 'm', 'The figure was announced in 2020 after a joint China-Nepal survey.'] },
    { q: 'Ağrı Dağı kaç metre yüksekliğinde?', a: 5137, u: 'm', i: 'Türkiye\'nin en yüksek dağıdır.', en: ['How high is Mount Ararat (Ağrı Dağı) in metres?', 'm', 'It is Türkiye\'s highest mountain.'] },
    { q: 'Yetişkin bir insanın iskeletinde kaç kemik vardır?', a: 206, u: 'kemik', i: 'Yeni doğan bebeklerde bu sayı daha fazladır; bazı kemikler zamanla kaynaşır.', en: ['How many bones are in an adult human skeleton?', 'bones', 'Newborns have more; some bones fuse over time.'] },
    { q: 'Dünya\'nın ekvator çevresi yaklaşık kaç kilometre?', a: 40075, u: 'km', i: 'Kutuplardan geçen çevre biraz daha kısadır; Dünya tam bir küre değildir.', en: ['Roughly how long is the Earth\'s circumference at the equator in kilometres?', 'km', 'The pole-to-pole circumference is slightly shorter; the Earth is not a perfect sphere.'] },
    { q: '365 günlük bir yılda kaç saat vardır?', a: 8760, u: 'saat', i: 'Artık yıllarda 24 saat daha eklenir: 8.784.', en: ['How many hours are in a 365-day year?', 'hours', 'Leap years add 24 more: 8,784.'] },
    { q: 'Kızılırmak kaç kilometre uzunluğundadır?', a: 1355, u: 'km', i: 'Tamamı Türkiye sınırları içinde kalan en uzun nehirdir.', en: ['How long is the Kızılırmak river in kilometres?', 'km', 'It is the longest river flowing entirely within Türkiye.'] },
    { q: 'Işık bir saniyede yaklaşık kaç kilometre yol alır?', a: 299792, u: 'km', i: 'Güneş\'ten çıkan ışık Dünya\'ya yaklaşık 8 dakika 20 saniyede ulaşır.', en: ['About how many kilometres does light travel in one second?', 'km', 'Sunlight reaches the Earth in about 8 minutes 20 seconds.'] },
    { q: 'Türkiye\'de kaç il var?', a: 81, u: 'il', i: 'Son iller Kilis, Osmaniye ve Düzce 1990\'larda kuruldu.', en: ['How many provinces does Türkiye have?', 'provinces', 'The newest, Kilis, Osmaniye and Düzce, were created in the 1990s.'] },
    { q: 'Bir satranç tahtasında kaç kare vardır?', a: 64, u: 'kare', i: '8 sıra ve 8 sütundan oluşur.', en: ['How many squares are on a chessboard?', 'squares', 'It has 8 rows and 8 columns.'] }
  ];
  var PAIRS = [
    { n: 'Uzay', s: ['🪐', '🌍', '🌙', '☀️', '☄️', '🚀'] },
    { n: 'Ulaşım', s: ['🚗', '🚲', '✈️', '🚢', '🚆', '🛵'] },
    { n: 'Meyveler', s: ['🍎', '🍐', '🍇', '🍋', '🍉', '🍒'] },
    { n: 'Hayvanlar', s: ['🐱', '🐶', '🦊', '🐻', '🐼', '🦉'] },
    { n: 'Spor', s: ['⚽', '🏀', '🎾', '🏐', '🏈', '⚾'] }
  ];
  /* haftanın günü → bonus oyun (Haritada Bul ve Görsel Dedektif hazır olunca yerlerine geçecek) */
  var BONUS = { 1: 'sira', 2: 'tahmin', 3: 'esini', 4: 'sira', 5: 'tahmin', 6: 'esini', 0: 'sira' };
  var BONUS_NAME = { sira: T('Önce Hangisi?'), tahmin: T('En Yakın Tahmin'), esini: T('Eşini Bul') };
  var DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'].map(function (d) { return T(d); });
  function pick(list, d, salt) { return list[(dayIndex(d) * 7 + salt) % list.length]; }
  function shuffled(arr, seed) {
    var a = arr.slice(), s = seed >>> 0;
    for (var i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) >>> 0; var j = s % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  var D = today();
  var KEY = function (g) { return 'kisaca:' + g + ':' + D; };

  /* ---------- sekmeler ve "bugün x/3" ---------- */
  var tabs = [].slice.call(document.querySelectorAll('.gtab'));
  var bonusType = BONUS[weekday(D)];
  $('#gt-bonus-name').textContent = BONUS_NAME[bonusType];
  $('#pc-bonus').textContent = BONUS_NAME[bonusType];
  function show(g) {
    tabs.forEach(function (t) { var on = t.getAttribute('data-g') === g; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    ['islem', 'test', 'bonus'].forEach(function (x) { $('#g-' + x).hidden = x !== g; });
  }
  tabs.forEach(function (t) {
    t.addEventListener('click', function () { show(t.getAttribute('data-g')); });
    t.addEventListener('keydown', function (e) {
      var i = tabs.indexOf(t);
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { var n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); }
    });
  });
  [].slice.call(document.querySelectorAll('[data-open]')).forEach(function (a) {
    a.addEventListener('click', function () { show(a.getAttribute('data-open')); });
  });
  function isDone(g) {
    if (g === 'islem') { var s = store.get('kisaca:islem:' + D); return !!(s && s.done); }
        var r = store.get(KEY(g)); return !!(r && r.done);
  }
  function refreshDone() {
    var n = 0;
    ['islem', 'test', 'bonus'].forEach(function (g) {
      var d = isDone(g); if (d) n++;
      var t = $('.gtab[data-g="' + g + '"]'); if (t) t.classList.toggle('done', d);
      var p = $('.pc-list [data-open="' + g + '"]'); if (p) p.classList.toggle('done', d);
    });
    $('#g-count').textContent = n + '/3';
    $('#pc-count').textContent = n === 3 ? T('Bugünlük hepsi tamam') : T('{n}/3 tamamlandı', { n: n });
  }
  document.addEventListener('kisaca:done', refreshDone);
  function done(g, rec) { rec.done = true; store.set(KEY(g), rec); refreshDone(); }

  function resultBox(stars, head, line, extra, share) {
    var b = el('div', 'gres');
    if (stars != null) b.appendChild(el('p', 'gstars', STAR(stars)));
    b.appendChild(el('h3', null, head));
    if (line) b.appendChild(el('p', null, line));
    if (extra) b.appendChild(extra);
    if (share) {
      var sb = el('button', 'btn', T('Sonucu paylaş')); sb.type = 'button';
      sb.addEventListener('click', function () {
        var txt = share + '\n' + location.origin;
        if (navigator.share) navigator.share({ text: txt }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { sb.textContent = T('Kopyalandı'); });
      });
      b.appendChild(sb);
    }
    var n = el('p', 'gnext', T('Yeni oyunlar gece 00.00\'da (TSİ).'));
    b.appendChild(n);
    if (window.KISACA_ADS && window.KISACA_ADS.on && window.KISACA_ADS.mount) b.appendChild(window.KISACA_ADS.mount('oyun-sonuc'));
    return b;
  }

  /* ---------- Günün 5 Sorusu ---------- */
  var CATS5 = ['Dünya', 'Ekonomi', 'Spor', 'Teknoloji', 'Bilim ve Kültür'];
  function fiveFor(d) {
    var data = window.KISACA_DATA || {}, bank = (window.LANG === 'en' && window.KISACA_BANK_EN) || window.KISACA_BANK || {};
    var fresh = data.date && dayIndex(d) - dayIndex(data.date) <= 1;
    var news = fresh ? (data.quiz || []) : [];
    return CATS5.map(function (c, ci) {
      var n = news.filter(function (q) { return q.cat === c; })[0];
      if (n) return Object.assign({ cat: c, news: true }, n);
      var list = bank[c] || [];
      if (!list.length) return null;
      return Object.assign({ cat: c, news: false }, list[(dayIndex(d) * 3 + ci * 5) % list.length]);
    }).filter(Boolean);
  }
  function renderTest() {
    var box = $('#test-body'); box.innerHTML = '';
    var Q = fiveFor(D);
    var key = KEY('test');
    var rec = store.get(key) || { picks: [], done: false };
    box.appendChild(el('p', 'gintro', T('Beş kategoriden birer soru. Haber etiketli sorunun cevabı yukarıdaki haberlerde.')));
    var dots = el('ol', 'qdots'); dots.setAttribute('aria-label', T('İlerleme'));
    Q.forEach(function (q, i) { var p = rec.picks[i]; var li = el('li', p == null ? '' : p === q.answer ? 'ok' : 'bad'); li.title = q.cat; dots.appendChild(li); });
    box.appendChild(dots);
    var cur = Q.findIndex(function (_, i) { return rec.picks[i] == null; });
    Q.forEach(function (q, qi) {
      var picked = rec.picks[qi];
      if (picked == null && qi !== cur) return;
      var card = el('div', 'qcard');
      var meta = el('p', 'qno');
      var ch = el('span', 'chip', T(q.cat)); ch.setAttribute('data-c', q.cat === 'Bilim ve Kültür' ? 'Bilim ve Teknoloji' : q.cat === 'Teknoloji' ? 'Teknoloji' : q.cat);
      meta.appendChild(document.createTextNode((qi + 1) + '/' + Q.length + '  '));
      meta.appendChild(ch);
      if (q.news) meta.appendChild(el('span', 'qtag', T('Haber')));
      card.appendChild(meta);
      card.appendChild(el('h3', null, q.q));
      var opts = el('div', 'qopts');
      q.options.forEach(function (o, oi) {
        var b = el('button', 'qopt', o); b.type = 'button';
        if (picked != null) { b.disabled = true; if (oi === q.answer) b.classList.add('ok'); else if (oi === picked) b.classList.add('bad'); }
        b.addEventListener('click', function () {
          if (rec.picks[qi] != null) return;
          rec.picks[qi] = oi;
          if (Q.every(function (_, i) { return rec.picks[i] != null; })) { rec.done = true; rec.score = Q.filter(function (x, i) { return rec.picks[i] === x.answer; }).length; done('test', rec); }
          else store.set(key, rec);
          renderTest();
          var next = box.querySelector('.qcard:last-of-type .qopt:not(:disabled)'); if (next) next.focus({ preventScroll: true });
        });
        opts.appendChild(b);
      });
      card.appendChild(opts);
      if (picked != null) card.appendChild(el('p', 'qexp', (picked === q.answer ? T('Doğru. ') : T('Yanlış. ')) + q.explain));
      box.appendChild(card);
    });
    if (rec.done) {
      var right = Q.filter(function (q, i) { return rec.picks[i] === q.answer; }).length;
      var st = right === 5 ? 3 : right >= 4 ? 2 : right >= 2 ? 1 : 0;
      box.appendChild(resultBox(st, T('{n}/5 doğru', { n: right }), right === 5 ? T('Tam puan. Yarın yeni beş soru var.') : T('Yarın beş yeni soru gelecek.'), null, 'Kısaca · ' + T('Günün 5 Sorusu') + ' ' + Q.map(function (q, i) { return rec.picks[i] === q.answer ? '🟩' : '🟥'; }).join('') + ' ' + right + '/5'));
    }
  }

  /* ---------- Bonus: Önce Hangisi? ---------- */
  function renderSira(box) {
    var P = pick(ORDERS, D, 2);
    var rec = store.get(KEY('bonus')) || { order: shuffled([0, 1, 2], dayIndex(D) + 7).join(''), done: false };
    if (rec.order === '012' && !rec.done) rec.order = '201';
    var order = rec.order.split('').map(Number);
    box.appendChild(el('p', 'gintro', T('Olayları eskiden yeniye sırala. Okları kullan, sonra kontrol et.')));
    var ol = el('ol', 'order');
    order.forEach(function (ix, pos) {
      var li = el('li');
      var t = el('span', 'otext', OL(P.e[ix]));
      li.appendChild(t);
      if (rec.done) {
        li.appendChild(el('span', 'oyear', String(P.e[ix][1])));
        li.classList.add(pos === ix ? 'ok' : 'bad');
      } else {
        var mv = el('span', 'omove');
        [['↑', -1, T('Yukarı taşı')], ['↓', 1, T('Aşağı taşı')]].forEach(function (m) {
          var b = el('button', null, m[0]); b.type = 'button'; b.setAttribute('aria-label', OL(P.e[ix]) + ': ' + m[2]);
          var to = pos + m[1]; b.disabled = to < 0 || to > 2;
          b.addEventListener('click', function () { var o = order.slice(); var tmp = o[pos]; o[pos] = o[to]; o[to] = tmp; rec.order = o.join(''); store.set(KEY('bonus'), rec); renderBonus(); });
          mv.appendChild(b);
        });
        li.appendChild(mv);
      }
      ol.appendChild(li);
    });
    box.appendChild(ol);
    if (!rec.done) {
      var b = el('button', 'btn', T('Kontrol et')); b.type = 'button';
      b.addEventListener('click', function () { rec.done = true; done('bonus', rec); renderBonus(); });
      box.appendChild(b);
    } else {
      var right = order.filter(function (ix, pos) { return ix === pos; }).length;
      box.appendChild(resultBox(right, right === 3 ? T('Sıralama doğru') : T('{n}/3 yerinde', { n: right }), T('Doğru sıra: ') + P.e.map(function (x) { return OL(x) + ' (' + x[1] + ')'; }).join(' → ')));
    }
  }

  /* ---------- Bonus: En Yakın Tahmin ---------- */
  function renderTahmin(box) {
    var P = pick(GUESSES, D, 3);
    if (window.LANG === 'en' && P.en) P = { q: P.en[0], a: P.a, u: P.en[1], i: P.en[2] };
    var rec = store.get(KEY('bonus')) || { g: null, done: false };
    box.appendChild(el('p', 'gintro', T('Tek tahmin hakkın var. Puan, doğru değere ne kadar yaklaştığına göre.')));
    box.appendChild(el('h3', 'gq', P.q));
    if (!rec.done) {
      var f = el('form', 'gform');
      var inp = el('input'); inp.type = 'text'; inp.inputMode = 'numeric'; inp.autocomplete = 'off'; inp.placeholder = T('Sayı yaz ({u})', { u: P.u }); inp.setAttribute('aria-label', T('Tahminin, {u}', { u: P.u }));
      inp.addEventListener('input', function () { var raw = inp.value.replace(/\D/g, ''); inp.value = raw ? fmt(raw) : ''; });
      var b = el('button', 'btn', T('Tahmin et')); b.type = 'submit';
      f.appendChild(inp); f.appendChild(b);
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var g = Number(inp.value.replace(/\D/g, '')); if (!inp.value || isNaN(g)) return;
        rec.g = g; rec.done = true; done('bonus', rec); renderBonus();
      });
      box.appendChild(f);
    } else {
      var err = Math.abs(rec.g - P.a) / P.a;
      var stars = err <= 0.02 ? 3 : err <= 0.1 ? 2 : err <= 0.25 ? 1 : 0;
      var pct = Math.round(err * 1000) / 10;
      var bar = el('div', 'gbar');
      var fill = el('span'); fill.style.width = Math.max(4, 100 - Math.min(100, err * 100)) + '%'; bar.appendChild(fill);
      box.appendChild(resultBox(stars, T('Doğru cevap: {a} {u}', { a: fmt(P.a), u: P.u }), T('Senin tahminin {g} {u}, fark %{p}. ', { g: fmt(rec.g), u: P.u, p: window.LANG === 'en' ? String(pct) : String(pct).replace('.', ',') }) + P.i, bar));
    }
  }

  /* ---------- Bonus: Eşini Bul ---------- */
  function renderEsini(box) {
    var P = pick(PAIRS, D, 4);
    var rec = store.get(KEY('bonus')) || { deck: shuffled(P.s.concat(P.s), dayIndex(D) + 3), found: [], moves: 0, done: false };
    var open = [];
    box.appendChild(el('p', 'gintro', T('Tema: {n}. 12 kartı açarak 6 çifti eşleştir.', { n: T(P.n) })));
    var info = el('p', 'gmsg', T('Hamle: {n}', { n: rec.moves }));
    var grid = el('div', 'memo');
    rec.deck.forEach(function (s, i) {
      var b = el('button', 'mcard'); b.type = 'button';
      var up = rec.found.indexOf(i) !== -1;
      b.setAttribute('aria-label', up ? s : T('Kapalı kart {n}', { n: i + 1 }));
      b.innerHTML = '<span>' + (up ? s : '') + '</span>';
      if (up) { b.classList.add('up', 'got'); b.disabled = true; }
      b.addEventListener('click', function () {
        if (rec.done || open.length === 2 || open.indexOf(i) !== -1 || rec.found.indexOf(i) !== -1) return;
        open.push(i); b.classList.add('up'); b.firstChild.textContent = s; b.setAttribute('aria-label', s);
        if (open.length === 2) {
          rec.moves += 1; info.textContent = T('Hamle: {n}', { n: rec.moves });
          var a = open[0], c = open[1];
          if (rec.deck[a] === rec.deck[c]) {
            rec.found.push(a, c); open = [];
            if (rec.found.length === 12) { rec.done = true; done('bonus', rec); setTimeout(renderBonus, 450); return; }
            store.set(KEY('bonus'), rec); setTimeout(renderBonus, 250);
          } else {
            store.set(KEY('bonus'), rec);
            setTimeout(function () { open = []; renderBonus(); }, 800);
          }
        }
      });
      grid.appendChild(b);
    });
    box.appendChild(grid);
    if (rec.done) {
      var stars = rec.moves <= 9 ? 3 : rec.moves <= 13 ? 2 : 1;
      box.appendChild(resultBox(stars, T('{n} hamlede bitirdin', { n: rec.moves }), T('En az 6 hamlede bitebilir.')));
    } else box.appendChild(info);
  }

  function renderBonus() {
    var box = $('#bonus-body'); box.innerHTML = '';
    ({ sira: renderSira, tahmin: renderTahmin, esini: renderEsini })[bonusType](box);
  }

  /* haftalık bonus takvimi */
  var wk = $('#g-week');
  if (wk) [1, 2, 3, 4, 5, 6, 0].forEach(function (d) {
    var li = el('li', d === weekday(D) ? 'on' : '');
    li.appendChild(el('b', null, DAYS[d])); li.appendChild(el('span', null, BONUS_NAME[BONUS[d]]));
    wk.appendChild(li);
  });

  renderTest(); renderBonus(); refreshDone();
  document.addEventListener('kisaca:data', function () { renderTest(); refreshDone(); });
})();
