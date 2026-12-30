# V56 · V55 sonrası

- Ekstre kategori listesi güncel katalogdan oluşturulur. Finansman terimleri, doğrulama ve gecikme faizli son hareket düzeltildi. Özel prompt korunur.
- Türkçe görev araması, hedefli yerel testler, kural bağlantısı kontrolü ve uyumluluk uyarısı eklendi.
- Dokuz kılavuz sekmesi, kart ölçüleri, var olan finans kayıtları ve Hosting hedefi korunur.

Yerel karşılaştırmada V55 için iki çağrı (--bul, --kural), V56 için bir çağrı (--gorev) kullanıldı. Kur çizgisi çıktısı 111 → 740, gecikme faizi 1141 → 266, ekstre promptu 21 → 743 karakterdi. V56'da hedef, karar, kabul ölçütü ve ilgili test birlikte listelenir. Kısa eski çıktı başarılı bir eşleşme anlamına gelmez. Bu ölçüm kullanım kredisi ölçümü değildir.

Yerel finans ve veri denetimleri kurgusaldır. Tarayıcı provası iki dilde 320, 390, 720, 721 ve 1366 pikselde kılavuzu açar ve ekstre promptunu düzenleme, kopyalama ve sıfırlamayı sınar. V54 uyumluluk sınırı önceki web okuyucusuyla sınanmıştır. Gerçek kullanıcı hesabı ve canlı yayın ayrıca doğrulanmalıdır.

# V55 · V54 sonrasında

- Kredi kartındaki İşlemler düğmesi, oklar ve tutar yazıları düzenlendi.
- Kullanma Kılavuzu dokuz yatay sekmeye ayrıldı, Türkçe ve İngilizce adım adım anlatımlar eklendi.
- Geçmiş ve yeni kredi faizleri, gecikme faizleri ve masraflar Finansman Maliyeti kategorisinde izlenir.
- Teslim paketi Coingos_vXX.zip adıyla Drive/Coingos klasörüne hazırlanır.

Paket hazırlandı. Canlı yayın ayrı işlemdir.

# Coingos V54

- V53’teki altı ekranın görünümü ve davranışları ayrıldı. Borçlar, Varlıklar içindeki yönlendirmesini korur.
- Finans mantığı, fiyatlar, kullanıcı verisi, ortak arayüz, stiller, dil, kütüphane ve lisans dosyaları ayrı kaynaklarda.
- Tek arşiv, sonraki sürüm taslağı, fark listesi, beklenen değişiklikler, yerel test, geçici yayın provası ve Cloud Shell komut üretimi eklendi.
- Yerel karşılaştırmada 14 web dosyası ve iki Firebase yapılandırması V53 ile bayt düzeyinde eşleşti. 25 kurgusal senaryo ve 6 CSS denetimi geçti. Canlı Firebase kullanılmadı.

## V53 arşivinden gelen değişiklik notları

Coingos · V52 → V53

- Borçlar ekranında kredi kartı ve altındaki kontroller hizalandı.
- Kripto kur seçicisinin görünümü üst satırdaki düğmelerle uyumlu hale getirildi.
- Harcamalarda dönem toplamı sıfır olan kategoriler dağılımdan ve hareket filtresinden kaldırıldı.
- Gelir ve harcama filtrelerinin açılır listelerinde uzun seçenek adları için yer açıldı.
- Gelir Hareketleri ve Gelir Kaynakları panellerine ortak minimum yükseklik verildi.
- Genel Bakış fiyat ikonları sadeleştirildi. Bitcoin ve gram altın tam sayı, dolar kuru iki ondalıkla gösteriliyor.
- Kripto fiyat güncellemesi, Bitcoin tutulmasa da ana sayfa için BTC/USD fiyatını kaydediyor.
