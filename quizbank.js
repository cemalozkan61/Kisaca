/* Günün 5 Sorusu: genel kültür bankası. Her kategoriden bir soru seçilir;
   o günün baskısında aynı kategoride haber sorusu varsa o kullanılır. */
window.KISACA_BANK = {
  'Dünya': [
    { q: 'Birleşmiş Milletler verilerine göre 2023\'ten beri dünyanın en kalabalık ülkesi hangisi?', options: ['Çin', 'Hindistan', 'ABD'], answer: 1, explain: 'BM tahminlerine göre Hindistan 2023\'te nüfusta Çin\'i geçti.' },
    { q: 'Avustralya\'nın başkenti hangisi?', options: ['Sidney', 'Melbourne', 'Canberra'], answer: 2, explain: 'Canberra, Sidney ile Melbourne arasındaki rekabete çözüm olarak başkent seçildi.' },
    { q: 'Yüzölçümü en büyük ülke hangisi?', options: ['Kanada', 'Rusya', 'Çin'], answer: 1, explain: 'Rusya yaklaşık 17 milyon km² ile açık ara en büyük ülke.' },
    { q: 'BM Güvenlik Konseyi\'nin kaç daimi üyesi var?', options: ['5', '7', '10'], answer: 0, explain: 'ABD, Çin, Rusya, Fransa ve İngiltere; her birinin veto hakkı var.' },
    { q: 'Nil Nehri hangi denize dökülür?', options: ['Kızıldeniz', 'Akdeniz', 'Arap Denizi'], answer: 1, explain: 'Nil, Mısır\'daki geniş deltasından Akdeniz\'e dökülür.' },
    { q: 'Kanada\'nın başkenti hangisi?', options: ['Toronto', 'Vancouver', 'Ottawa'], answer: 2, explain: 'En büyük şehir Toronto olsa da başkent Ottawa\'dır.' },
    { q: 'NATO\'nun karargâhı hangi şehirde?', options: ['Brüksel', 'Cenevre', 'Lüksemburg'], answer: 0, explain: 'NATO karargâhı Belçika\'nın başkenti Brüksel\'de.' },
    { q: 'Avrupa Birliği\'nin kaç üye ülkesi var?', options: ['25', '27', '28'], answer: 1, explain: 'İngiltere 2020\'de ayrıldıktan sonra üye sayısı 27\'ye düştü.' }
  ],
  'Ekonomi': [
    { q: 'Türk lirasının uluslararası para birimi kodu hangisi?', options: ['TRL', 'TRY', 'TUR'], answer: 1, explain: 'TRL eski liranın koduydu; 2005\'teki geçişten sonra TRY kullanılıyor.' },
    { q: 'Türkiye\'de politika faizine hangi kurul karar verir?', options: ['Para Politikası Kurulu', 'BDDK', 'Hazine ve Maliye Bakanlığı'], answer: 0, explain: 'Merkez Bankası bünyesindeki Para Politikası Kurulu (PPK) karar verir.' },
    { q: 'Türkiye\'de resmi enflasyon rakamlarını hangi kurum açıklar?', options: ['TCMB', 'TÜİK', 'BDDK'], answer: 1, explain: 'Tüketici fiyat endeksini her ay Türkiye İstatistik Kurumu açıklar.' },
    { q: 'Hangisi Borsa İstanbul\'un ana endeksidir?', options: ['FTSE 100', 'DAX', 'BIST 100'], answer: 2, explain: 'FTSE 100 Londra\'nın, DAX Almanya\'nın endeksidir.' },
    { q: 'Euro banknot ve madeni paraları hangi yıl tedavüle girdi?', options: ['1999', '2002', '2004'], answer: 1, explain: 'Euro 1999\'da kayıtlı para olarak başladı, nakit 1 Ocak 2002\'de geldi.' },
    { q: '"Teknik resesyon" genellikle nasıl tanımlanır?', options: ['Art arda iki çeyrek ekonomik daralma', 'Enflasyonun %10\'u aşması', 'Borsanın %20 düşmesi'], answer: 0, explain: 'Borsanın zirveden %20 düşmesine ise "ayı piyasası" denir.' },
    { q: 'Japonya\'nın para birimi hangisi?', options: ['Yuan', 'Won', 'Yen'], answer: 2, explain: 'Yuan Çin\'in, won Güney Kore\'nin para birimidir.' },
    { q: 'GSYH kısaltması neyi ifade eder?', options: ['Gayri Safi Yurt İçi Hasıla', 'Genel Sermaye Yatırım Hesabı', 'Gelir ve Satış Yıllık Hacmi'], answer: 0, explain: 'Bir ülkede belli bir dönemde üretilen mal ve hizmetlerin toplam değeridir.' }
  ],
  'Spor': [
    { q: 'Futbolda bir takım maça sahada kaç oyuncuyla başlar?', options: ['10', '11', '12'], answer: 1, explain: 'Kaleci dahil 11 oyuncu.' },
    { q: '2024 Yaz Olimpiyatları hangi şehirde yapıldı?', options: ['Paris', 'Los Angeles', 'Tokyo'], answer: 0, explain: 'Los Angeles 2028, Tokyo ise 2020 (2021\'de yapılan) oyunlarına ev sahipliği yaptı.' },
    { q: 'Hangi Grand Slam tenis turnuvası çim kortta oynanır?', options: ['Roland Garros', 'Wimbledon', 'ABD Açık'], answer: 1, explain: 'Roland Garros toprak, ABD Açık sert kortta oynanır.' },
    { q: 'Voleybolda sahada her takımdan kaç oyuncu bulunur?', options: ['5', '6', '7'], answer: 1, explain: 'Altı oyuncu; her sayı kazanılan servis değişiminde rotasyon yapılır.' },
    { q: 'Galatasaray UEFA Kupası\'nı hangi yıl kazandı?', options: ['1998', '2000', '2002'], answer: 1, explain: 'Finalde Arsenal\'i penaltılarla yendi; aynı yıl UEFA Süper Kupası\'nı da aldı.' },
    { q: '2026 FIFA Dünya Kupası hangi ülkelerde düzenlendi?', options: ['ABD, Kanada ve Meksika', 'Katar', 'Brezilya ve Arjantin'], answer: 0, explain: '48 takımın katıldığı ilk Dünya Kupası\'ydı.' },
    { q: 'Maraton koşusu kaç kilometredir?', options: ['40', '42,195', '45'], answer: 1, explain: 'Mesafe 1908 Londra Olimpiyatları\'nda belirlendi ve 1921\'de standart oldu.' },
    { q: 'Basketbolda bir maç kaç çeyrekten oluşur?', options: ['2', '3', '4'], answer: 2, explain: 'Hem NBA\'de hem FIBA kurallarında maç dört çeyrektir.' }
  ],
  'Teknoloji': [
    { q: 'World Wide Web\'i kim icat etti?', options: ['Bill Gates', 'Tim Berners-Lee', 'Steve Jobs'], answer: 1, explain: 'Berners-Lee web\'i 1989\'da CERN\'de çalışırken önerdi.' },
    { q: '1 bayt kaç bitten oluşur?', options: ['4', '8', '16'], answer: 1, explain: 'Bir bayt sekiz bitten oluşur; 256 farklı değer alabilir.' },
    { q: 'Android işletim sistemini bugün hangi şirket geliştiriyor?', options: ['Apple', 'Google', 'Microsoft'], answer: 1, explain: 'Google, Android Inc.\'i 2005\'te satın aldı.' },
    { q: 'HTTPS\'teki "S" harfi neyi ifade eder?', options: ['Secure (güvenli)', 'Server (sunucu)', 'Speed (hız)'], answer: 0, explain: 'Bağlantı şifrelenir; adres çubuğundaki kilit simgesi bunu gösterir.' },
    { q: 'İlk iPhone hangi yıl tanıtıldı?', options: ['2005', '2007', '2009'], answer: 1, explain: 'Steve Jobs ilk iPhone\'u Ocak 2007\'de tanıttı.' },
    { q: 'Yapay zekâ alanının doğuşu sayılan Dartmouth konferansı hangi yıl yapıldı?', options: ['1956', '1969', '1984'], answer: 0, explain: '"Yapay zekâ" terimi bu konferansın önerisinde kullanıldı.' },
    { q: 'Togg\'un ilk seri üretim modelinin adı nedir?', options: ['T10F', 'T10X', 'TX1'], answer: 1, explain: 'T10X, Togg\'un 2023\'te satışa çıkan ilk modeli; bir C-SUV.' },
    { q: '"www" kısaltmasının açılımı nedir?', options: ['World Wide Web', 'Web Wide World', 'World Web Wire'], answer: 0, explain: 'Birbirine bağlantılarla bağlı sayfalardan oluşan bilgi ağı.' }
  ],
  'Bilim ve Kültür': [
    { q: 'Su, deniz seviyesinde kaç santigrat derecede kaynar?', options: ['90', '100', '110'], answer: 1, explain: 'Yükseklere çıktıkça hava basıncı düştüğü için kaynama noktası da düşer.' },
    { q: 'Güneş Sistemi\'ndeki en büyük gezegen hangisi?', options: ['Satürn', 'Jüpiter', 'Neptün'], answer: 1, explain: 'Jüpiter\'in kütlesi diğer tüm gezegenlerin toplamının iki katından fazla.' },
    { q: '"Kürk Mantolu Madonna" romanının yazarı kim?', options: ['Sabahattin Ali', 'Orhan Pamuk', 'Yaşar Kemal'], answer: 0, explain: 'Roman ilk olarak 1940-41\'de tefrika edildi, 1943\'te kitap oldu.' },
    { q: 'İstiklal Marşı\'nın şairi kim?', options: ['Namık Kemal', 'Mehmet Akif Ersoy', 'Ziya Gökalp'], answer: 1, explain: 'Marş, 12 Mart 1921\'de TBMM tarafından kabul edildi.' },
    { q: 'Mona Lisa tablosu kime aittir?', options: ['Michelangelo', 'Rafael', 'Leonardo da Vinci'], answer: 2, explain: 'Tablo bugün Paris\'teki Louvre Müzesi\'nde sergileniyor.' },
    { q: 'James Webb Uzay Teleskobu ağırlıklı olarak hangi ışıkta gözlem yapar?', options: ['Kızılötesi', 'Morötesi', 'X-ışını'], answer: 0, explain: 'Kızılötesi, toz bulutlarının arkasını ve çok uzak galaksileri görmeyi sağlar.' },
    { q: 'İnsan hücresinde kaç çift kromozom bulunur?', options: ['21', '23', '46'], answer: 1, explain: '23 çift, yani toplam 46 kromozom.' },
    { q: 'Nobel Edebiyat Ödülü\'nü kazanan ilk Türk yazar kim?', options: ['Yaşar Kemal', 'Nazım Hikmet', 'Orhan Pamuk'], answer: 2, explain: 'Orhan Pamuk ödülü 2006\'da aldı.' }
  ]
};
