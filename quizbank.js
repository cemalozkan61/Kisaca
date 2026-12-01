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

/* English bank: same order and answers as the Turkish one */
window.KISACA_BANK_EN = {
  'Dünya': [
    { q: 'According to UN data, which has been the world\'s most populous country since 2023?', options: ['China', 'India', 'USA'], answer: 1, explain: 'UN estimates show India overtook China in 2023.' },
    { q: 'What is the capital of Australia?', options: ['Sydney', 'Melbourne', 'Canberra'], answer: 2, explain: 'Canberra was chosen as a compromise between Sydney and Melbourne.' },
    { q: 'Which is the largest country by area?', options: ['Canada', 'Russia', 'China'], answer: 1, explain: 'Russia, at about 17 million km², is by far the largest.' },
    { q: 'How many permanent members does the UN Security Council have?', options: ['5', '7', '10'], answer: 0, explain: 'The US, China, Russia, France and the UK, each with a veto.' },
    { q: 'Into which sea does the Nile flow?', options: ['Red Sea', 'Mediterranean', 'Arabian Sea'], answer: 1, explain: 'The Nile reaches the Mediterranean through its wide delta in Egypt.' },
    { q: 'What is the capital of Canada?', options: ['Toronto', 'Vancouver', 'Ottawa'], answer: 2, explain: 'Toronto is the largest city, but Ottawa is the capital.' },
    { q: 'In which city is NATO headquartered?', options: ['Brussels', 'Geneva', 'Luxembourg'], answer: 0, explain: 'NATO\'s headquarters are in Brussels, Belgium.' },
    { q: 'How many member states does the European Union have?', options: ['25', '27', '28'], answer: 1, explain: 'Membership fell to 27 after the UK left in 2020.' }
  ],
  'Ekonomi': [
    { q: 'What is the international currency code of the Turkish lira?', options: ['TRL', 'TRY', 'TUR'], answer: 1, explain: 'TRL was the old lira; TRY has been used since the 2005 redenomination.' },
    { q: 'Which committee sets the policy rate in Türkiye?', options: ['Monetary Policy Committee', 'Banking Regulator (BDDK)', 'Ministry of Treasury and Finance'], answer: 0, explain: 'The central bank\'s Monetary Policy Committee decides.' },
    { q: 'Which institution publishes Türkiye\'s official inflation figures?', options: ['Central Bank', 'TurkStat (TÜİK)', 'BDDK'], answer: 1, explain: 'TurkStat publishes the consumer price index every month.' },
    { q: 'Which is Borsa Istanbul\'s main index?', options: ['FTSE 100', 'DAX', 'BIST 100'], answer: 2, explain: 'The FTSE 100 is London\'s index and the DAX is Germany\'s.' },
    { q: 'In which year did euro notes and coins enter circulation?', options: ['1999', '2002', '2004'], answer: 1, explain: 'The euro launched as book money in 1999; cash arrived on 1 January 2002.' },
    { q: 'How is a "technical recession" usually defined?', options: ['Two consecutive quarters of economic contraction', 'Inflation above 10%', 'A 20% stock market fall'], answer: 0, explain: 'A 20% fall from the peak is called a bear market.' },
    { q: 'What is Japan\'s currency?', options: ['Yuan', 'Won', 'Yen'], answer: 2, explain: 'The yuan is China\'s and the won is South Korea\'s.' },
    { q: 'What does GDP stand for?', options: ['Gross Domestic Product', 'General Debt Position', 'Global Development Plan'], answer: 0, explain: 'The total value of goods and services produced in a country over a period.' }
  ],
  'Spor': [
    { q: 'How many players does a football team start a match with?', options: ['10', '11', '12'], answer: 1, explain: 'Eleven, including the goalkeeper.' },
    { q: 'Which city hosted the 2024 Summer Olympics?', options: ['Paris', 'Los Angeles', 'Tokyo'], answer: 0, explain: 'Los Angeles hosts 2028; Tokyo hosted the 2020 Games, held in 2021.' },
    { q: 'Which Grand Slam tennis tournament is played on grass?', options: ['Roland Garros', 'Wimbledon', 'US Open'], answer: 1, explain: 'Roland Garros is on clay and the US Open on hard courts.' },
    { q: 'How many players per team are on a volleyball court?', options: ['5', '6', '7'], answer: 1, explain: 'Six; teams rotate when they win back the serve.' },
    { q: 'In which year did Galatasaray win the UEFA Cup?', options: ['1998', '2000', '2002'], answer: 1, explain: 'They beat Arsenal on penalties in the final and won the UEFA Super Cup the same year.' },
    { q: 'Which countries hosted the 2026 FIFA World Cup?', options: ['USA, Canada and Mexico', 'Qatar', 'Brazil and Argentina'], answer: 0, explain: 'It was the first World Cup with 48 teams.' },
    { q: 'How long is a marathon in kilometres?', options: ['40', '42.195', '45'], answer: 1, explain: 'The distance was set at the 1908 London Olympics and standardised in 1921.' },
    { q: 'How many quarters does a basketball game have?', options: ['2', '3', '4'], answer: 2, explain: 'Four, under both NBA and FIBA rules.' }
  ],
  'Teknoloji': [
    { q: 'Who invented the World Wide Web?', options: ['Bill Gates', 'Tim Berners-Lee', 'Steve Jobs'], answer: 1, explain: 'Berners-Lee proposed the web in 1989 while working at CERN.' },
    { q: 'How many bits are in a byte?', options: ['4', '8', '16'], answer: 1, explain: 'Eight bits, giving 256 possible values.' },
    { q: 'Which company develops the Android operating system today?', options: ['Apple', 'Google', 'Microsoft'], answer: 1, explain: 'Google bought Android Inc. in 2005.' },
    { q: 'What does the "S" in HTTPS stand for?', options: ['Secure', 'Server', 'Speed'], answer: 0, explain: 'The connection is encrypted; the padlock icon shows it.' },
    { q: 'In which year was the first iPhone unveiled?', options: ['2005', '2007', '2009'], answer: 1, explain: 'Steve Jobs unveiled it in January 2007.' },
    { q: 'In which year was the Dartmouth workshop, seen as the birth of AI as a field?', options: ['1956', '1969', '1984'], answer: 0, explain: 'The term "artificial intelligence" was used in its proposal.' },
    { q: 'What is the name of Togg\'s first production model?', options: ['T10F', 'T10X', 'TX1'], answer: 1, explain: 'The T10X, a compact SUV, was Togg\'s first model, on sale from 2023.' },
    { q: 'What does "www" stand for?', options: ['World Wide Web', 'Web Wide World', 'World Web Wire'], answer: 0, explain: 'A network of pages connected by links.' }
  ],
  'Bilim ve Kültür': [
    { q: 'At what temperature in °C does water boil at sea level?', options: ['90', '100', '110'], answer: 1, explain: 'At altitude, lower air pressure lowers the boiling point.' },
    { q: 'Which is the largest planet in the Solar System?', options: ['Saturn', 'Jupiter', 'Neptune'], answer: 1, explain: 'Jupiter has more than twice the mass of all other planets combined.' },
    { q: 'Who wrote the novel "Madonna in a Fur Coat" (Kürk Mantolu Madonna)?', options: ['Sabahattin Ali', 'Orhan Pamuk', 'Yaşar Kemal'], answer: 0, explain: 'It was serialised in 1940-41 and published as a book in 1943.' },
    { q: 'Who wrote the lyrics of Türkiye\'s national anthem?', options: ['Namık Kemal', 'Mehmet Akif Ersoy', 'Ziya Gökalp'], answer: 1, explain: 'Parliament adopted the anthem on 12 March 1921.' },
    { q: 'Who painted the Mona Lisa?', options: ['Michelangelo', 'Raphael', 'Leonardo da Vinci'], answer: 2, explain: 'It hangs in the Louvre in Paris.' },
    { q: 'Mainly in which kind of light does the James Webb Space Telescope observe?', options: ['Infrared', 'Ultraviolet', 'X-ray'], answer: 0, explain: 'Infrared lets it see through dust clouds and very distant galaxies.' },
    { q: 'How many pairs of chromosomes are in a human cell?', options: ['21', '23', '46'], answer: 1, explain: '23 pairs, 46 chromosomes in total.' },
    { q: 'Who was the first Turkish writer to win the Nobel Prize in Literature?', options: ['Yaşar Kemal', 'Nazım Hikmet', 'Orhan Pamuk'], answer: 2, explain: 'Orhan Pamuk won it in 2006.' }
  ]
};
