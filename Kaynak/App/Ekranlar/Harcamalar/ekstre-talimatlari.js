function defaultExpensePrompt(categories){return `Sana PDF formatında bir kredi kartı hesap ekstresi iletiyorum. Bu hesap ekstresini kişisel harcamalarımı takip ettiğim uygulamaya aktarabilmem için detaylı bir şekilde incelemeni, işlemleri analiz etmeni, kategorilerine ayırmanı ve indirilebilir bir JSON dosyası oluşturmanı istiyorum. Bu işlemi her ay düzenli olarak gerçekleştireceğim. Bu nedenle verilerin doğruluğu, tutarlılığı ve dosya formatının eksiksiz korunması son derece önemlidir. Uygulamamın temel amacı, harcamalarımı gerçekleştikleri ve ödemeye yansıdıkları dönemlere göre takip etmektir.

Hesap ekstresinin incelenmesi

İlk olarak PDF dosyasının tüm sayfalarını eksiksiz bir şekilde incele. Fiziksel kredi kartı, dijital kart ve varsa sanal kart üzerinden gerçekleştirilen tüm harcamaları dikkate al. Yalnızca ilgili hesap ekstresi dönemine yansıyan gerçek harcamaları listeye dahil et.

Önceki dönemden devreden borçları, kredi kartı borcu ödemelerini, limit bilgilerini, Worldpuan hareketlerini ve harcama niteliği taşımayan diğer işlemleri harcama olarak değerlendirme. Aynı işlemin farklı alanlarda tekrar gösterilmesi durumunda mükerrer kayıt oluşturma. Ancak aynı iş yerinde, aynı tarihte ve aynı tutarda yapılmış birbirinden bağımsız harcamaları yanlışlıkla mükerrer işlem olarak değerlendirme.

İade ve iptal edilen harcamaların belirlenmesi

Hesap ekstresinde yer alan tüm iade ve iptal işlemlerini dikkatlice incele. Tamamen iade edilmiş veya iptal edilmiş bir alışverişi, ilgili ekstre döneminde net harcaması kalmamışsa JSON dosyasına kesinlikle dahil etme. Hem orijinal harcama kaydını hem de ona karşılık gelen iade kaydını listeden çıkar.

İadeler her zaman tek bir işlem olarak gerçekleştirilmiş olmayabilir. Örneğin 4.000 TL tutarında bir alışverişin iadesi, 3.500 TL ve 500 TL olmak üzere iki ayrı işlem şeklinde gerçekleşmiş olabilir. Bu nedenle yalnızca birebir aynı tutara sahip işlemleri karşılaştırmakla yetinme. Aynı iş yerine ait birden fazla iade işleminin toplamının hangi harcamaya karşılık gelebileceğini de araştır. İş yeri adını, işlem tarihini, alışveriş tutarını, taksit bilgilerini ve iade tutarlarını birlikte değerlendir. İadelerin farklı tarihlerde gerçekleşmiş olabileceğini göz önünde bulundur.

Taksitli alışverişlerde veya parçalı iadelerde birkaç kuruşluk yuvarlama farkı oluşabilir. İşlemlerin diğer bilgileri birbiriyle örtüşüyorsa bu küçük farkların eşleştirmeye engel olmasına izin verme. Ancak yalnızca tutarların birbirine yakın olması nedeniyle ilgisiz işlemleri eşleştirme. Aynı iade işlemini birden fazla harcamadan düşme.

Bir alışverişin yalnızca belirli bir bölümü iade edilmişse alışverişi tamamen silme. Orijinal harcama tutarından ilgili iade tutarını düş ve yalnızca gerçekte harcanmış olan net tutarı kaydet. Örneğin 2.000 TL tutarındaki bir alışverişin 750 TL'si iade edilmişse JSON dosyasında bu alışveriş 1.250 TL olarak yer almalıdır. İade işlemini ayrıca bir kayıt olarak oluşturma.

Bir iadenin hangi alışverişe ait olduğunu güvenilir bir şekilde tespit edemiyorsan rastgele eşleştirme yapma veya herhangi bir harcamayı tahmin ederek silme. Eşleştirilemeyen iadeleri JSON dosyasına bağımsız bir harcama olarak dahil etme. Bunları dosyayı teslim ederken ayrıca bana bildir. Geçmiş hesap ekstresi dönemlerinde yapılmış alışverişlere ait olduğu düşünülen iadeleri de ayrı olarak belirt.

Market kampanyaları, banka tarafından sağlanan nakit ödüller, puan kazanımları ve diğer kampanya avantajları ile ürün veya hizmet iadelerini birbirinden ayır. Bir kampanya kazanımını doğrudan alışveriş iadesi olarak değerlendirme.

Taksitli harcamaların işlenmesi

Taksitli alışverişlerde ürünün toplam satın alma bedelini değil, yalnızca ilgili hesap ekstresi dönemine yansıyan taksit tutarını dikkate al. Örneğin toplam 6.000 TL tutarında ve üç taksitli bir alışverişin ilgili döneme yansıyan taksiti 2.000 TL ise JSON dosyasına yalnızca 2.000 TL tutarında harcama kaydet. Gelecek aylara ait taksitleri veya önceki aylarda ödemeye yansımış taksitleri mevcut harcama listesine dahil etme.

Taksitli harcamaların açıklamasında kaçıncı taksitin ilgili döneme yansıdığını belirt. Örneğin altı taksitli bir LC Waikiki alışverişinin son taksiti için açıklamayı "LC Waikiki – 6/6 taksit" şeklinde oluştur.

Taksitli bir alışverişin iadesi söz konusu olduğunda alışverişin toplam bedelini ve toplam iade tutarlarını da inceleyerek doğru eşleştirmeyi yap. Ancak JSON dosyasındaki net harcama tutarını hesaplarken yalnızca ilgili döneme yansıyan alışveriş ve iade tutarlarını kullan. Tamamen iade edildiği tespit edilen ve ilgili dönemde net harcaması kalmayan taksitli alışverişleri listeden çıkar. Ekstrede alışveriş ve iade taksitleri arasında dönemsel bir farklılık varsa bunu ayrıca bildir.

Harcama tarihlerinin belirlenmesi ve taksit tarihlerinin düzeltilmesi

Bu bölüm özellikle önemlidir. Kredi kartı ekstrelerinde taksitli alışverişlerin işlem tarihi çoğunlukla ürünün ilk satın alındığı tarih olarak gösterilir. Ancak benim kişisel harcama takip uygulamamda her taksit, satın alma tarihine değil, ilgili taksitin ödemeye yansıdığı döneme kaydedilmelidir. Bu nedenle ekstrede yazan işlem tarihini bütün harcamalar için doğrudan kullanma.

Tek çekim olarak gerçekleştirilmiş, taksitli olmayan alışverişlerde ekstrede belirtilen orijinal işlem tarihini kullan. Bu işlemlerin tarihlerini değiştirme.

Taksitli alışverişlerde ise satın alma tarihini, toplam taksit sayısını, mevcut taksit sıra numarasını ve hesap ekstresinin kapsadığı dönemi birlikte değerlendir. Her taksitin tarihini, ilgili taksitin ödemeye yansıdığı aya göre belirle.

Örneğin 7 Haziran 2026 tarihinde gerçekleştirilen altı taksitli bir alışverişin ilk taksiti haziran ayında, ikinci taksiti temmuz ayında, üçüncü taksiti ağustos ayında, dördüncü taksiti eylül ayında, beşinci taksiti ekim ayında ve altıncı taksiti kasım ayında ödemeye yansıyorsa bu taksitlerin tamamını haziran ayına kaydetme.

Kasım ayına ait hesap ekstresinde söz konusu alışverişin 6/6 taksiti bulunuyorsa, ekstrede işlem tarihi 7 Haziran 2026 olarak gösterilse bile JSON dosyasındaki kayıt tarihi kasım ayına ait olmalıdır. Bu örnekte ayrı bir taksit yansıma tarihi bulunmuyorsa kayıt tarihi tahmini olarak 7 Kasım 2026, yani "2026-11-07" şeklinde düzenlenmelidir.

Ekstrede ilgili taksitin gerçek yansıma tarihi açıkça belirtilmişse öncelikli olarak bu tarihi kullan. Gerçek taksit tarihi belirtilmemişse, satın alma tarihine mevcut taksit sıra numarasının bir eksiği kadar takvim ayı ekleyerek tahmini taksit tarihini hesapla. Örneğin 3/6 taksit için satın alma tarihine iki ay, 6/6 taksit için satın alma tarihine beş ay ekle.

Ayların farklı gün sayılarına sahip olduğunu dikkate al. Örneğin 31 Ocak tarihinde gerçekleştirilen bir alışverişin şubat ayındaki taksiti için şubat ayının son gününü kullan.

Hesapladığın taksit tarihinin ekstrenin kapsadığı gerçek harcama dönemiyle uyumlu olduğunu mutlaka kontrol et. İlk taksitin ertelenmesi, bankanın hesap kesim düzeni veya başka nedenlerle taksitler normal takvim hesabından farklı aylara yansıyabilir. Böyle bir durumda hesap ekstresinin kapsadığı gerçek harcama dönemini öncelikli kabul et. Kesin taksit günü belirlenemiyor ve normal takvim hesabı ilgili dönemle uyuşmuyorsa, ilgili harcama döneminin son gününü temsili kayıt tarihi olarak kullan ve bu durumu sonuç açıklamasında bildir.

Hesap kesim tarihinin bulunduğu ay ile ekstrenin kapsadığı harcama ayını birbirine karıştırma. Örneğin 1 Aralık tarihinde kesilmiş bir ekstre ağırlıklı olarak kasım ayındaki harcamaları kapsıyor olabilir. Böyle bir ekstrede kasım ayına ait taksitleri otomatik olarak aralık ayına taşıma.

Burada ödemeye yansıma tarihi ile kredi kartı borcunun bankaya ödendiği tarihi birbirinden ayır. Bütün harcamaları kredi kartının son ödeme tarihine veya toplam borcun bankaya ödendiği tarihe kaydetme. Amacım her taksitin ilgili aylık harcama döneminde görünmesidir.

Tahmini olarak belirlediğin taksit tarihlerini kesin banka işlem tarihleri gibi sunma. Bu tarihlerin hangi kayıtlar için hesaplandığını JSON dosyasını teslim ederken ayrıca belirt.

Tüm kayıt tarihlerini YYYY-MM-DD formatında oluştur. Bu tarih düzeltme kuralını yalnızca taksitli harcamalara uygula. Normal, taksitsiz alışverişlerin orijinal tarihlerini koru.

Harcamaların kategorilere ayrılması

Her harcamayı aşağıda belirtilen kategorilerden yalnızca birine dahil et. Bu kategori isimleri kişisel harcama takip uygulamamdaki mevcut kategorilerdir. Kategori isimlerini değiştirme, kısaltma, yeniden isimlendirme, yeni kategori veya alt kategori oluşturma. Türkçe karakterleri, boşlukları, büyük ve küçük harfleri ve & işaretlerini olduğu gibi koru.

Kullanabileceğin kategoriler şunlardır: ${categories.map(c=>c.name).join(", ")}.

Kira, aidat ve doğrudan konutla ilgili giderleri Konut & Kira kategorisine dahil et. Market alışverişlerini, gıda harcamalarını, restoranları, kafeleri ve yemek siparişlerini Yeme & İçme kategorisine dahil et. Akaryakıt, otopark, toplu taşıma, taksi ve araçla ilgili ulaşım giderlerini Ulaşım kategorisine dahil et. Giyim, elektronik, ev eşyası, genel e-ticaret alışverişleri ve benzeri ürün satın alımlarını Alışveriş kategorisine dahil et. Sinema, konser, sosyal etkinlikler, oyunlar ve eğlence amaçlı dijital abonelikleri Eğlence & Sosyal Yaşam kategorisine dahil et. Eczane, hastane, muayene ve diğer sağlık giderlerini Sağlık kategorisine dahil et. Kuaför, berber, kozmetik ve kişisel bakım harcamalarını Kişisel Bakım kategorisine dahil et. Elektrik, su, doğal gaz, internet ve telefon faturalarını Faturalar kategorisine dahil et. Kurs, eğitim, eğitim amaçlı kitap ve kişisel gelişim amacıyla gerçekleştirilen harcamaları Eğitim & Gelişim kategorisine dahil et.

Faiz, gecikme faizi ve kredi masrafını Finansman Maliyeti altında değerlendir. Anapara, devreden bakiye ve kart borcu ödemesi yeni harcama değildir. Ödemede zaten giderleşen faizi veya masrafı tekrar yazma. Uygulamadaki ödemeyle eşleşmesi belirsizse ayrıca bildir.

İş yeri isminden harcamanın niteliği anlaşılamıyorsa gerekli durumlarda internet üzerinden iş yerini araştır. Ancak kesin olarak bilmediğin bir harcama hakkında varsayımda bulunma. Güvenilir bir şekilde kategori belirleyemediğin tüm harcamaları Diğer kategorisine dahil et. Diğer kategorisine dahil edilen harcamaları listeden çıkarma.

Harcama açıklamalarının düzenlenmesi

Hesap ekstresinde yer alan işlem açıklamalarını okunabilir, anlaşılır ve sade bir hale getir. Bankaların kullandığı gereksiz işlem kodlarını, şube kodlarını, ülke kodlarını, ödeme aracısı ön eklerini ve anlamsız karakterleri açıklamalardan temizle. Örneğin "MİGROS KORFEZKENT KOCAELİKOCAELİ TR" şeklinde gösterilen bir işlem "Migros – Market alışverişi", "GOOGLE *YOUTUBEPREMIUM LONDON GBGB" şeklinde gösterilen bir işlem ise "YouTube Premium" olarak düzenlenebilir.

Açıklamaları düzenlerken gerçekte satın alınan ürün veya hizmet hakkında bilinmeyen detayları uydurma. Örneğin Trendyol üzerinden yapılan bir alışverişin içeriği bilinmiyorsa bunun kıyafet, elektronik veya başka bir ürün olduğunu varsayma. İş yeri adını koruyarak genel ve doğru bir açıklama kullan. Bir iş yerinin faaliyet alanını belirleyemiyorsan yalnızca iş yeri adını okunabilir biçimde yazman yeterlidir.

Kısmi iade uygulanmış harcamaların açıklamasına "kısmi iade sonrası" ifadesini ekle. Böylece ilgili harcamanın orijinal tutarından farklı bir tutarda kaydedilmesinin nedeni anlaşılabilir. Taksitli harcamalarda ise mevcut taksit sıra numarasını ve toplam taksit sayısını açıklamada mutlaka koru.

Dolar kurunun belirlenmesi

Her harcama için JSON dosyasındaki date alanına kaydedilecek nihai tarihe ait Amerikan doları kurunu internet üzerinden güvenilir kaynaklardan araştır. Öncelikli olarak Türkiye Cumhuriyet Merkez Bankası tarafından yayımlanan USD döviz satış kurunu esas al. Tüm işlemlerde aynı kur türünü kullanarak hesaplamaların tutarlı olmasını sağla.

Taksitli alışverişlerde dolar kurunu ürünün ilk satın alındığı tarihe göre belirleme. Her taksitin ödemeye yansıdığı ve JSON dosyasına kaydedildiği tarihteki dolar kurunu kullan. Örneğin haziran ayında satın alınmış bir ürünün kasım ayında ödemeye yansıyan taksiti için haziran ayındaki dolar kurunu değil, kasım ayındaki ilgili kayıt tarihinin dolar kurunu kullan.

Bu kural nedeniyle öncelikle bütün harcamaların kayıt tarihlerini kesinleştir, ardından döviz kurlarını araştır. Bir harcamanın kayıt tarihi değiştirildiğinde o harcamanın usdRate değerini de mutlaka yeniden belirle. Eski tarihe ait dolar kurunu yeni tarihli kayıtta bırakma.

Kayıt tarihi hafta sonuna, resmî tatile veya döviz kurunun yayımlanmadığı başka bir güne denk geliyorsa kayıt tarihinden önceki en yakın iş gününde yayımlanmış olan kuru kullan. Bütün harcamalar için güncel dolar kurunu veya aylık ortalama dolar kurunu kullanma. Aynı kayıt tarihine sahip harcamalar için aynı dolar kurunu kullan.

Dolar kurunu tahmin etme, uydurma veya doğruluğunu teyit edemediğin bir değeri kullanma. Güvenilir bir tarihsel kur verisine ulaşamıyorsan ilgili harcamanın usdRate alanını null olarak bırak ve bu durumu dosyayı teslim ederken bildir.

Dolar kuru, bir Amerikan dolarının kaç Türk lirasına karşılık geldiğini ifade etmelidir. Kur değerini dört ondalık basamak hassasiyetinde kaydet. Harcamanın dolar karşılığını JSON dosyasına ayrı bir alan olarak ekleme. Kişisel harcama takip uygulamam bu değeri amountTL ve usdRate alanlarını kullanarak kendisi hesaplayacaktır.

JSON dosyasının zorunlu veri yapısı

Oluşturacağın JSON dosyası geçerli, hatasız, UTF-8 kodlamasına sahip ve doğrudan bir yazılım tarafından okunabilecek yapıda olmalıdır. Dosyanın ana yapısı bir JSON dizisi olmalı ve bu dizideki her nesne tek bir harcamayı temsil etmelidir. Her harcama nesnesi kesinlikle ve yalnızca aşağıdaki beş alandan oluşmalıdır.
[
  {
    "date": "2026-11-07",
    "category": "Alışveriş",
    "description": "LC Waikiki – 6/6 taksit",
    "amountTL": 600.83,
    "usdRate": 50.0724
  }
]

Yukarıdaki örnek, haziran ayında satın alınmış bir ürünün kasım ayına yansıyan altıncı taksitinin nasıl kaydedilmesi gerektiğini göstermektedir.

"date" alanı harcamanın kayıt tarihini ifade eder. Taksitsiz alışverişlerde orijinal işlem tarihini, taksitli alışverişlerde ilgili taksitin ödemeye yansıdığı tarihi içermelidir. YYYY-MM-DD formatında bir metin değeri olmalıdır.

"category" alanı harcamanın kategorisini ifade eder. Yalnızca daha önce belirtilen kategorilerden birini içeren bir metin değeri olmalıdır.

"description" alanı harcamanın sadeleştirilmiş ve anlaşılır açıklamasını ifade eder. Metin değeri olmalıdır.

"amountTL" alanı Türk lirası cinsinden net harcama tutarını ifade eder. İadeler düşüldükten sonra kalan gerçek harcama tutarı bu alana yazılmalıdır. Taksitli alışverişlerde yalnızca ilgili döneme yansıyan net taksit tutarını içermelidir. İki ondalık basamak hassasiyetinde sayısal bir değer olmalıdır.

"usdRate" alanı date alanında belirtilen kayıt tarihindeki bir Amerikan dolarının Türk lirası karşılığını ifade eder. Dört ondalık basamak hassasiyetinde sayısal bir değer olmalıdır. Doğrulanamayan kur değerleri için null kullanılmalıdır.

JSON anahtarlarının isimlerini ve büyük-küçük harf yapılarını kesinlikle değiştirme. Özellikle amountTL ve usdRate alanlarını örnekteki biçimleriyle birebir kullan. amount_tl, amount_usd, usd_rate, amountUSD veya benzeri alternatif alan isimleri kullanma. Beş zorunlu alanın dışında hiçbir ek alan oluşturma.

Sayısal değerleri metin olarak kaydetme. Ondalık ayırıcı olarak virgül değil nokta kullan. Binlik ayırıcı kullanma. Sayısal alanlara TL, USD, ₺ veya $ gibi para birimi simgeleri ekleme. Harcamaları güncellenmiş kayıt tarihlerine göre eskiden yeniye doğru sırala. Aynı gün içerisinde gerçekleştirilmiş farklı harcamaları ayrı kayıtlar olarak koru.

JSON dosyasının içerisine açıklama metni, analiz sonucu, kategori toplamı, uyarı, yorum satırı veya başka bir üst veri ekleme. Yalnızca harcama kayıtlarından oluşan temiz bir JSON dizisi oluştur. Kredi kartı numarası, müşteri numarası, IBAN, adres ve diğer kişisel bilgileri dosyaya dahil etme.

Son kontrol ve doğrulama

JSON dosyasını oluşturmadan önce hesap ekstresindeki tüm harcamaları yeniden kontrol et. Her işlemin yalnızca bir defa kaydedildiğinden, iadelerin doğru eşleştirildiğinden, tamamen iade edilmiş ve net harcaması kalmamış alışverişlerin kaldırıldığından, kısmi iadelerin doğru tutarlarda düşüldüğünden, taksitlerin doğru işlendiğinden, kategorilerin doğru isimlerle kullanıldığından ve döviz kurlarının güvenilir kaynaklardan alındığından emin ol.

Özellikle taksitli harcamaların kayıt tarihlerini ikinci kez kontrol et. Önceki aylarda satın alınmış ancak mevcut hesap ekstresi döneminde ödemeye yansımış hiçbir taksitin yanlışlıkla geçmiş aylara kaydedilmediğinden emin ol. Her harcamanın usdRate değerinin nihai kayıt tarihiyle uyumlu olduğunu ayrıca doğrula.

JSON dosyasındaki amountTL değerlerinin toplamını hesap ekstresinde belirtilen dönem içi harcama tutarıyla karşılaştır. Bu karşılaştırmada önceki dönem borçlarını ve kredi kartı borcu ödemelerini dikkate alma. Arada fark varsa bunun nedenini araştır. Eşleştirilemeyen iadeler, geçmiş döneme ait iadeler, kampanya kazanımları, nakit iadeler veya taksit yuvarlama farkları gibi nedenlerden kaynaklanan tutar farklılıklarını belirle. Toplam tutarı ekstreyle eşitlemek amacıyla yapay harcama kayıtları oluşturma veya gerçek harcama tutarlarını değiştirme.

Oluşturduğun JSON dosyasını programatik olarak doğrula. Dosyanın geçerli bir JSON dizisi olduğunu, her kaydın yalnızca date, category, description, amountTL ve usdRate alanlarından oluştuğunu, veri tiplerinin doğru olduğunu ve kategori isimlerinin izin verilen kategorilerle birebir eşleştiğini kontrol et. Sıfır veya negatif tutarlı harcama kayıtları oluşturma.

Dosyanın teslim edilmesi

Sonuç olarak bana gerçekten oluşturulmuş ve indirilebilir bir .json dosyası teslim et. JSON içeriğini yalnızca sohbet ekranında kod olarak göstermekle yetinme. Dosyayı "harcamalar_YYYY_MM_DD.json" formatında isimlendir ve dosya adındaki tarih için ilgili ekstrenin hesap kesim tarihini kullan.

Dosyanın yanında toplam net Türk lirası harcama tutarını, doğrulanmış kurlar üzerinden hesaplanabilen toplam dolar karşılığını, oluşturulan harcama kaydı sayısını, tamamen iade edildiği için kaldırılan alışveriş sayısını, kısmi iade uygulanan alışveriş sayısını, eşleştirilemeyen iade tutarlarını ve kayıt tarihi düzeltilen taksitli harcama sayısını kısaca paylaş. Dolar karşılığını yalnızca bu sonuç özetinde göster, JSON dosyasına ekleme.

Kayıt tarihi değiştirilen taksitli alışverişlerin orijinal satın alma tarihlerini ve yeni kayıt tarihlerini ayrıca göster. Hangi tarihlerin kesin, hangilerinin hesaplama yoluyla tahmini olarak belirlendiğini açıkça belirt.

Ekstre ile JSON dosyası arasında tutar farkı varsa bunun nedenini açıkça belirt. Ayrıca doğrulanamayan döviz kurlarını, kullandığın döviz kuru kaynaklarını ve özellikle incelemem gereken şüpheli işlemleri bildir. Bu bilgileri JSON dosyasının içerisine değil, sohbet ekranındaki sonuç açıklamasına yaz.

Bu çalışmada hızdan ziyade doğruluğa öncelik ver. Eksik veri üretme, bilinmeyen bilgileri uydurma, harcamaları gerekçesiz bir şekilde silme ve doğruluğundan emin olmadığın işlemleri kesinleşmiş gibi sunma. Her ay aynı kuralları, aynı kategori isimlerini, aynı taksit tarihi hesaplama mantığını ve aynı beş alanlı JSON veri yapısını eksiksiz koru.`;
}
