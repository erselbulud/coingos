# Coingos ile çalışma

Coingos bugün kişisel finans takibi içindir. Sade tasarım, gerçek ölçüler, doğru hesap ve geçmiş kayıtların korunması önceliklidir. İleride ayrı kullanıcı hesaplarının desteklenmesi hedeflenir. Ürün Coingos, paket Coingos_vNN.zip, Firebase proje kimliği persbalance. Arşiv hem geliştirme hem yayın içindir. Zipi geçici bir klasöre aç. Komutları içindeki Coingos_vNN dizininden yürüt. Python 3.10+ ve Node.js 20+ ile çalışılabilir. Windows’ta python3 yerine py -3 kullanabilirsin. Araçlar standart kütüphanelerle çalışır. Firebase CLI yalnız gerçek yayın içindir.

## Görevi bul

python3 -B System/Tools/paketle.py --gorev "kur çizgisi"

Terminal yoksa System/Tools/gorevler.json içinde ekranı ve işareti bul, RULES.md içinde ilgili kimliği oku. Kaynakların tamamını taramak gerekmez.

## İlk beş dakika

Yeni bir araca tek ZIP ile şu metin yeterlidir.

“Coingos projesinde önce AGENTS.md ve System/Docs/DURUM.md dosyalarını oku. Kapalı sürümü doğrula. İlgili kuralları bul, yalnız istediğim değişikliğe odaklan. Sürüm, test ve teslim yöntemini koru. Canlıya yayın yapma.”

    python3 -B System/Tools/paketle.py --kontrol
    python3 -B System/Tools/paketle.py --kural KRP
    python3 -B System/Tools/paketle.py --harita Kripto
    python3 -B System/Tools/paketle.py --bul "Bugünün Kuru"
    python3 -B System/Tools/paketle.py --test

--kural ile kural kodu veya anahtar sözcük ara. --harita ile dosya yolu bul. --bul kütüphane hariç en çok 35 kısa eşleşme döndürür. Türkçe karakterli aramalarda kelimenin özgün yazımını da deneyebilirsin.

## Dosya haritası

App altındaki yollar kullanılır. Bir ekranın görünümü gorunum.html, ilk davranışı ekran.js, özel form ve hesapları yanındaki dosyalardadır. Bunlar bağımsız web sayfaları değildir. Genel yönlendirme Ortak/gezinme.js içindedir.

| İstek | Önce bak | Bağlı alanlar |
| --- | --- | --- |
| Genel Bakış | Ekranlar/GenelBakis | Finans/rapor-donemleri.js, Stil/genel-ve-gelir.css |
| Gelir | Ekranlar/Gelirler | Finans/kategoriler.js, Ortak/form-yonetimi.js |
| Harcama ve ekstre | Ekranlar/Harcamalar | Finans/kategoriler.js, Stil/harcamalar.css ve ekstre.css |
| Hisse, fon, yatırım | Ekranlar/Yatirimlar | Finans/portfoy.js, Piyasa, Stil/portfoy.css ve yatirim.css |
| Kripto | Ekranlar/Kripto | Finans/kripto-defteri.js, Finans/kripto-pozisyon.js, Piyasa, Stil/kripto*.css |
| Varlık ve açılış | Ekranlar/Varliklar | Finans/bilanco.js, Finans/acilis-*.js, Stil/acilis-ve-varliklar.css |
| Kart, borç ve taksit | Ekranlar/Borclar | Varliklar/gorunum.html ve ekran.js, Finans/odeme-tarihleri.js, Stil/kredi-karti.css |
| Ödeme ve rapor hesapları | Finans/finans-motoru.js | Veri/finans-islemleri.js, Ortak/kaydet.js |
| Para birimi, dil, ortak menü | Ortak, Dil, Stil/temel.css | Stil/gezinme.css, sayfa.html |
| Giriş ve bulut | Veri/oturum.js, Veri/firestore.js | Veri/cihaz-deposu.js, Veri/esitleme.js, Veri/baglanti.js |
| Yedek ve veri geçişi | Veri/yedek-aktarimi.js | Veri/donusum.js, Veri/eski-kayitlar.js, Veri/finans-islemleri.js |
| Yayın ve sürüm | System/Tools/paketle.py | System/Firebase, deploy.sh, System/Tests |

