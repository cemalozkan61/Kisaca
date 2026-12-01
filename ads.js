/* Reklam alanları. Reklam ağı (AdSense/AdMob) ve sertifikalı CMP bağlanana kadar kapalı.
   Önizleme: adrese ?reklam=1 ekle. Kural: oyun sırasında ve ilk ekranda reklam yok. */
(function () {
  var ENABLED = false;
  var preview = /[?&]reklam=1\b/.test(location.search);
  window.KISACA_ADS = { on: ENABLED || preview, preview: preview };
  if (!ENABLED && !preview) return;
  [].slice.call(document.querySelectorAll('.ad')).forEach(function (a) {
    a.hidden = false;
    if (preview) a.querySelector('.ad-box').textContent = 'Reklam alanı · ' + a.getAttribute('data-slot');
  });
  window.KISACA_ADS.mount = function (slot) {
    var s = document.createElement('aside'); s.className = 'ad ad--result'; s.setAttribute('data-slot', slot); s.setAttribute('aria-label', 'Reklam');
    s.innerHTML = '<span class="ad-label">Reklam</span><div class="ad-box">' + (preview ? 'Reklam alanı · ' + slot : '') + '</div>';
    return s;
  };
})();
