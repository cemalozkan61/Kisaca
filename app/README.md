# Kısaca mobil uygulaması

Web sitesinin dosyalarını Capacitor ile iOS ve Android uygulaması olarak paketler. İçerik (haberler, sorular) yine Supabase'den gelir; uygulama güncellemesi gerektirmez.

## Gerekenler
- Node.js 24 veya üstü
- Android için Android Studio, iOS için macOS + Xcode
- Mağaza hesapları: Google Play Console (tek seferlik ücret), Apple Developer Program (yıllık ücret)

## Kurulum ve çalıştırma
```
cd app
npm install
npm run android   # Android Studio'da açar
npm run ios       # Xcode'da açar
```
`npm run build` web dosyalarını `www/` klasörüne kopyalar (yönetim paneli pakete girmez). Siteyi değiştirdikten sonra `npm run sync` çalıştır.

## Mağazaya göndermeden önce
- Uygulama kimliği: `app.kisaca.news` (capacitor.config.json). İsim kararı verilince değiştirilebilir; mağazaya bir kez gönderildikten sonra değiştirilemez.
- Simgeler ve açılış ekranı `assets/` klasöründen üretildi: `npx @capacitor/assets generate`.
- Hesap silme uygulama içinde var (Hesap > Hesabımı sil) — Apple ve Google bunu şart koşuyor.
- Gizlilik metni: https://kisaca.vercel.app/gizlilik.html (mağaza formlarında istenir).
- Reklam: Uygulamada web reklamı kapalı. Uygulama içi reklam için AdMob (`@capacitor-community/admob`) ve Google'ın UMP izin SDK'sı eklenmeli; iOS'ta App Tracking Transparency izni gerekir.
- Giriş bağlantısı şimdilik tarayıcıda açılır. Uygulama içinde açılması için Universal Links (iOS) / App Links (Android) ve Supabase yönlendirme adresi eklenmeli.
- Apple, yalnızca web sitesini saran uygulamaları reddedebiliyor (Kural 4.2). Çevrimdışı okuma, oyunlar, hesap ve yerel bildirimler bu riski azaltır.

## Bildirimler
`@capacitor/local-notifications` ile telefonda planlanır (sunucu, APNs/FCM ayarı gerekmez). Mantık `../notify.js` dosyasında.
- Sabah haberleri 08.00, oyun hatırlatması 12.45; ikisi de kullanıcının seçtiği ülkenin saat dilimine göre.
- O günün üç oyunu bittiyse oyun hatırlatması gönderilmez; seri varsa metinde gösterilir.
- İzin, karşılama ekranından sonra bir kez istenir; Dil ve ülke penceresinden ikisi ayrı ayrı kapatılabilir.
- Android'de kesin alarm izni bilerek kaldırıldı; bildirim birkaç dakika geç gelebilir.
