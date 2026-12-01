/* Kısaca · reklam ve izin (çerez) yönetimi
   Kurallar: oyun sırasında ve ilk ekranda reklam yok; reklam alanları "Reklam" etiketli ve sabit boyutlu.
   Zorunlu olmayan hiçbir kod (reklam, ölçüm) izin alınmadan çalışmaz (KVKK Çerez Rehberi, GDPR/ePrivacy).
   AB/İngiltere/İsviçre ziyaretçileri için Google'ın kendi sertifikalı CMP'si (AdSense > Gizlilik ve mesajlaşma)
   açılmalı; bu dosyadaki izin penceresi Türkiye ve diğer ülkeler içindir.
   Önizleme: adrese ?reklam=1 ekle. */
(function () {
  'use strict';
  var CONFIG = {
    enabled: false,              /* reklam ağı onaylanınca true */
    adsenseClient: '',           /* ör. 'ca-pub-0000000000000000' */
    slots: {                     /* alan adı → AdSense reklam birimi kimliği */
      'home-1': '', 'home-2': '', 'kesfet-akis': '', 'oyun-sonuc': '', 'islem-sonuc': ''
    }
  };
  var KEY = 'kisaca-consent';     /* cihaza özel; hesapla eşitlenmez */
  var T = window.T || function (s) { return s; };
  var preview = /[?&]reklam=1\b/.test(location.search);
  var isApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  function getConsent() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function setConsent(c) { c.at = new Date().toISOString(); c.v = 1; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} applyConsent(c); }

  /* Google Consent Mode v2: varsayılan her şey kapalı */
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500 });

  var loaded = false;
  function applyConsent(c) {
    gtag('consent', 'update', {
      ad_storage: c && c.ads ? 'granted' : 'denied',
      ad_user_data: c && c.ads ? 'granted' : 'denied',
      ad_personalization: c && c.ads && c.personal ? 'granted' : 'denied',
      analytics_storage: c && c.analytics ? 'granted' : 'denied'
    });
    if (CONFIG.enabled && CONFIG.adsenseClient && !isApp && c && c.ads && !loaded) {
      loaded = true;
      var s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous';
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(CONFIG.adsenseClient);
      document.head.appendChild(s);
      if (!c.personal) (window.adsbygoogle = window.adsbygoogle || []).requestNonPersonalizedAds = 1;
      [].slice.call(document.querySelectorAll('.ad')).forEach(fill);
    }
  }
  function fill(a) {
    if (!loaded || a.getAttribute('data-filled')) return;
    var slot = (a.getAttribute('data-slot') || '').replace(/-\d+$/, '');
    var id = CONFIG.slots[slot]; if (!id) return;
    var box = a.querySelector('.ad-box'); box.innerHTML = '';
    var ins = document.createElement('ins'); ins.className = 'adsbygoogle'; ins.style.display = 'block'; ins.style.width = '100%'; ins.style.height = '100%';
    ins.setAttribute('data-ad-client', CONFIG.adsenseClient); ins.setAttribute('data-ad-slot', id);
    box.appendChild(ins); a.setAttribute('data-filled', '1');
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }

  /* Reklam ağı bağlanana kadar da alanlar görünür kalır: yerleşim ve boyut şimdiden belli olsun */
  var SHOW_PLACEHOLDERS = true;
  var on = (CONFIG.enabled && !isApp) || preview || SHOW_PLACEHOLDERS;
  var label = function (slot) { return preview ? 'Reklam alanı · ' + slot : T('Reklam alanı'); };
  window.KISACA_ADS = {
    on: on, preview: preview,
    mount: function (slot) {
      var s = document.createElement('aside'); s.className = 'ad ad--result'; s.setAttribute('data-slot', slot); s.setAttribute('aria-label', T('Reklam'));
      s.innerHTML = '<span class="ad-label">' + T('Reklam') + '</span><div class="ad-box">' + label(slot) + '</div>';
      setTimeout(function () { fill(s); }, 0);
      return s;
    },
    openConsent: openBanner
  };
  if (on) [].slice.call(document.querySelectorAll('.ad')).forEach(function (a) {
    a.hidden = false;
    a.querySelector('.ad-box').textContent = label(a.getAttribute('data-slot'));
    a.setAttribute('aria-label', T('Reklam'));
  });

  /* ---------- izin penceresi ---------- */
  function openBanner(force) {
    if (document.getElementById('consent')) return;
    var c = getConsent() || {};
    var b = document.createElement('section'); b.id = 'consent'; b.className = 'consent'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-labelledby', 'consent-h');
    b.innerHTML =
      '<h2 id="consent-h">' + T('Çerez tercihlerin') + '</h2>' +
      '<p>' + T('Siteyi çalıştırmak için zorunlu olanlar dışında hiçbir çerez senin iznin olmadan kullanılmaz. Reklamlar Kısaca\'nın ücretsiz kalmasını sağlıyor.') + ' <a href="gizlilik.html">' + T('Gizlilik metni') + '</a></p>' +
      '<div class="consent-opts" hidden>' +
        '<label><input type="checkbox" checked disabled> <b>' + T('Zorunlu') + '</b> <span>' + T('Dil tercihi, oyun ilerlemesi ve güvenlik. Kapatılamaz.') + '</span></label>' +
        '<label><input type="checkbox" name="analytics"' + (c.analytics ? ' checked' : '') + '> <b>' + T('Ölçüm') + '</b> <span>' + T('Hangi bölümlerin kullanıldığını anlamamıza yardım eder.') + '</span></label>' +
        '<label><input type="checkbox" name="ads"' + (c.ads ? ' checked' : '') + '> <b>' + T('Reklam') + '</b> <span>' + T('Reklam gösterimi ve ölçümü.') + '</span></label>' +
        '<label><input type="checkbox" name="personal"' + (c.personal ? ' checked' : '') + '> <b>' + T('Kişiselleştirilmiş reklam') + '</b> <span>' + T('İlgi alanlarına göre reklam. Kapalıysa reklamlar kişiselleştirilmez.') + '</span></label>' +
      '</div>' +
      '<div class="consent-acts">' +
        '<button type="button" class="btn btn-ghost" data-a="reject">' + T('Yalnızca zorunlu') + '</button>' +
        '<button type="button" class="btn btn-ghost" data-a="custom">' + T('Ayarla') + '</button>' +
        '<button type="button" class="btn" data-a="accept">' + T('Tümünü kabul et') + '</button>' +
      '</div>';
    document.body.appendChild(b);
    var opts = b.querySelector('.consent-opts');
    b.addEventListener('click', function (e) {
      var a = e.target.getAttribute && e.target.getAttribute('data-a'); if (!a) return;
      if (a === 'reject') { setConsent({ analytics: false, ads: false, personal: false }); b.remove(); }
      if (a === 'accept') { setConsent({ analytics: true, ads: true, personal: true }); b.remove(); }
      if (a === 'custom') {
        if (opts.hidden) { opts.hidden = false; e.target.textContent = T('Seçimimi kaydet'); return; }
        var ads = opts.querySelector('[name=ads]').checked;
        setConsent({ analytics: opts.querySelector('[name=analytics]').checked, ads: ads, personal: ads && opts.querySelector('[name=personal]').checked });
        b.remove();
      }
    });
    setTimeout(function () { var f = b.querySelector('button'); if (f) f.focus({ preventScroll: true }); }, 50);
  }
  var existing = getConsent();
  if (existing) applyConsent(existing);
  else if ((CONFIG.enabled && !isApp && !preview) || /[?&]izin=1\b/.test(location.search)) openBanner();
  /* altbilgideki "Çerez tercihleri" bağlantısı */
  document.addEventListener('click', function (e) {
    var l = e.target.closest && e.target.closest('[data-consent]');
    if (l) { e.preventDefault(); openBanner(true); }
  });
})();
