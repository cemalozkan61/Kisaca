/* Kısaca · uygulama bildirimleri (yalnızca iOS/Android uygulamasında çalışır)
   Saatler kullanıcının seçtiği ülkenin saat dilimine göre planlanır:
   - Sabah haberleri: 08.00
   - Oyun hatırlatması: 12.45 (o günün oyunları bittiyse gönderilmez)
   Telefonun kendisinde planlanır; sunucu gerekmez. Uygulama her açıldığında önümüzdeki 7 gün yeniden planlanır. */
(function () {
  'use strict';
  var Cap = window.Capacitor;
  if (!Cap || !Cap.isNativePlatform || !Cap.isNativePlatform()) { window.KISACA_NOTIFY = null; return; }
  var LN = Cap.Plugins && Cap.Plugins.LocalNotifications;
  if (!LN) { window.KISACA_NOTIFY = null; return; }
  var T = window.T || function (s) { return s; };
  var P = window.KISACA_PREFS;
  var TIMES = { news: [8, 0], game: [12, 45] };
  var TZ = { TR: 'Europe/Istanbul', DE: 'Europe/Berlin', GB: 'Europe/London', US: 'America/New_York', AZ: 'Asia/Baku' };
  var DAYS_AHEAD = 7, NEWS_BASE = 1000, GAME_BASE = 2000;

  function settings() { var n = (P.get().notify) || {}; return { news: n.news !== false, game: n.game !== false }; }
  /* belirli bir saat diliminde bir tarihin duvar saatini gerçek zamana çevir */
  function offsetMs(utcMs, tz) {
    var f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    var p = {}; f.formatToParts(new Date(utcMs)).forEach(function (x) { p[x.type] = x.value; });
    return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second) - utcMs;
  }
  function zoned(y, m, d, h, min, tz) {
    var guess = Date.UTC(y, m, d, h, min);
    var t = guess - offsetMs(guess, tz);
    return new Date(guess - offsetMs(t, tz));
  }
  function todayIn(tz) {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { y: +p.year, m: +p.month - 1, d: +p.day };
  }
  function istDate() { return new Date(Date.now() + 3 * 3600e3).toISOString().slice(0, 10); }
  function gamesDoneToday() {
    try {
      var d = istDate();
      var a = JSON.parse(localStorage.getItem('kisaca:islem:' + d) || 'null');
      var b = JSON.parse(localStorage.getItem('kisaca:test:' + d) || 'null');
      var c = JSON.parse(localStorage.getItem('kisaca:bonus:' + d) || 'null');
      return !!(a && a.done && b && b.done && c && c.done);
    } catch (e) { return false; }
  }
  function streak() { try { var s = JSON.parse(localStorage.getItem('kisaca:stats') || 'null'); return s && s.streak ? s.streak : 0; } catch (e) { return 0; } }

  function plan() {
    var s = settings(), tz = TZ[P.country()] || TZ.TR, t0 = todayIn(tz), now = Date.now(), list = [];
    for (var i = 0; i < DAYS_AHEAD; i++) {
      var base = new Date(Date.UTC(t0.y, t0.m, t0.d + i));
      var y = base.getUTCFullYear(), m = base.getUTCMonth(), d = base.getUTCDate();
      if (s.news) {
        var at = zoned(y, m, d, TIMES.news[0], TIMES.news[1], tz);
        if (at.getTime() > now + 60e3) list.push({
          id: NEWS_BASE + i, title: T('Günün haberleri hazır'), body: T('Önemli gelişmeler, kaynaklarıyla ve kısaca.'),
          schedule: { at: at, allowWhileIdle: true }, extra: { go: 'news' }, smallIcon: 'ic_stat_kisaca', iconColor: '#c8f135'
        });
      }
      if (s.game && !(i === 0 && gamesDoneToday())) {
        var gt = zoned(y, m, d, TIMES.game[0], TIMES.game[1], tz);
        var st = streak();
        if (gt.getTime() > now + 60e3) list.push({
          id: GAME_BASE + i, title: T('Günün oyunları seni bekliyor'),
          body: st > 1 ? T('{n} günlük serin bozulmasın.', { n: st }) : T('Günün İşlemi ve 5 soru, birkaç dakika.'),
          schedule: { at: gt, allowWhileIdle: true }, extra: { go: 'game' }, smallIcon: 'ic_stat_kisaca', iconColor: '#c8f135'
        });
      }
    }
    return list;
  }
  function reschedule() {
    var ids = [];
    for (var i = 0; i < DAYS_AHEAD; i++) ids.push({ id: NEWS_BASE + i }, { id: GAME_BASE + i });
    return LN.checkPermissions().then(function (p) {
      if (p.display !== 'granted') return null;
      return LN.cancel({ notifications: ids }).catch(function () {}).then(function () {
        var list = plan();
        return list.length ? LN.schedule({ notifications: list }) : null;
      });
    }).catch(function () {});
  }
  function ask() {
    return LN.requestPermissions().then(function (p) {
      P.set({ notifyAsked: true });
      if (p.display === 'granted') return reschedule().then(function () { return true; });
      return false;
    }).catch(function () { return false; });
  }

  /* bildirime dokununca ilgili bölümü aç */
  LN.addListener('localNotificationActionPerformed', function (a) {
    var go = a && a.notification && a.notification.extra && a.notification.extra.go;
    if (go === 'game') location.hash = '#oyun';
    else location.hash = '#bugun';
  });
  document.addEventListener('kisaca:done', function () { setTimeout(reschedule, 500); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') reschedule(); });

  window.KISACA_NOTIFY = { ask: ask, reschedule: reschedule, settings: settings, plan: plan, times: TIMES,
    set: function (k, v) { var n = P.get().notify || {}; n[k] = v; P.set({ notify: n }); return reschedule(); } };

  /* karşılamadan sonra bir kez izin iste; sonra her açılışta yeniden planla */
  if (P.get().welcomed && !P.get().notifyAsked) setTimeout(ask, 1200);
  else reschedule();
})();
