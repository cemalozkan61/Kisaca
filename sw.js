/* Kısaca: önce ağ, bağlantı yoksa son kaydedilen sayfa */
var C = 'kisaca-v11';
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(C).then(function (c) { return c.addAll(['/', '/app.js', '/games.js', '/quizbank.js', '/styles.css', '/ads.js', '/kesfet.html', '/kesfet.js', '/yontem.html', '/gizlilik.html', '/i18n.js', '/shell.js', '/notify.js', '/assets/fonts/plus-jakarta-sans-latin-wght-normal.woff2', '/favicon.svg']); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(C).then(function (c) { c.put(e.request, cp); }); return r; })
    .catch(function () { return caches.match(e.request).then(function (m) { return m || caches.match('/'); }); }));
});