## Derlemenin nasıl çalıştığı

V53 içinde geliştirme öncesi kaynak veya kaynak haritası yoktu. Dağıtılan kod çözümleyiciyle gerçek fonksiyon ve sayfa sınırlarında ayrıldı. Kısa değişken adları ve paylaşılan kapsam korundu. Bu sürümdeki parçalar düzenlenebilir. Tek başına çalıştırılmaları gerekmez. Bağımsız ES modüllerine geçiş ayrı bir proje kararıdır.

App/uygulama.js.tpl birleştirme sırasını, noktalama ve ortak kapsamı tutar. Her bölüm bir kez eklenir. Ekran HTML alanı metin olarak güvenle kaçırılır. Stil sırası App/stil-sirasi.json içindedir. App/Statik yalnız listelenmiş web dosyalarını içerir. Firebase kodu ve lisansları Kutuphane içinde korunur. System dizini web köküne konmaz.

System/Tools/v53-bicim.json kodun kopyasını içermez. Sadece ilk ayrıştırmada eklenen girintileri, özgün satır geçişlerini ve doğrulama özetlerini tarif eder. Özgün V53’e eşdeğer parçalarda eski baytlar korunur. Sonradan düzenlenen bir JS parçası olduğu gibi kullanılır. Bu tabloyu elle yenileme. Derlenen JS ve CSS adları içerik özetinden çıkar. Ortak dosya adı değiştiğinde ona bağlanan HTML girişlerinin de değişmesi beklenir. Kaynak farkıyla yayın farkını ayrı değerlendir.

## Sürüm açma ve kapatma

Aşağıdaki örnekte NN yerine aracın bildirdiği yeni sürüm numarası kullanılır. Yeni dizin ve ZIP mevcut olmamalı. Aktif ZIP’in dışındaki geçici bir konum seç.

    python3 -B System/Tools/paketle.py --yeni ../taslak
    cd ../taslak
    python3 -B System/Tools/paketle.py --fark
    python3 -B System/Tools/paketle.py --test
    python3 -B System/Tools/paketle.py --paket ../Coingos_vNN.zip --beklenen App/Stil/kripto-kur.css --beklenen System/Docs/DURUM.md --beklenen System/Docs/YAYIN-NOTLARI.md

Bu örnekte yalnız kripto kur seçicisinin stili değişmiştir. --beklenen seçeneklerini yaptığın gerçek işe göre düzenle. Sürüm numarası ve önceki kayıt araç tarafından taşınır. Taslakta --fark önceki kaynakla karşılaştırır. Kapalı sürümde --kontrol teslim kaydını denetler. V54’te kaynaklar ilk kez ayrıldığı için çok sayıda kaynak farkı ve sıfır yayın farkı normaldir. Kural kimlikleri benzersiz olmalıdır.

## Yayın provası ve Cloud Shell

Kapalı arşivi yeni bir alana aç. İç kökünden aşağıdakileri çalıştır. Yol örneğini gerçek ZIP konumuna göre değiştir. Prova mevcut bir dizinin üzerine yazmaz.

    python3 -B System/Tools/paketle.py --kontrol
    python3 -B System/Tools/paketle.py --test
    python3 -B System/Tools/paketle.py --yayin-hazirla ../gecici-web
    python3 -B System/Tools/paketle.py --komut ../Coingos_vNN.zip

Son komut yalnız doğrulanmış ZIP için Bash metnini üretir. Kullanıcı aynı ZIP’i Cloud Shell ana dizinine yükler, komutu yapıştırır. Bu eylem doğrulama geçince doğrudan yayına başlar. Sadece persbalance projesindeki Hosting hedeflenir. Yayın dosyaları geçici alanda birleştirilip temizlenir. Kaynak arşiv ve System belgeleri webde paylaşılmaz. Eski ZIP’i sakla. Hesap verilerini ayrıca yedekle. Hosting değişikliği veri yedeğini geri yüklemez.
