# Coingos · Güncel kurallar

Her kimliğin tek satırı bulunur. Aynı karar değiştiğinde ilgili satır yerinde güncellenir. Önceki sürümün anlatımı YAYIN-NOTLARI içinde kalır. V53 satırları mevcut paketten gözlenen davranışları ve iletilen son sürüm kararlarını, V54 satırları çalışma yöntemini gösterir. Bunlar geçmiş sohbetlerin eksiksiz dökümü değildir. Aşağıdaki kısa yollar App altındadır.

| Kimlik | Geçerli kural | Kaynak ve kontrol | Sürüm |
| --- | --- | --- | --- |
| NAV-001 | Ana giriş ve Finance-Dashboard aynı Genel Bakış ekranını açar. Altı ana ekranın bağlantıları korunur. | Ortak/gezinme.js ve uygulama.js.tpl • doğrudan açılış | V53 |
| NAV-002 | Eski Finance-Debts.html bağlantısı Finance-Assets.html#debts adresine gider. | Statik/Finance-Debts.html • eski yer imi | V53 |
| UI-001 | Genel zemin #0f1211, kart #1e2226, vurgu #b4ff5b, ikincil yazı #a9aeb3, çizgi #3c4247. | Stil/temel.css • renk değişkenleri | V53 |
| UI-002 | Temel yazı 14 px Arial, Helvetica, sans-serif ve 400 ağırlığında. Temel yazı rengi #f5f6f6. | Stil/temel.css • body | V53 |
| UI-003 | Standart masaüstünde menü sütunu 88 px, sağ boşluk 28 px, alt boşluk 15 px. Menü 74 px yukarıdan başlar ve öğe aralığı 8 px. Dar ekran uyarlamalarını koru. | Stil/temel.css ve gezinme.css • geniş ve dar ekran | V53 |
| UI-004 | Standart yuvarlak düğme 46 × 46 px. İkon 17 px, gezinme ikonu 18,7 px. Klavye odağı 2 px vurgulu ve 4 px dışarıdadır. | Stil/temel.css • .round, :focus-visible | V53 |
| UI-005 | Temel açılır liste 40 px yüksekliğinde, en az 112 px genişliğinde. Yuvarlama 999 px, yatay metin girintisi 20 px, ok girintisi 18 px. | Stil/temel.css • --dropdown-* | V53 |
| UI-006 | Açılır liste yazısı 14 px, arka plan #1c2024, kenar #41474d, metin #edf0f2. Ok 12 px, metin aralığı 12 px. Ekrana özel kurallar geçerlidir. | Stil/temel.css ve Ortak/acilir-menu.js | V53 |
| UI-007 | 720 px ve altındaki mobil gezinme davranışını koru. Daraltılmış masaüstü ve mobil görünümü ayrı denetle. | Stil/gezinme.css ve Ortak/gezinme.js | V53 |
| UI-008 | Görünüm değişikliği yalnız ilgili bileşene uygulanır. Ortak tasarımda değişiklik varsa gelir, harcama, borç ve yatırım pencerelerini de kontrol et. | Stil/ortak-pencereler.css • kapsam | V54 |
| UI-009 | İki dilin metinleri ve dil seçimi korunur. Yeni metinlerin çeviri karşılığı denetlenir. | Dil/sozluk.js ve ceviri.js | V53 |
| FIN-001 | TRY ve USD birlikte korunur. USD karşılığını hesaplarken TL tutarı kura böl, TRY karşılığını hesaplarken USD tutarını kurla çarp. | Finans/finans-motoru.js • pair | V53 |
| FIN-002 | Sıfır veya negatif kur ile hesap yapılmaz. Eksik kur sessizce 1 kabul edilmez. | Finans/finans-motoru.js • pair | V53 |
| FIN-003 | Hassas hesaplarda rasyonel sayılar kullanılır. Ondalık tutarlar metin olarak alınır. Motorun metin girişinde kesir kısmı en fazla 18 basamaktır. | Finans/finans-motoru.js • rat | V53 |
| FIN-004 | Tam sayıya yuvarlamada yarım değerler sıfırdan uzağa gider. Ara değerleri görüntüleme uğruna erken yuvarlama. | Finans/finans-motoru.js • round | V53 |
| FIN-005 | Geleneksel kayıtlarda kuruş ve milyonluk kur birimlerini koru. Türkçe 1.250,50 girdisi 125050 kuruştur. | Finans/kategoriler.js • parseDecimal ve usdCents | V53 |
| FIN-006 | Gün İstanbul saatine göre belirlenir. Geçersiz takvim tarihleri reddedilir. Ay sonu taşımasında hedef aydaki son geçerli gün kullanılır. | Finans/finans-motoru.js • date, today, addMonths | V53 |
| FIN-007 | Geçmiş kur ile güncel değerleme aynı alan gibi ele alınmaz. Kur düzeltmesinde ilgili kayıt kimliği ve tarihi korunur. | Finans/gecmis-kurlar.js • alış ve satış tarihleri | V53 |
| FIN-008 | Aynı kimlikte aktif hareket arşiv satırının önüne geçer. İptal ve açılış referansları dönem hareketlerine katılmaz. | Finans/rapor-donemleri.js • Ps | V53 |
| FIN-009 | Nakit bakiyesini negatife düşüren değişikliklerde motorun mevcut doğrulamaları korunur. | Veri/finans-islemleri.js • negatif bakiye | V53 |
| GEN-001 | Genel Bakış fiyat alanında Bitcoin ve gram altın tam sayı, dolar kuru iki ondalıkla gösterilir. | Ekranlar/GenelBakis • fiyat gösterimi | V53 |
| GEN-002 | Kripto fiyat yenilemesinde portföyde Bitcoin yoksa da Genel Bakış için BTC/USD fiyatı alınır. | Piyasa/kripto-guncelleme.js • V53 değişiklikleri | V53 |
| GEL-001 | Gelir Hareketleri ile Gelir Kaynakları ortak minimum yükseklik kullanır. | Ekranlar/Gelirler ve Stil/genel-ve-gelir.css | V53 |
| HAR-001 | Dönem toplamı sıfır olan harcama kategorileri dağılım ve hareket filtresinde gösterilmez. | Ekranlar/Harcamalar/ekran.js | V53 |
| HAR-002 | Ekstre aktarımında 1 ile 5000 arası kayıt içeren JSON listesi kabul edilir. Geçersiz veya ileri işlem tarihi reddedilir. | Ekranlar/Harcamalar/json-okuma.js | V53 |
| HAR-003 | Gün.ay.yıl ve ISO tarih girdileri denetlenir. Açıklama boş olamaz ve en fazla 160 karakterdir. | Ekranlar/Harcamalar/json-okuma.js | V53 |
| HAR-004 | Gelir ve harcama filtrelerinde uzun seçenek metinleri için ayrılan alan korunur. | Stil/ekranlar.css • filtreler | V53 |
| KRP-001 | Tüm Zamanlar Durum açık ve kapanmış sonucu, Güncel Durum açık işlemleri, Gerçekleşen Durum kapanmış işlemleri kapsar. | Ekranlar/Kripto/kar-zarar.js • üç görünüm | V53 |
| KRP-002 | TL görünümünde İşlem Kuru ve Bugünün Kuru seçimi korunur. USD görünümüne TL kur seçimi uygulanmaz. Tercih coingos.crypto.rateMode anahtarında tutulur. | Ekranlar/Kripto/kar-zarar.js | V53 |
| KRP-003 | Kripto defterinde adet ve birim fiyat pozitiftir. Ücret sıfır olabilir. Alış toplamı adet × fiyat + ücret üzerinden hesaplanır. | Finans/kripto-defteri.js • total | V53 |
| KRP-004 | Kripto kur seçicisi üst satırdaki düğmelerle hizalı kalır. | Stil/kripto-kur.css | V53 |
| YAT-001 | Önceki portföy hesaplarında adet ölçeği 100000000 olarak kalır. TL, USD ve adet birimleri birbirine karıştırılmaz. | Finans/portfoy.js • valueCents | V53 |
| BOR-001 | Brüt kredi net tahsilat, kesintiler ve sigorta toplamına eşit olmalıdır. | Finans/finans-motoru.js • amortize | V53 |
| BOR-002 | Banka planında anapara, faiz ve masraflar negatif olamaz. Anapara toplamı brüt krediye eşit olmalıdır. | Finans/finans-motoru.js • banka planı | V53 |
| BOR-003 | Banka planı yoksa vade 1–600 ay, ilk taksit tarihi geçerli ve aylık faiz tanımlı olmalıdır. Tek başına toplam geri ödeme kesin dağılım için yeterli sayılmaz. | Finans/finans-motoru.js • kredi planı | V53 |
| BOR-004 | Kart kontrollerini yalnız kart kapsamında koru. Oklar 45,1 × 45,54 px; İşlemler yazısı 12,1 px ve ikonu 15,4 px; borç 15 px, mobil istisna 21 px. | Stil/kredi-karti.css • --test-grubu gorunum | V56 |
| VER-001 | Bulut yolu users/{uid}/data altında hesap sahibine göre kurulur. Hesaplar arasında ortak finans kaydı oluşturma. | Veri/firestore.js • iki kurgusal hesap | V53 |
| VER-002 | Güncel kayıt biçiminde mechanisms-v3, sürüm 3 ve finans motoru sürüm 2 birlikte kullanılır. Eski altı kayıt grubunu okuma yolu korunur. | Veri/donusum.js ve eski-kayitlar.js | V53 |
| VER-003 | Kayıt parçaları içerik özetiyle doğrulanır. Eksik veya bozuk parça varsa kayıt geçerli sayılmaz. | Veri/firestore.js • bozuk parça | V53 |
| VER-004 | Beklenen revizyon uyuşmazlığında üzerine yazma durdurulur. Aynı son işlem kimliği tekrar yazılmaz. Oturum değişmişse yazma yapılmaz. | Veri/firestore.js • çakışma | V53 |
| VER-005 | Tarayıcıda coingos-mechanisms-v3 içindeki accounts deposu hesap bazındadır. Başka sekmenin değişikliğini denetleyen token korunur. | Veri/cihaz-deposu.js | V53 |
| VER-006 | Cihaz kuyruğu, taslaklar ve çakışan kayıtlar onay alınmadan atılmaz. Çevrimdışı düzenleme ile diğer cihazdan eşzamanlı değişiklik ayrı test edilir. | Veri/esitleme.js | V53 |
| VER-007 | Eski yedek biçimlerini ve 8000000 bayt sınırını koru. Elle girilmiş financing-cost için V54 uyumsuz. Hosting geri dönüşü veriyi geri almaz. | Veri/yedek-aktarimi.js • --test-grubu veri | V56 |
| VER-008 | Aktarımda aynı kimliğe ait farklı kayıtlar sessizce birleştirilmez. Bozuk finansal yedekle mevcut kayıtlar değiştirilmez. | Veri/finans-islemleri.js | V53 |
| VER-009 | Yeni kullanıcı açılımından önce kullanıcı bazlı erişim kurallarını ayrı test ortamında doğrula. Gerçek kullanıcı verisiyle otomatik deneme yapma. | System/Docs/DURUM.md • açık konu | V54 |
| DEP-001 | Son doğrulanmış sürümden tek Coingos_vNN.zip üret. Drive/Coingos yerel teslim tercihidir. | System/Tools/paketle.py • --paket | V56 |
| DEP-002 | Her App kaynağı bir kez kullanılır. Web kökünde yalnız tanımlı girişler, iki derlenmiş dosya ve izinli statik dosyalar yer alır. | System/Tools/paketle.py • build | V54 |
| DEP-003 | JS ve CSS adı içerik özetinin ilk 16 hanesini kullanır. Birinin değişimi diğerini değiştirmemelidir. | System/Tests/surum.py • iki ardışık taslak | V54 |
| DEP-004 | Hedef persbalance ve yalnız Hosting. Firestore kuralları, Auth ve Functions için otomatik kurulum yoktur. Komut sohbet içinde verilir. | deploy.sh • hedef ve kapsam | V54 |
| DEP-005 | Çelişkili kural eklenmez. Değişiklikte aynı kimlik, yeni işlevde yeni kimlik kullanılır. Yapılan testler ve açık riskler devir belgelerinde güncellenir. | System/Docs/AGENTS.md • devir | V54 |

| HAR-005 | Ekstre varsayılanı kategori kataloğundan üretilir. Özel metin hesap bazında korunur. | Ekranlar/Harcamalar/ekstre-talimatlari.js • --test-grubu ekstre | V56 |
| BOR-005 | Anapara gider değildir. Faiz, masraf, gecikme faizi ve net sigorta hareketini bir kez sınıflandır. | Finans/rapor-donemleri.js • coingosExpenseCategory • --test-grubu finansman | V56 |
| UI-010 | Dokuz kılavuz sekmesi iki dilde, klavye ve dar ekranda erişilebilir. İşleyiş değişirse iki dili birlikte güncelle. | Ortak/yardim.js ve Stil/kripto-kur.css • --test-grubu kilavuz | V56 |
