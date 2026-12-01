/* Kısaca · dil, ülke ve çeviri katmanı.
   Adres yapısı: / = Türkçe, /en/ = English. Dil ile ülke ayrı ayarlanır (ör. Türkiye haberleri İngilizce).
   Arayüz metinleri Türkçe yazılır; T('Türkçe metin') İngilizce karşılığını döndürür. */
(function () {
  'use strict';
  var KEY = 'kisaca:prefs';
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function write(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  var prefs = read();
  var path = location.pathname;
  /* uygulama (Capacitor) içinde adres yönlendirmesi yok; dil tercihten okunur */
  var http = /^https?:$/.test(location.protocol) && location.hostname !== 'localhost' && !window.Capacitor;
  window.KISACA_ROUTED = http;
  var inEn = /^\/en(\/|$)/.test(path);
  var lang = inEn ? 'en' : (http ? 'tr' : (prefs.lang || 'tr'));
  /* Kullanıcı İngilizce seçmişse ve Türkçe adresteyse İngilizce adrese taşı (yalnızca açıkça seçildiyse) */
  if (http && !inEn && prefs.lang === 'en' && !/[?&]lang=tr\b/.test(location.search) && !/\/admin\.html$/.test(path)) {
    location.replace('/en' + (path === '/' ? '/' : path) + location.search + location.hash);
  }
  document.documentElement.lang = lang;
  window.LANG = lang;
  window.KISACA_PREFS = {
    get: function () { return read(); },
    set: function (p) { var c = read(); Object.keys(p).forEach(function (k) { c[k] = p[k]; }); write(c); return c; },
    country: function () { return read().country || 'TR'; },
    /* aynı sayfanın diğer dildeki adresi */
    urlFor: function (l) {
      var p = location.pathname.replace(/^\/en(\/|$)/, '/');
      return (l === 'en' ? '/en' + (p === '/' ? '/' : p) : p) + location.hash;
    }
  };

  var EN = {
    /* genel */
    'İçeriğe geç': 'Skip to content', 'Bölümler': 'Sections', 'Haberler': 'News', 'Keşfet': 'Explore', 'Oyunlar': 'Games', 'Oyna': 'Play',
    'Kısa kısa': 'In brief', 'Bugün': 'Today', 'Uygulama menüsü': 'App menu', 'Reklam': 'Advertisement',
    'Kısaca ana sayfa': 'Kısaca home', 'Kaynak': 'Source', 'Kaynak: ': 'Source: ', 'Haberin tamamı': 'Full story',
    'Günün manşeti': 'Top story', 'Üç satırda bugün': 'Today in three lines', 'Günün İlk Haberleri': 'Today\'s top stories',
    'Her biri birkaç cümle, altında kaynağı. Yorum yok.': 'A few sentences each, with the source underneath. No opinion.',
    'Haberler yapay zekâ yardımıyla özetlenir, her haberin kaynağı altında yer alır.': 'Stories are summarised with the help of AI; each one links to its source.',
    'Haberleri nasıl seçiyoruz?': 'How we choose the news',
    'Tek cümlede kalan gelişmeler, günün sayısı ve X\'te konuşulanlar.': 'One-line updates, the number of the day and what X is talking about.',
    'Tek cümlede': 'In one line', 'Günün sayısı': 'Number of the day', 'X gündemi': 'Trending on X',
    'X\'in resmi bağlantısı kurulunca Türkiye gündemi burada saatlik güncellenecek.': 'Once the official X connection is live, Türkiye\'s trends will update here hourly.',
    'Kategorilere göre': 'By category', 'Kısa özetin dışında kalan diğer haberler, konularına göre.': 'More stories beyond the briefing, by topic.',
    'Kategoriler': 'Categories', 'Tüm haberleri Keşfet\'te gör': 'See all stories in Explore',
    'Kısaca, günün önemli haberlerini farklı kaynaklardan derleyip kısaltır; her haberin altındaki bağlantı asıl kaynağa gider. Yeni baskı her sabah 06.30\'da, yeni işlem her gece 00.00\'da (TSİ).':
      'Kısaca gathers the day\'s important news from different sources and keeps it short; the link under each story goes to the original source. A new edition every morning at 06:30, new puzzles every night at 00:00 (Türkiye time).',
    '{n}/{t} okundu': '{n}/{t} read', 'haber': 'stories', '{n} haber': '{n} stories',
    /* kategoriler ve etiketler */
    'Gündem': 'National', 'Dünya': 'World', 'Ekonomi': 'Business', 'Spor': 'Sports', 'Teknoloji': 'Technology', 'Bilim': 'Science',
    'Siyaset': 'Politics', 'Sağlık': 'Health', 'Kültür': 'Culture', 'Bilim ve Kültür': 'Science & Culture', 'Bilim ve Teknoloji': 'Science & Tech',
    'Türkiye': 'Türkiye', 'Manşet': 'Top story', 'Piyasalar': 'Markets', 'İklim': 'Climate', 'Enerji': 'Energy', 'Savunma': 'Defence', 'Orta Doğu': 'Middle East',
    /* oyun merkezi */
    'Günün Oyunları': 'Daily games', '{n}/3 tamamlandı': '{n}/3 done', 'Bugünlük hepsi tamam': 'All done for today',
    'Günün İşlemi': 'Number Puzzle', 'Günün 5 Sorusu': 'Daily 5', 'Beş kategoriden birer soru': 'One question from each of five topics',
    'Bonus': 'Bonus', 'Günün bonusu': 'Today\'s bonus', 'Hedef': 'Target', 'Hedef {n}': 'Target {n}',
    'Her gün iki sabit oyun ve bir bonus, toplam birkaç dakika. Bugün {n} tamam.': 'Two daily games plus a bonus, a few minutes in all. {n} done today.',
    'Oyunlar ': 'Games ', 'Bonus takvimi': 'Bonus calendar',
    'Önce Hangisi?': 'Which First?', 'En Yakın Tahmin': 'Closest Guess', 'Eşini Bul': 'Match Pairs',
    'Paz': 'Sun', 'Pzt': 'Mon', 'Sal': 'Tue', 'Çar': 'Wed', 'Per': 'Thu', 'Cum': 'Fri', 'Cmt': 'Sat',
    'Yeni oyunlar gece 00.00\'da (TSİ).': 'New games at 00:00 (Türkiye time).', 'Sonucu paylaş': 'Share result', 'Kopyalandı': 'Copied',
    /* Günün İşlemi */
    'En yakın sayın': 'Your closest', 'Süre': 'Time', 'İstatistiklerin': 'Your stats', 'Oyun': 'Played', 'Tam isabet': 'Exact', 'Seri': 'Streak', 'Rekor': 'Best',
    'Bir sayıya, bir işleme, sonra ikinci sayıya dokun. Çıkarma ve bölme büyükten küçüğe yapılır; bölme tam çıkmalı. Tam isabet üç yıldız, 5 farka kadar iki, 10 farka kadar bir yıldız.':
      'Tap a number, an operation, then a second number. Subtraction and division go from larger to smaller; division must be exact. Exact hit: three stars; within 5: two; within 10: one.',
    'İşlemler': 'Operations', 'Topla': 'Add', 'Çıkar': 'Subtract', 'Çarp': 'Multiply', 'Böl': 'Divide',
    'Bir sayı seç, sonra bir işlem, sonra ikinci sayı.': 'Pick a number, then an operation, then a second number.',
    'Hamleyi geri al': 'Undo move', 'En yakınla bitir': 'Finish with closest', 'Cevabı göster': 'Show answer', 'Evet, cevabı göster': 'Yes, show the answer',
    '{v} ile bitir': 'Finish with {v}', 'Sonucu kopyala': 'Copy result', 'Paylaşım metni': 'Share text', 'Çözüm': 'Solution',
    'Seçim kaldırıldı. Bir sayı seç.': 'Selection cleared. Pick a number.', '{v} seçildi. Şimdi bir işlem seç.': '{v} selected. Now pick an operation.',
    '{a} ile {b} tam bölünmüyor. Başka bir sayı dene.': '{a} is not exactly divisible by {b}. Try another number.',
    'Eşit iki sayının farkı sıfır olur, bu hamle geçersiz.': 'Two equal numbers give zero; that move is not allowed.',
    '{last}. Sayı kalmadı: geri al ya da en yakınla bitir.': '{last}. No numbers left: undo or finish with your closest.',
    'Önce bir sayı seç.': 'Pick a number first.', '{v} {op} … İkinci sayıyı seç.': '{v} {op} … Pick the second number.', '{v} seçili. Bir işlem seç.': '{v} selected. Pick an operation.',
    'Son hamle geri alındı.': 'Last move undone.', 'Tekrar dokunursan {v} ile bitirirsin ({d} fark).': 'Tap again to finish with {v} ({d} off).',
    'Cevaba bakarsan bugünkü oyun biter ve yıldız alamazsın. Tekrar dokun.': 'Looking at the answer ends today\'s game with no stars. Tap again.',
    'tam isabet': 'exact', '{d} fark': '{d} off', 'Cevaba baktın': 'You looked at the answer',
    '{t} böyle bulunuyor': 'Here is how to reach {t}', 'Tam isabet: {t}': 'Exact hit: {t}', '{v} ile {d} farkla bitirdin': 'You finished on {v}, {d} off',
    'Seri bozulmadı; yarın yeni bir işlem var.': 'Your streak is safe; a new puzzle comes tomorrow.', '{n} hamle, {t}': '{n} moves, {t}',
    'Yeni işlem {h} sa {m} dk sonra.': 'New puzzle in {h} h {m} min.', 'Metin seçili, kopyalayabilirsin': 'Text selected, you can copy it',
    'Hedef {t} · cevaba baktım {s}': 'Target {t} · looked at the answer {s}', '{n} hamle · {t}': '{n} moves · {t}',
    'Günün İşlemi #': 'Number Puzzle #',
    /* 5 soru ve bonuslar */
    'Beş kategoriden birer soru. Haber etiketli sorunun cevabı yukarıdaki haberlerde.': 'One question from each of five topics. Answers to questions tagged News are in today\'s stories.',
    'Haber': 'News', 'İlerleme': 'Progress', 'Doğru. ': 'Correct. ', 'Yanlış. ': 'Wrong. ', '{n}/5 doğru': '{n}/5 correct',
    'Tam puan. Yarın yeni beş soru var.': 'Perfect score. Five new questions tomorrow.', 'Yarın beş yeni soru gelecek.': 'Five new questions tomorrow.',
    'Olayları eskiden yeniye sırala. Okları kullan, sonra kontrol et.': 'Put the events in order, oldest first. Use the arrows, then check.',
    'Yukarı taşı': 'Move up', 'Aşağı taşı': 'Move down', 'Kontrol et': 'Check', 'Sıralama doğru': 'Correct order', '{n}/3 yerinde': '{n}/3 in place', 'Doğru sıra: ': 'Correct order: ',
    'Tek tahmin hakkın var. Puan, doğru değere ne kadar yaklaştığına göre.': 'You get one guess. Your score depends on how close you get.',
    'Tahmin et': 'Guess', 'Sayı yaz ({u})': 'Enter a number ({u})', 'Tahminin, {u}': 'Your guess, {u}', 'Doğru cevap: {a} {u}': 'Answer: {a} {u}',
    'Senin tahminin {g} {u}, fark %{p}. ': 'Your guess was {g} {u}, {p}% off. ',
    'Tema: {n}. 12 kartı açarak 6 çifti eşleştir.': 'Theme: {n}. Flip the 12 cards to match 6 pairs.', 'Hamle: {n}': 'Moves: {n}',
    'Kapalı kart {n}': 'Hidden card {n}', '{n} hamlede bitirdin': 'Finished in {n} moves', 'En az 6 hamlede bitebilir.': 'The minimum is 6 moves.',
    'Uzay': 'Space', 'Ulaşım': 'Transport', 'Meyveler': 'Fruit', 'Hayvanlar': 'Animals',
    'Bugünün soruları sabah baskısıyla birlikte gelecek.': 'Today\'s questions arrive with the morning edition.',
    /* Keşfet */
    'İlgi alanlarını seç, konuya göre ara. Varsayılan sıralama önem puanına göre.': 'Pick your interests or search by topic. Sorted by importance by default.',
    'Konu veya haber ara...': 'Search topics and stories...', 'Konu veya haber ara': 'Search topics and stories', 'Aramayı temizle': 'Clear search',
    'Tümü': 'All', 'Tüm haberler': 'All stories', 'Sıralama': 'Sort', 'Önemli': 'Important', 'En yeni': 'Latest',
    'Daha fazla göster': 'Show more', 'Yükleniyor...': 'Loading...', '{t} haberden {n} tanesi gösteriliyor.': 'Showing {n} of {t} stories.',
    'Bu aramayla eşleşen haber yok.': 'No stories match this search.', 'Farklı bir kelime dene ya da kategori filtresini kaldır.': 'Try another word or clear the category filter.',
    'Bu kategoride henüz haber yok.': 'No stories in this category yet.', 'Yeni baskılarla birlikte bu alan dolacak.': 'This will fill up with new editions.',
    'Haberler yüklenemedi.': 'Could not load stories.', 'Bağlantını kontrol edip sayfayı yenile.': 'Check your connection and refresh.',
    'Yayımlandı {t}': 'Published {t}', 'Güncellendi {t}': 'Updated {t}', 'Yapay zekâ ile özetlendi': 'Summarised with AI', 'Hata bildir': 'Report an error', '{n} düzeltme': '{n} correction(s)',
    'Her haber yapay zekâ yardımıyla özetlenir ve kaynağına bağlanır.': 'Every story is summarised with AI help and linked to its source.',
    'Türkiye\'den günün olayları': 'Today\'s events in Türkiye', 'Uluslararası gelişmeler': 'International developments', 'Piyasalar, şirketler, para': 'Markets, companies, money',
    'Futbol, basketbol ve fazlası': 'Football, basketball and more', 'Yapay zekâ, internet, cihazlar': 'AI, internet, devices', 'Uzay, doğa, araştırma': 'Space, nature, research',
    'Seçimler, meclis, diplomasi': 'Elections, parliament, diplomacy', 'Tıp, halk sağlığı': 'Medicine, public health', 'Sanat, kitap, sinema': 'Art, books, film',
    /* karşılama, dil, hesap */
    'Her sabah günün haberleri, kısaca. Yanında iki dakikalık oyunlar.': 'The day\'s news every morning, in brief. Plus two-minute games.',
    'Devam': 'Continue', 'Dil ve ülke': 'Language and country', 'Haberleri hangi dilde okumak istersin, hangi ülkenin gündemini takip edersin? Bunları ayrı seçebilirsin.':
      'Which language do you want to read in, and which country\'s news do you follow? You can choose them separately.',
    'Dil': 'Language', 'Ülke': 'Country', 'Başla': 'Start', 'yakında': 'coming soon',
    'Cihazının diline göre önerildi.': 'Suggested from your device language.', 'Ayarlar': 'Settings',
    'Hesap': 'Account', 'Hesap açmadan okuyabilir ve oynayabilirsin. Hesap açarsan serin ve puanların cihazların arasında korunur.':
      'You can read and play without an account. With an account, your streak and scores are kept across devices.',
    'E-posta': 'Email', 'Giriş bağlantısı gönder': 'Send sign-in link', '16 yaşından büyüğüm ve gizlilik metnini okudum.': 'I am over 16 and have read the privacy notice.',
    'Gizlilik metni': 'Privacy notice', 'Bağlantı gönderildi. E-postanı kontrol et.': 'Link sent. Check your email.', 'Gönderiliyor...': 'Sending...',
    'Giriş yapıldı': 'Signed in', 'Oyun ilerlemen bu hesapla eşitlendi.': 'Your game progress is synced to this account.', 'Eşitleniyor...': 'Syncing...',
    'Verilerimi indir': 'Download my data', 'Çıkış yap': 'Sign out', 'Hesabımı sil': 'Delete my account',
    'Hesabın ve kayıtlı oyun ilerlemen kalıcı olarak silinecek. Devam edilsin mi?': 'Your account and saved game progress will be permanently deleted. Continue?',
    'Hesabın silindi.': 'Your account was deleted.', 'Kapat': 'Close', 'Lütfen onay kutusunu işaretle.': 'Please tick the confirmation box.',
    'Gönderilemedi: ': 'Could not send: ', 'Kullanıldı': 'Used', 'Kaydet': 'Save', 'Konu': 'Topic', 'Haberde hata var': 'Error in a story', 'Kaynak eksik veya yanlış': 'Missing or wrong source', 'Öneri': 'Suggestion', 'Diğer': 'Other', 'Mesajınız': 'Your message', 'Hangi haber olduğunu ve neyin yanlış olduğunu yazın. Kişisel bilgi paylaşmanıza gerek yok.': 'Tell us which story it is and what is wrong. There is no need to share personal information.', 'Gönder': 'Send', 'Gizlilik': 'Privacy', 'Bugünün İngilizce baskısı henüz hazır değil; Türkçe baskı gösteriliyor.': 'Today\'s English edition is not ready yet; showing the Turkish edition.', 'Çerez tercihleri': 'Cookie settings', 'Çerez tercihlerin': 'Your cookie choices', 'Siteyi çalıştırmak için zorunlu olanlar dışında hiçbir çerez senin iznin olmadan kullanılmaz. Reklamlar Kısaca\'nın ücretsiz kalmasını sağlıyor.': 'Apart from what is needed to run the site, no cookies are used without your consent. Ads keep Kısaca free.', 'Zorunlu': 'Essential', 'Bildirimler': 'Notifications', 'Sabah haberleri': 'Morning news', 'Oyun hatırlatması': 'Game reminder', 'Saatler seçtiğin ülkenin saatine göredir. Oyunları bitirdiysen o gün hatırlatma gelmez.': 'Times follow your selected country\'s time zone. No reminder on days you have finished the games.', 'Günün haberleri hazır': 'Today\'s news is ready', 'Önemli gelişmeler, kaynaklarıyla ve kısaca.': 'The key stories, sourced and short.', 'Günün oyunları seni bekliyor': 'Your daily games are waiting', '{n} günlük serin bozulmasın.': 'Keep your {n}-day streak going.', 'Günün İşlemi ve 5 soru, birkaç dakika.': 'Number Puzzle and Daily 5, a few minutes.', 'Reklam alanı': 'Ad space', 'Dil tercihi, oyun ilerlemesi ve güvenlik. Kapatılamaz.': 'Language, game progress and security. Always on.', 'Ölçüm': 'Measurement', 'Hangi bölümlerin kullanıldığını anlamamıza yardım eder.': 'Helps us understand which sections are used.', 'Reklam gösterimi ve ölçümü.': 'Showing and measuring ads.', 'Kişiselleştirilmiş reklam': 'Personalised ads', 'İlgi alanlarına göre reklam. Kapalıysa reklamlar kişiselleştirilmez.': 'Ads based on your interests. If off, ads are not personalised.', 'Yalnızca zorunlu': 'Essential only', 'Ayarla': 'Customise', 'Tümünü kabul et': 'Accept all', 'Seçimimi kaydet': 'Save my choice', 'Lütfen en az birkaç kelime yazın.': 'Please write at least a few words.', 'Teşekkürler, bildiriminiz bize ulaştı.': 'Thank you, we received your report.', 'Gönderilemedi. Bağlantınızı kontrol edip tekrar deneyin.': 'Could not send. Check your connection and try again.', 'Bu sayfada': 'On this page', 'Bugün:': 'Today:', 'Her gün iki sabit oyun ve bir bonus, toplam birkaç dakika.': 'Two daily games plus a bonus, a few minutes in all.', 'Dil ve ülke ayarı': 'Language and country', 'gönderi': 'posts'
  };
  window.T = function (s, v) {
    var out = lang === 'en' && Object.prototype.hasOwnProperty.call(EN, s) ? EN[s] : s;
    if (v) out = out.replace(/\{(\w+)\}/g, function (m, k) { return v[k] != null ? v[k] : m; });
    return out;
  };
  window.T.has = function (s) { return Object.prototype.hasOwnProperty.call(EN, s); };

  /* Sayfadaki sabit metinleri ve etiketleri çevir */
  function translate(root) {
    if (lang !== 'en') return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) { var p = n.parentNode; return p && /^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; }
    });
    var n, list = [];
    while ((n = w.nextNode())) list.push(n);
    list.forEach(function (t) {
      var raw = t.nodeValue, k = raw.trim();
      if (k && Object.prototype.hasOwnProperty.call(EN, k) && !/\{/.test(EN[k])) t.nodeValue = raw.replace(k, EN[k]);
    });
    [].slice.call(root.querySelectorAll('[aria-label],[placeholder],[title]')).forEach(function (e) {
      ['aria-label', 'placeholder', 'title'].forEach(function (a) {
        var v = e.getAttribute(a); if (v && Object.prototype.hasOwnProperty.call(EN, v)) e.setAttribute(a, EN[v]);
      });
    });
  }
  window.T.page = translate;
  function langBlocks() {
    [].slice.call(document.querySelectorAll('[data-lang]')).forEach(function (b) { b.hidden = b.getAttribute('data-lang') !== lang; });
    var can = document.querySelector('link[rel="canonical"]');
    if (!can) { can = document.createElement('link'); can.rel = 'canonical'; document.head.appendChild(can); }
    if (http) can.href = location.origin + (lang === 'en' ? '/en' : '') + location.pathname.replace(/^\/en(\/|$)/, '/');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', langBlocks); else langBlocks();
  if (lang === 'en') {
    var tt = { 'Kısaca: günün haberleri ve Günün İşlemi': 'Kısaca: the day\'s news in brief, plus daily games', 'Keşfet · Kısaca': 'Explore · Kısaca', 'Haberleri nasıl seçiyoruz? · Kısaca': 'How we choose the news · Kısaca', 'Gizlilik · Kısaca': 'Privacy · Kısaca' };
    if (tt[document.title]) document.title = tt[document.title];
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', 'The day\'s important news from Türkiye and the world, short and sourced, plus quick daily games.');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { translate(document.body); });
  else translate(document.body);
})();
