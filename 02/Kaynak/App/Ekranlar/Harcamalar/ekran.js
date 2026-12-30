function(t){
  globalThis.addEventListener("coingos:currency-change",()=>t.events.dispatchEvent(new Event("finance:currency-change"))),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(c){
      "use strict";
      let R=[{categoryId:"financing-cost",terms:["gecikme faizi","kredi tahsis ücreti","finansman maliyeti","loan origination fee","late interest"]},{
        categoryId:"housing",terms:["ev kirası","daire kirası","konut kirası","oda kirası","kira","kira ödemesi","kiralık ev","ev kiralama","rent","house rent","apartment rent","konut kredisi","ev kredisi","mortgage","konut taksiti","aidat","apartman aidatı","site aidatı","bina gideri","apartman yönetimi","site yönetimi","ev bakımı","ev onarımı","ev tamiratı","ev tadilatı","tadilat","renovasyon","usta ücreti","tesisatçı","su tesisatçısı","musluk tamiri","boru tamiri","su kaçağı","gider açma","lavabo açma","tuvalet tamiri","sıhhi tesisat","elektrikçi","priz tamiri","elektrik tesisatı","sigorta değişimi","kombi bakımı","kombi tamiri","kombi servisi","petek temizliği","kalorifer bakımı","klima bakımı","klima tamiri","klima servisi","boyacı","badana","duvar boyama","parke döşeme","duvar kağıdı uygulaması","seramik döşeme","fayans döşeme","çatı tamiri","yalıtım","mantolama","su yalıtımı","pencere tamiri","cam değişimi","kapı tamiri","PVC tamiri","panjur tamiri","sineklik montajı","mobilya montajı","ev temizliği","temizlikçi","gündelikçi","cam temizliği","halı yıkama","koltuk yıkama","ilaçlama","böcek ilaçlama","ev dezenfeksiyonu","nakliye","evden eve nakliyat","taşınma","eşya taşıma","nakliyeci","emlakçı","emlak komisyonu","emlakçı komisyonu","tapu harcı","emlak vergisi","çevre temizlik vergisi","DASK","deprem sigortası","ev sigortası","konut sigortası","ev alarmı","güvenlik sistemi","ev güvenlik hizmeti","çilingir","kilit değişimi","anahtar çoğaltma","asansör bakımı","apartman temizliği","bina onarımı","ortak alan gideri","bahçıvan","bahçe bakımı","bahçe düzenleme","peyzaj","çim biçme","bahçe sulama sistemi","çatı izolasyonu","su deposu temizliği","baca temizliği","soba bakımı","kalorifer yakıtı","kömür","odun","ev bakım servisi","kapıcı ücreti","oturma izni site bedeli","home maintenance","home repair","plumber","electrician","house cleaning","moving service","locksmith","property tax","home insurance"]
      },{
        categoryId:"food",terms:["restoran","restorant","restaurant","lokanta","yemek","akşam yemeği","öğle yemeği","sabah kahvaltısı","dışarıda yemek","dinner","lunch","breakfast","kafe","cafe","café","kahveci","kahvehane","çay bahçesi","kahvaltı","serpme kahvaltı","brunch","fast food","hamburger","burger","pizza","döner","tavuk döner","et döner","dürüm","tost","sandviç","lahmacun","pide","kebap","köfte","çiğ köfte","kokoreç","tantuni","midye","mantı","çorba","iskender","sushi","noodle","makarna","pilav","tavuk pilav","ev yemeği","market","süpermarket","bakkal","hipermarket","market alışverişi","groceries","grocery","supermarket","manav","semt pazarı","sebze","meyve","pazarcı","kasap","et","kıyma","tavuk","balık","şarküteri","sucuk","salam","sosis","pastırma","peynir","yumurta","zeytin","fırın","pastane","simit","poğaça","ekmek","börek","kruvasan","açma","baget","tatlı","dondurma","çikolata","cips","kuruyemiş","kek","pasta","baklava","sütlaç","künefe","waffle","lokum","bisküvi","kurabiye","gofret","atıştırmalık","çekirdek","kahve","çay","latte","espresso","americano","cappuccino","filtre kahve","Türk kahvesi","soğuk kahve","ice coffee","mocha","flat white","su","damacana","maden suyu","soda","meyve suyu","gazlı içecek","kola","limonata","ayran","enerji içeceği","smoothie","milkshake","bira","şarap","rakı","viski","kokteyl","votka","cin","alkol","tekila","paket servis","yemek siparişi","online yemek","food delivery","Yemeksepeti","GetirYemek","Trendyol Yemek","Migros Yemek","catering","tabldot","yemekhane","yemek kartı","Multinet","Ticket Restaurant","Sodexo yemek","Pluxee","Setcard","süt","yoğurt","kefir","tereyağı","margarin","pirinç","bulgur","un","şeker","zeytinyağı","ayçiçek yağı","baharat","bakliyat","mercimek","nohut","kuru fasulye","salça","konserve","reçel","bal","tahin","pekmez","granola","yulaf","mısır gevreği","dondurulmuş gıda","hazır yemek","ek gıda","bebek maması","organik gıda","gıda alışverişi","Starbucks","Kahve Dünyası","McDonald's","McDonalds","Burger King","Domino's","Dominos","Pizza Hut","Little Caesars","Popeyes","Arby's","Tavuk Dünyası","Baydöner","HD İskender","Köfteci Yusuf","Simit Sarayı","Kahve Durağı","Espressolab","Gloria Jean's","Caribou Coffee","Arabica Coffee","Mado","Özsüt","Hafız Mustafa","Midpoint","BigChefs","Cookshop","Migros","BİM","A101","ŞOK","CarrefourSA","File Market","Hakmar","Onur Market","Happy Center","Macrocenter","Tarım Kredi Market","GetirBüyük","Migros Sanal Market","İsteGelsin","coffee","tea","snack","bakery","butcher","food","takeaway","takeout","water bottle","juice","candy","ice cream"]
      },{
        categoryId:"transport",terms:["yakıt","benzin","motorin","mazot","dizel","LPG","akaryakıt","benzinlik","yakıt alımı","fuel","gasoline","diesel","şarj istasyonu","araç şarjı","elektrikli araç şarjı","Trugo","ZES","Eşarj","Sharz","otopark","park ücreti","otopark ücreti","vale","valet","parking","İSPARK","BELDE AŞ otopark","otobüs","minibüs","dolmuş","metro","metrobüs","tramvay","Marmaray","toplu taşıma","otobüs bileti","metro bileti","tramvay bileti","Kentkart","İstanbulkart","Ankarakart","İzmirim Kart","Kocaeli Kentkart","ulaşım kartı","otobüs kartı","ulaşım kartı dolumu","akbil","taksi","taxi","BiTaksi","Uber","Martı TAG","şehirlerarası otobüs","tren","tren bileti","YHT","TCDD","uçak","uçak bileti","flight ticket","THY","Türk Hava Yolları","Pegasus","AJet","SunExpress","Metro Turizm","Kamil Koç","Pamukkale Turizm","Nilüfer Turizm","Obilet","Enuygun uçak bileti","vapur","feribot","deniz otobüsü","İDO","BUDO","vapur bileti","feribot bileti","HGS","OGS","otoyol","köprü geçişi","tünel geçişi","otoyol ücreti","Avrasya Tüneli","Osmangazi Köprüsü","Yavuz Sultan Selim Köprüsü","Kuzey Marmara Otoyolu","oto servis","araç bakımı","araba bakımı","yağ değişimi","periyodik bakım","oto tamirci","araç tamiri","oto sanayi","kaporta","motor tamiri","fren değişimi","fren balatası","debriyaj değişimi","şanzıman tamiri","rot balans","lastik","oto lastik","kış lastiği","yaz lastiği","lastik değişimi","lastik tamiri","akü","silecek","oto yedek parça","motor yağı","antifriz","cam suyu","filtre değişimi","oto aksesuar","araç aksesuarı","oto yıkama","araç yıkama","araba yıkama","oto kuaför","detailing","araç detaylı temizlik","pasta cila","seramik kaplama","trafik sigortası","kasko","araç sigortası","MTV","motorlu taşıtlar vergisi","TÜVTÜRK","egzoz muayenesi","araç muayenesi","plaka değişimi","ruhsat yenileme","araç tescili","rent a car","araç kiralama","araba kiralama","car rental","Avis","Budget araç kiralama","Sixt","Enterprise araç kiralama","Garenta","Yolcu360","scooter","Martı scooter","elektrikli scooter","bisiklet kiralama","elektrikli bisiklet kiralama","bisiklet tamiri","bisiklet bakımı","trafik cezası","park cezası","hız cezası","radar cezası","HGS cezası","çekici","oto çekici","yol yardım","Shell","Opet","Petrol Ofisi","BP","TotalEnergies","Aytemiz","GO Akaryakıt","Alpet","Lukoil","bus ticket","train ticket","public transport","car wash","car service","toll","airport transfer","havaalanı transferi","servis ücreti ulaşım","personel servisi","bagaj ücreti","ek bagaj","araç satın alma","otomobil satın alma","motosiklet satın alma","motosiklet bakımı","motosiklet yakıtı","motosiklet ekipmanı"]
      },{
        categoryId:"shopping",terms:["alışveriş","shopping","giyim","kıyafet","tişört","t-shirt","tshirt","gömlek","pantolon","kot pantolon","jean","kazak","sweatshirt","hoodie","mont","ceket","kaban","palto","elbise","etek","şort","eşofman","tayt","iç giyim","iç çamaşırı","çorap","pijama","mayo","bikini","takım elbise","kravat","yelek","hırka","yağmurluk","ayakkabı","spor ayakkabı","sneaker","bot","çizme","terlik","sandalet","topuklu ayakkabı","aksesuar","saat","kol saati","akıllı saat","güneş gözlüğü","gözlük","çanta","sırt çantası","cüzdan","kemer","şapka","atkı","bere","eldiven","eşarp","şal","takı","kolye","yüzük","bileklik","küpe","mücevher","bijuteri","elektronik","telefon","cep telefonu","akıllı telefon","iPhone","tablet","iPad","bilgisayar","laptop","notebook","MacBook","televizyon","TV satın alma","kamera","fotoğraf makinesi","aksiyon kamerası","drone","kulaklık","şarj aleti","powerbank","kablo","USB kablo","adaptör","klavye","mouse","fare","monitör","ekran kartı","işlemci","RAM","SSD","HDD","anakart","bilgisayar kasası","güç kaynağı","yazıcı","toner","kartuş","modem satın alma","router","hoparlör","mikrofon","telefon kılıfı","ekran koruyucu","telefon tamiri","bilgisayar tamiri","ekran değişimi","batarya değişimi","beyaz eşya","buzdolabı","çamaşır makinesi","bulaşık makinesi","fırın satın alma","ocak","derin dondurucu","kurutma makinesi","klima satın alma","airfryer","air fryer","blender","mikser","tost makinesi","kahve makinesi","kettle","su ısıtıcısı","süpürge","robot süpürge","ütü","vantilatör","hava temizleyici","mobilya","koltuk","kanepe","masa","sandalye","dolap","yatak","kitaplık","gardırop","komodin","sehpa","TV ünitesi","çalışma masası","ofis koltuğu","yatak baza","yatak başlığı","perde","halı","nevresim","yastık","battaniye","havlu","yorgan","çarşaf","masa örtüsü","tencere","tava","tabak","bardak","çatal","kaşık","bıçak","çaydanlık","termos","saklama kabı","mutfak gereçleri","tablo","vazo","biblo","avize","abajur","dekoratif ürün","mum","oda kokusu","duvar saati","dekorasyon","deterjan","bulaşık tableti","çamaşır suyu","yüzey temizleyici","çöp poşeti","kağıt havlu","tuvalet kağıdı","bulaşık süngeri","temizlik bezi","yumuşatıcı","bulaşık deterjanı","çamaşır deterjanı","ev temizlik ürünleri","matkap","tornavida","alet çantası","vida","el aletleri","çekiç","pense","metre","ampul","LED ampul","uzatma kablosu","pil","yapı market","dambıl","spor ekipmanı","yoga matı","spor çantası","direnç bandı","koşu bandı","spor malzemesi","futbol topu","basketbol topu","tenis raketi","bisiklet satın alma","hediye","hediyelik eşya","çiçek","buket","hediye paketi","oyuncak","bebek bezi","bebek arabası","bebek kıyafeti","çocuk kıyafeti","valiz","bavul","Zara","H&M","LC Waikiki","LCW","Mavi","Koton","DeFacto","Nike","Adidas","Puma","New Balance","Skechers","FLO","InStreet","Boyner","Beymen","Mango","Pull&Bear","Bershka","Stradivarius","Colin's","Fabrika","Decathlon","MediaMarkt","Teknosa","Vatan Bilgisayar","İtopya","İncehesap","Apple Store","Samsung Store","IKEA","English Home","Madame Coco","Koçtaş","Karaca","Paşabahçe","Evidea","Vivense","Bellona","İstikbal","Enza Home","Amazon","Trendyol","Hepsiburada","n11","AliExpress","Temu","Pazarama","Çiçeksepeti","Dolap uygulaması","Gardrops","clothing","shoes","electronics","furniture","home goods","gift","appliance","kitchenware"]
      },{
        categoryId:"entertainment",terms:["eğlence","sosyal yaşam","sinema","sinema bileti","film bileti","Paribu Cineverse","movie ticket","cinema","tiyatro","tiyatro bileti","oyun bileti","konser","festival","müzik festivali","konser bileti","stand-up","stand up","komedi gösterisi","performans gösterisi","gösteri bileti","opera","bale","müzikal","sirk","kutu oyunu","masa oyunu","kart oyunu","board game","boardgame","oyun gecesi","board game night","video oyunu","bilgisayar oyunu","oyun satın alma","Steam","Epic Games","PlayStation Store","Xbox","Xbox Game Pass","Game Pass","PlayStation Plus","PS Plus","Nintendo eShop","GOG","EA Play","Ubisoft+","Roblox","DLC","battle pass","oyun içi satın alma","skin","oyun parası","oyun aboneliği","Netflix","Disney+","Disney Plus","Max","HBO Max","Prime Video","Amazon Prime Video","MUBI","BluTV","Exxen","tabii","Gain","TOD","dijital yayın","film aboneliği","Spotify","Apple Music","YouTube Music","Deezer","Tidal","fizy","müzik aboneliği","sosyalleşme","buluşma","arkadaş buluşması","oyun etkinliği","quiz night","bilgi yarışması","etkinlik","etkinlik bileti","sosyal etkinlik","networking etkinliği","bar","pub","gece kulübü","club","disko","canlı müzik","meyhane eğlencesi","karaoke","maç bileti","stadyum","kombine","spor müsabakası","basketbol maçı bileti","futbol maçı bileti","spor salonu","gym","fitness","fitness üyeliği","gym membership","halı saha","tenis","yüzme","pilates","yoga","crossfit","spor salonu üyeliği","dans gecesi","buz pateni","bowling","bilardo","lunapark","go-kart","gokart","paintball","kaçış odası","escape room","VR oyun","eğlence merkezi","aquapark","su parkı","tema parkı","trambolin parkı","müze","müze kart","Müzekart","sergi","sanat galerisi","ören yeri","müze bileti","hayvanat bahçesi","akvaryum ziyareti","puzzle","maket","koleksiyon","LEGO","hobi malzemeleri","modelcilik","koleksiyon kartı","figür koleksiyonu","tuval","resim malzemeleri","boyama seti","seramik hobisi","örgü ipi","müzik aleti","gitar","piyano","bağlama","keman","ukulele","davul seti","tatil","tur","gezi","tur paketi","günübirlik gezi","seyahat turu","tur rezervasyonu","otel","hotel","hostel","pansiyon","bungalov","Airbnb","tatil köyü","resort","konaklama","Booking.com","Hotels.com","Etstur","Jolly Tur","TatilBudur","Tatilsepeti","kamp","kamp alanı","kamp ücreti","çadır","kamp ekipmanı","piknik","trekking","doğa gezisi","kayak","kayak merkezi","rafting","dalış","tekne turu","yamaç paraşütü","doğum günü organizasyonu","parti","kutlama","organizasyon bileti","Twitch aboneliği","Patreon","YouTube Premium","içerik üyeliği","Discord Nitro","Biletix","Biletinial","Passo","Bubilet","Mobilet","Bugece","Tinder","Bumble","dating uygulaması","arkadaşlık uygulaması aboneliği","internet kafe","oyun salonu","playstation cafe","game cafe","internet cafe","hobi aboneliği","concert","festival ticket","theatre","museum","vacation","holiday","accommodation","entertainment","gaming","streaming"]
      },{
        categoryId:"health",terms:["sağlık","doktor","muayene","doktor randevusu","poliklinik","uzman doktor","aile hekimi","hastane","özel hastane","devlet hastanesi","klinik","sağlık merkezi","acil servis","hasta katılım payı","muayene katılım payı","ilaç","eczane","reçete","antibiyotik","ağrı kesici","ateş düşürücü","öksürük şurubu","burun spreyi","göz damlası","kulak damlası","alerji ilacı","mide ilacı","tansiyon ilacı","reçeteli ilaç","dişçi","diş hekimi","diş dolgusu","kanal tedavisi","implant","diş çekimi","diş taşı temizliği","diş teli","ortodonti","diş kaplama","diş protezi","diş tedavisi","diş muayenesi","diş röntgeni","göz doktoru","göz muayenesi","numaralı gözlük","reçeteli gözlük","gözlük camı","kontakt lens","lens","lens suyu","lens solüsyonu","optik muayene","psikolog","psikiyatrist","psikoterapi","psikolojik danışmanlık","terapi","psikolojik destek","fizyoterapi","fizyoterapist","fizik tedavi","rehabilitasyon","medikal masaj","kan tahlili","laboratuvar","tahlil","idrar tahlili","kan testi","sağlık testi","MR","MRI","röntgen","ultrason","tomografi","EKG","EEG","mamografi","endoskopi","kolonoskopi","biyopsi","patoloji","aşı","check-up","checkup","sağlık taraması","sağlık kontrolü","ameliyat","cerrahi müdahale","tıbbi operasyon","anestezi","hastane yatışı","diyetisyen","beslenme uzmanı","beslenme danışmanlığı","vitamin","multivitamin","mineral takviyesi","magnezyum","omega 3","omega-3","probiyotik","gıda takviyesi","D vitamini","B12 vitamini","demir takviyesi","medikal","tansiyon aleti","ateş ölçer","bandaj","yara bandı","gazlı bez","antiseptik","medikal maske","ortopedik tabanlık","işitme cihazı","tekerlekli sandalye","koltuk değneği","kan şekeri ölçüm cihazı","glukometre","özel sağlık sigortası","sağlık sigortası","tamamlayıcı sağlık sigortası","TSS","ÖSS","evde sağlık hizmeti","evde hasta bakımı","hemşire","ambulans","hasta nakli","veteriner","hayvan aşısı","hayvan tedavisi","veteriner kliniği","kedi aşısı","köpek aşısı","kısırlaştırma","hayvan ilacı","saç tedavisi","dermatolog","cildiye","dermatoloji","kulak burun boğaz","KBB","kardiyoloji","ortopedi","nöroloji","jinekolog","ürolog","çocuk doktoru","gebelik kontrolü","doğum masrafı","medical","healthcare","doctor","pharmacy","medicine","dentist","hospital","therapy","health insurance","vet"]
      },{
        categoryId:"personal-care",terms:["kişisel bakım","berber","kuaför","barber","haircut","hairdresser","saç tıraşı","saç traşı","sakal tıraşı","sakal traşı","tıraş","traş","saç kesimi","sakal kesimi","fön","saç şekillendirme","saç boyama","saç açma","röfle","ombre","balayage","perma","saç bakımı","şampuan","shampoo","saç kremi","saç maskesi","saç spreyi","saç boyası","keratin","saç serumu","saç yağı","saç jölesi","wax","saç köpüğü","kuru şampuan","tarak","saç fırçası","saç tokası","tıraş köpüğü","traş köpüğü","tıraş jeli","tıraş bıçağı","jilet","sakal yağı","tıraş makinesi","traş makinesi","after shave","aftershave","tıraş losyonu","yüz kremi","nemlendirici","cilt serumu","tonik","peeling","yüz maskesi","yüz temizleme jeli","yüz temizleyici","misel su","makyaj temizleyici","göz kremi","dudak balmı","dudak nemlendiricisi","vücut losyonu","duş jeli","sabun","vücut kremi","vücut peelingi","banyo lifi","el kremi","ayak kremi","diş macunu","diş fırçası","elektrikli diş fırçası","ağız bakım suyu","diş ipi","ağız gargarası","deodorant","roll-on","roll on","ter önleyici","ıslak mendil","hijyenik ped","tampon","menstrual kap","kişisel hijyen","kulak çubuğu","pamuk","makyaj pamuğu","parfüm","perfume","kolonya","eau de parfum","eau de toilette","body mist","kozmetik","makyaj","fondöten","ruj","maskara","rimel","allık","kapatıcı","concealer","pudra","eyeliner","göz kalemi","far","kaş kalemi","makyaj fırçası","makyaj süngeri","highlighter","bronzer","makyaj sabitleyici","güzellik salonu","güzellik merkezi","cilt bakımı","cilt bakımı seansı","kaş alımı","kaş laminasyonu","kirpik lifting","ipek kirpik","manikür","pedikür","oje","aseton","protez tırnak","kalıcı oje","tırnak makası","tırnak törpüsü","lazer epilasyon","ağda","epilasyon","tüy alımı","tüy dökücü krem","SPA","hamam","sauna","rahatlama masajı","masaj","wellness","güneş kremi","güneş losyonu","bronzlaştırıcı","SPF krem","saç kurutma makinesi","saç düzleştirici","saç maşası","epilasyon cihazı","kuru temizleme","terzi","kıyafet tadilatı","paça kısaltma","ütü hizmeti","ayakkabı tamiri","ayakkabı boyama","Gratis","Watsons","Rossmann","Sephora","Yves Rocher","Flormar","Golden Rose","MAC Cosmetics","Kiko Milano","The Body Shop","Lush","Bath & Body Works","personal care","skincare","cosmetics","shaving cream","toothpaste","toothbrush","body wash","nail care","dry cleaning"]
      },{
        categoryId:"bills",terms:["fatura","faturalar","elektrik faturası","elektrik tüketimi","elektrik bedeli","elektrik ödemesi","SEDAŞ","SEPAŞ","Enerjisa","CK Boğaziçi Elektrik","Aydem","Gediz Elektrik","su faturası","su tüketimi","kanalizasyon bedeli","İSU","İSKİ","ASKİ","İZSU","BUSKİ","doğalgaz faturası","doğal gaz faturası","doğalgaz","doğal gaz","gaz faturası","İZGAZ","İGDAŞ","Başkentgaz","Bursagaz","İzmirgaz","internet faturası","internet","fiber internet","ADSL","VDSL","ev interneti","internet paketi","telefon faturası","mobil fatura","GSM faturası","hat ücreti","mobil paket","konuşma paketi","internet ek paketi","TL yükleme","kontör","kontör yükleme","ev telefonu","sabit hat","telefon hattı","Kablo TV","Türksat","Digiturk","D-Smart","D Smart","Tivibu","TV aboneliği","Turkcell","Vodafone","Türk Telekom","TurkNet","Superonline","Millenicom","Netspeed","Comnet","Kablonet","iCloud","iCloud+","Google One","Dropbox","OneDrive","bulut depolama","bulut depolama aboneliği","VPN","antivirüs","antivirus","şifre yöneticisi","NordVPN","ExpressVPN","Bitdefender","Kaspersky","Norton","1Password","Bitwarden","yazılım aboneliği","Microsoft 365","Office 365","Adobe Creative Cloud","Adobe Photoshop aboneliği","Canva Pro","Figma aboneliği","Notion aboneliği","ChatGPT Plus","ChatGPT Pro","Claude Pro","Gemini Advanced","AI aboneliği","domain","hosting","sunucu","alan adı","SSL","web barındırma","VPS","Cloudflare","GoDaddy","Namecheap","Natro","Turhost","EFT ücreti","havale ücreti","FAST ücreti","banka komisyonu","kredi kartı aidatı","kart aidatı","hesap işletim ücreti","ATM işlem ücreti","para çekme komisyonu","banka işlem ücreti","hat açma bedeli","bağlantı ücreti","aktivasyon bedeli","fatura gecikme bedeli","fatura gecikme faizi","yeniden bağlantı ücreti","elektrik aboneliği","su aboneliği","doğalgaz aboneliği","internet aboneliği","telefon aboneliği","utility bill","electricity bill","water bill","gas bill","internet bill","phone bill","mobile plan","cloud storage","software subscription","bank fee"]
      },{
        categoryId:"education",terms:["eğitim","kişisel gelişim","kitap","roman","e-kitap","ebook","sesli kitap","ders kitabı","kişisel gelişim kitabı","test kitabı","soru bankası","deneme sınavı","çocuk kitabı","çizgi roman","ansiklopedi","sözlük","kırtasiye","defter","kalem","silgi","dosya","ajanda","not defteri","kurşun kalem","tükenmez kalem","fosforlu kalem","uçlu kalem","kalemtıraş","cetvel","okul çantası","fotokopi","ders notu","çıktı alma","Udemy","Coursera","Skillshare","edX","LinkedIn Learning","BTK Akademi","online kurs","çevrim içi eğitim","uzaktan eğitim","online eğitim","İngilizce kursu","yabancı dil kursu","Almanca kursu","Fransızca kursu","dil kursu","Duolingo","Cambly","Preply","Busuu","Babbel","italki","Rosetta Stone","yazılım kursu","kodlama kursu","tasarım kursu","mesleki eğitim","uzmanlık eğitimi","Excel eğitimi","dijital pazarlama eğitimi","SEO eğitimi","okul ücreti","üniversite harcı","öğrenim ücreti","okul kaydı","okul taksiti","kreş ücreti","anaokulu ücreti","özel okul","özel ders","etüt","dershane","matematik dersi","öğretmen ücreti","sınav ücreti","ÖSYM","YDS","YÖKDİL","KPSS","ALES","IELTS","TOEFL","YKS","TYT","AYT","LGS","DGS","SAT sınavı","sınav başvurusu","sertifika","sertifika programı","sertifika sınavı","belgelendirme","mesleki yeterlilik belgesi","eğitim semineri","webinar","konferans","zirve","eğitim kongresi","workshop","atölye","fotoğrafçılık eğitimi","seramik kursu","resim kursu","dans kursu","yemek kursu","gitar dersi","piyano dersi","şan dersi","müzik kursu","keman dersi","sürücü kursu","ehliyet kursu","direksiyon dersi","kariyer danışmanlığı","mentorluk","kariyer koçluğu","eğitim uygulaması","öğrenme platformu","eğitim aboneliği","Quizlet","Khan Academy","MasterClass","Blinkist","Storytel","Audible","Kindle Unlimited","dergi","akademik yayın","makale aboneliği","eğitim yayını","gazete aboneliği","D&R","Kitapyurdu","İdefix","BKM Kitap","Kidega","Pandora Kitabevi","kitabevi","sahaf","book","course","tuition","stationery","education","language course","online course","exam fee","training","certification"]
      },{
        categoryId:"other",terms:["diğer","bağış","yardım","sadaka","zekat","fitre","hayır kurumu","vakıf bağışı","dernek bağışı","Kızılay bağışı","AFAD bağışı","sokak hayvanı bağışı","aile yardımı","harçlık","maddi destek","çocuk harçlığı","aile desteği","nafaka","kedi maması","köpek maması","kuş yemi","balık yemi","hayvan maması","kedi kumu","hayvan aksesuarı","kedi oyuncağı","köpek tasması","pet shop","petshop","evcil hayvan bakımı","hayvan kuaförü","pet oteli","köpek gezdirme","akvaryum malzemesi","noter","noter ücreti","vekaletname","vekâletname","pasaport","pasaport harcı","kimlik yenileme","kimlik harcı","ehliyet harcı","ehliyet yenileme","belge ücreti","vize","vize ücreti","yurt dışı çıkış harcı","apostil","tercüme","yeminli tercüman","avukat","avukatlık ücreti","mahkeme masrafı","dava masrafı","icra masrafı","hukuki danışmanlık","kargo","kurye","posta","PTT","gönderi ücreti","Yurtiçi Kargo","Aras Kargo","MNG Kargo","Sürat Kargo","UPS","DHL","FedEx","Trendyol Express","HepsiJET","gelir vergisi","vergi ödemesi","damga vergisi","vergi cezası","idari para cezası","diğer ceza ödemesi","düğün takısı","bayram harçlığı","düğün yardımı","nişan takısı","cenaze masrafı","seyahat sigortası","hayat sigortası","ferdi kaza sigortası","bireysel sorumluluk sigortası","muhasebeci","mali müşavir","muhasebe ücreti","dernek aidatı","sendika aidatı","meslek odası aidatı","sigara","tütün","puro","nargile tütünü","çakmak","nikotin ürünü","muhtelif gider","çeşitli gider","tanımsız harcama","sınıflandırılamayan gider","donation","charity","pet food","legal fee","notary","shipping","postage","passport fee","visa fee","miscellaneous"]
      }];
      function F(ze){
        return String(ze).toLocaleLowerCase("tr-TR").replace(/ı/g,"i").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim().replace(/\s+/g," ")
      }
      let Y=R.flatMap(ze=>[...new Map(ze.terms.map(Ve=>[F(Ve),Ve])).entries()].map(([Ve,Oe])=>({
        categoryId:ze.categoryId,term:Oe,text:Ve,words:Ve.split(" ")
      }))),ce=new Set(["a","e","ya","ye","da","de","ta","te","dan","den","tan","ten","i","u","yi","yu","in","un","nin","nun","im","um","si","su"]);
      function te(ze,Ve){
        return ze===Ve||Ve.length>=4&&ze.startsWith(Ve)&&ce.has(ze.slice(Ve.length))
      }
      function T(ze,Ve=3){
        let Oe=F(ze);
        if(!Oe)return[];
        let We=Oe.split(" "),tt=new Map;
        for(let W of Y){
          let L=!1;
          for(let Z=0;
          Z<=We.length-W.words.length&&!L;
          Z++)L=W.words.every((ge,K)=>te(We[Z+K],ge));
          if(!L)continue;
          let A=(Oe===W.text?1e4:0)+W.words.length*100+W.text.length,z=tt.get(W.categoryId);
          (!z||A>z.score)&&tt.set(W.categoryId,{
            categoryId:W.categoryId,term:W.term,score:A
          })
        }
        return[...tt.values()].sort((W,L)=>L.score-W.score).slice(0,Ve)
      }
      let me={
        suggest:T,normalize:F
      };
      c.ExpenseSuggestions=me
    })(typeof a<"u"?a:globalThis)
  }),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(c){
      "use strict";
      let R=c.FinanceCore,F=te=>JSON.stringify([te.date,te.category,te.description,te.amountKurus,te.rateMicros]);
      function Y(te,T=[],{
        includeDuplicates:me=!1,makeId:ze=()=>crypto.randomUUID()
      }
      ={}){
        let Ve;
        try{
          Ve=JSON.parse(String(te).replace(/^\uFEFF/,""))
        }catch{
          throw Error("JSON dosyası okunamadı. Geçerli bir JSON listesi seçin.")
        }
        if(!Array.isArray(Ve)||!Ve.length)throw Error("Dosya, en az bir harcama içeren JSON listesi olmalı.");
        if(Ve.length>5e3)throw Error("Tek dosyada en fazla 5.000 harcama ekleyebilirsiniz.");
        let Oe=new Map(T.map(A=>[A.id,A])),We=new Set(T.map(F)),tt=[],W=0;
        Ve.forEach((A,z)=>{
          try{
            if(!A||typeof A!="object"||Array.isArray(A))throw Error("Harcama bir nesne olmalı.");
            if(typeof A.description!="string"||!A.description.trim()||A.description.trim().length>160)throw Error("description: 1–160 karakterlik açıklama girin.");
            let Z=A.date;
            if(typeof Z=="string"&&/^\d{2}\.\d{2}\.\d{4}$/.test(Z)&&(Z=Z.slice(6)+"-"+Z.slice(3,5)+"-"+Z.slice(0,2)),!R.validDate(Z||""))throw Error("date: GG.AA.YYYY veya YYYY-AA-GG biçiminde geçerli tarih girin.");
            let ge=R.categories.find(bt=>typeof A.category=="string"&&(bt.id===A.category.trim()||bt.name.toLocaleLowerCase("tr-TR")===A.category.trim().toLocaleLowerCase("tr-TR")));
            if(!ge)throw Error("category: listedeki geçerli kategorilerden birinin adını veya kimliğini girin.");
            if(!["string","number"].includes(typeof A.amountTL))throw Error("amountTL: TL tutarını girin.");
            if(!["string","number"].includes(typeof A.usdRate))throw Error("usdRate: işlem tarihindeki USD/TL kurunu girin.");
            let K,wt;
            try{
              K=R.parseDecimal(A.amountTL,2)
            }catch(bt){
              throw Error("amountTL: "+bt.message)
            }
            try{
              wt=R.parseDecimal(A.usdRate,6)
            }catch(bt){
              throw Error("usdRate: "+bt.message)
            }
            if(A.id!==void 0&&(typeof A.id!="string"||!A.id.trim()||A.id.length>=100||A.id.startsWith("demo-")))throw Error("id: en fazla 99 karakterlik benzersiz bir metin olmalı.");
            let Pt={
              id:A.id||ze(),date:Z,category:ge.id,description:A.description.trim(),amountKurus:K,rateMicros:wt,nativeCurrency:"TRY",nativeAmount:A.nativeAmount,historicalRate:A.historicalRate,estimated:!!A.estimated
            };
            if(!R.validRecord(Pt))throw Error("Harcama alanlarını kontrol edin.");
            if(!Number.isSafeInteger(R.usdCents(K,wt)))throw Error("USD karşılığı izin verilen aralığı aşıyor.");
            let ut=Oe.get(Pt.id),it=F(Pt);
            if(ut){
              if(F(ut)!==it)throw Error("Aynı id ile farklı bir kayıt var; üzerine yazılmadı.");
              W++;
              return
            }
            if(!me&&We.has(it)){
              W++;
              return
            }
            We.add(it),Oe.set(Pt.id,Pt),tt.push(Pt)
          }catch(Z){
            throw Error(z+1+". kayıt: "+Z.message)
          }
        });
        let L=A=>{
          let z=A.reduce((Z,ge)=>Z+BigInt(ge),0n);
          if(z>BigInt(Number.MAX_SAFE_INTEGER))throw Error("Dosyanın toplam tutarı izin verilen aralığı aşıyor.");
          return Number(z)
        };
        return{
          records:tt,total:Ve.length,duplicates:W,amountKurus:L(tt.map(A=>A.amountKurus)),usdCents:L(tt.map(A=>R.usdCents(A.amountKurus,A.rateMicros)))
        }
      }
      let ce={
        prepare:Y
      };
      c.ExpenseImport=ce
    })(typeof a<"u"?a:globalThis)
  }),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      let c=a.FinanceLedgerConfig||{},{
        parseDecimal:R,usdCents:F,validDate:Y
      }
      =n,ce=c.categories||n.categories,te=pe=>n.validRecord(pe,ce),T=pe=>e.getElementById(pe),me=(pe,Le)=>n.formatMoney(pe,Le),ze=pe=>new Intl.NumberFormat("tr-TR",{
        minimumFractionDigits:2,maximumFractionDigits:6
      }).format(pe/1e6),Ve=pe=>n.formatDate(pe),Oe=(pe,Le)=>new Intl.NumberFormat("tr-TR",{
        useGrouping:!1,maximumFractionDigits:Le
      }).format(pe/10**Le),We=pe=>String(pe).replace(/[&<>"']/g,Le=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[Le]),tt=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),W=c.storageKey||"finance.transactions.v1",L=T("incomeYear")||T("expenseYear"),A=T("incomeMonth")||T("expenseMonth"),z=!!(L&&A),Z=["January","February","March","April","May","June","July","August","September","October","November","December"];
      function ge(pe){
        return z?(L.value==="all"||pe.slice(0,4)===L.value)&&(A.value==="all"||Number(pe.slice(5,7))===Number(A.value)):pe.slice(0,7)===T("monthFilter").value
      }
      function K(){
        if(!z)return;
        let pe=L.value||"all",Le=Number(new Intl.DateTimeFormat("en",{
          timeZone:"Europe/Istanbul",year:"numeric"
        }).format(new Date));
        L.replaceChildren(new Option("All Time","all"));
        for(const Ie of globalThis.RulesMechanisms.years(c.storageKey?"income":"expenses"))L.add(new Option(String(Ie),String(Ie)));
        L.value=[...L.options].some(Ie=>Ie.value===pe)?pe:"all"
      }
      function wt(){
        if(!z)return T("monthFilter").value===tt.slice(0,7)?tt:T("monthFilter").value+"-01";
        if(L.value==="all"&&A.value==="all")return tt;
        let pe=L.value==="all"?tt.slice(0,4):L.value,Le=A.value==="all"?"01":A.value.padStart(2,"0"),Ie=pe+"-"+Le+"-01";
        return Ie.slice(0,7)===tt.slice(0,7)?tt:Ie
      }
      function Pt(pe){
        if(!z){
          T("monthFilter").value=pe.slice(0,7);
          return
        }
        ge(pe)||(L.value=[...L.options].some(Le=>Le.value===pe.slice(0,4))?pe.slice(0,4):"all",A.value=String(Number(pe.slice(5,7))))
      }
      let ut=[],it=!1,bt=[],St=!0,Rt=null,$t=null,ea=!1;
      function Ja(pe){
        T("storageWarning").hidden=!1,T("storageWarning").textContent=pe
      }
      function Pa(){
        return c.demoRows?c.demoRows.map((pe,Le)=>({
          ...pe,id:"demo-"+Le
        })):[["2026-12-05","food","Market alışverişi",185050,4e7],["2026-12-04","transport","Akaryakıt",15e4,405e5],["2026-12-04","shopping","Kışlık alışveriş",249990,4e7],["2026-12-03","entertainment","Dijital platform aboneliği",22990,4e7],["2026-12-03","health","Eczane",48575,4e7],["2026-12-02","bills","Elektrik faturası",92e3,4e7],["2026-12-02","other","Evcil hayvan maması",67500,4e7],["2026-12-01","housing","Aralık ayı kira ödemesi",18e5,4e7],["2026-12-01","food","Akşam yemeği",86e3,4e7]].map(([pe,Le,Ie,ft,dt],Te)=>({
          id:"demo-"+Te,date:pe,category:Le,description:Ie,amountKurus:ft,rateMicros:dt
        }))
      }
      function Ma(){
        try{
          let pe=a.FinanceStore.getItem(W);
          if(pe!==null){
            let Le=JSON.parse(pe);
            if(Le.version!==1||!Array.isArray(Le.records)||!Le.records.every(te)||new Set(Le.records.map(Ie=>Ie.id)).size!==Le.records.length)throw Error("invalid");
            bt=Le.records,St=!1;
            return
          }
        }catch{
          ea=!0,Ja("Yerel kayıtlar okunamadı. Mevcut kayıtların üzerine yazmamak için kayıt işlemi durduruldu. Görüntülenen kayıtlar yalnızca örnektir."),T("saveTransaction").disabled=!0
        }
        bt=Pa()
      }
      async function It(pe){
        if(ea)return!1;
        try{
          return await a.FinanceStore.setItem(W,JSON.stringify({
            version:1,records:pe
          })),!0
        }catch{
          return Ja("İşlem kaydedilemedi. Cihazdaki depolama alanı kullanılamıyor veya dolu. Formdaki bilgileri koruduk; kaydedildi olarak işaretlemedik."),!1
        }
      }
      function Qt(){
        return[...St&&it?[]:bt,...ut].filter(pe=>ge(pe.date))
      }
      function Me(){
        let pe=T("searchFilter").value.trim().toLocaleLowerCase("tr-TR");
        return Qt().filter(Le=>(T("categoryFilter").value==="all"||Le.category===T("categoryFilter").value)&&Le.description.toLocaleLowerCase("tr-TR").includes(pe)).sort((Le,Ie)=>Ie.date.localeCompare(Le.date)||Ie.id.localeCompare(Le.id))
      }
      let Ze=pe=>pe.reduce((Le,Ie)=>Le+(Ie.expenseKurus??Ie.amountKurus),0),vt=pe=>pe.reduce((Le,Ie)=>Le+(Ie.expenseKurus??Ie.amountKurus?F(Ie.expenseKurus??Ie.amountKurus,Ie.rateMicros):0),0);
      function zt(){
        for(let pe of["categoryFilter","inputCategory"]){
          let Le=T(pe),Ie=ce.find(dt=>dt.id===Le.value),ft=n.categoryIcon(Ie);
          Le.classList.toggle("expense-category-select",!!ft),ft?Le.style.setProperty("--category-icon",'url("data:image/svg+xml,'+encodeURIComponent(ft)+'")'):Le.style.removeProperty("--category-icon")
        }
      }
      a.addEventListener("finance:currency-change",Ut);
      function Ut(){
        zt();
        let pe=Qt(),Le=Me(),Ie=ce.map(Te=>({
          ...Te,try:Ze(pe.filter(pt=>pt.category===Te.id)),usd:vt(pe.filter(pt=>pt.category===Te.id))
        })),ft=Ie.reduce((Te,pt)=>pt.try>Te.try?pt:Te,{
          try:0,name:"—"
        });
        T("totalTry").textContent=me(vt(pe),"USD"),T("totalUsd").textContent=me(vt(pe),"USD"),T("transactionCount").textContent=String(pe.length),T("topCategory").textContent=ft.name,T("topCategory").style.fontSize="21px",T("resultCount").textContent=Le.length+" işlem listeleniyor",T("demoBadge").hidden=!St||it,T("transactionRows").innerHTML=Le.map(Te=>{
          let pt=ce.find(ia=>ia.id===Te.category);
          return Te.source==="debt-payment"?'<tr data-rules-flow="'+We(Te.id)+'"><td>'+Ve(Te.date)+'</td><td class="tx-description" title="'+We(Te.description)+'">'+We(Te.description)+(Te.debtName?'<div class="balance-sub"><span data-i18n-user>'+We(Te.debtName)+"</span>"+(Te.installmentNumber?" — "+Te.installmentNumber+". Taksit":"")+"</div>":"")+'</td><td><span class="tx-category">'+(n.categoryIcon(pt)||'<i class="dot" style="--dot:'+pt.color+'"></i>')+We(Te.categoryLabel||"Faiz / Masraf")+'</span></td><td class="tx-num">'+me(Te.amountKurus?F(Te.amountKurus,Te.rateMicros):0,"USD")+'</td><td class="tx-num tx-muted">'+ze(Te.rateMicros)+'</td><td class="tx-num tx-usd">'+me(F(Te.amountKurus,Te.rateMicros),"USD")+"</td><td></td></tr>":"<tr><td>"+Ve(Te.date)+'</td><td class="tx-description" title="'+We(Te.description)+'">'+We(Te.description)+'</td><td><span class="tx-category">'+(n.categoryIcon(pt)||'<i class="dot" style="--dot:'+pt.color+'"></i>')+pt.name+'</span></td><td class="tx-num">'+me(Te.amountKurus?F(Te.amountKurus,Te.rateMicros):0,"USD")+'</td><td class="tx-num tx-muted">'+ze(Te.rateMicros)+'</td><td class="tx-num tx-usd">'+me(F(Te.amountKurus,Te.rateMicros),"USD")+'</td><td><div class="tx-row-actions"><button class="tx-icon-button" data-edit="'+We(Te.id)+'" aria-label="'+We(Te.description)+' işlemini düzenle"><svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z"/></svg></button><button class="tx-icon-button danger" data-delete="'+We(Te.id)+'" aria-label="'+We(Te.description)+' işlemini sil"><svg viewBox="0 0 24 24"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div></td></tr>'
        }).join(""),T("emptyState").hidden=Le.length>0,T("filteredTotal").textContent=(ut.length?"Listelenen gider: ":"Listelenen toplam: ")+me(vt(Le),"USD")+" / "+me(vt(Le),"USD")+(ut.length?" · Nakit çıkışı: "+me(Le.reduce((Te,pt)=>Te+F(pt.amountKurus,pt.rateMicros),0),"USD"):"");
        let dt=vt(pe);
        T("categoryBreakdown").innerHTML=Ie.map(Te=>'<div><div class="tx-category-line"><span class="tx-category">'+(n.categoryIcon(Te)||'<i class="dot" style="--dot:'+Te.color+'"></i>')+Te.name+'</span><span class="tx-category-total">'+me(Te.usd,"USD")+'</span></div><div class="tx-category-track"><div class="tx-category-fill" style="--category:'+Te.color+";--share:"+(dt?Te.usd/dt*100:0)+'%"></div></div></div>').join("")
      }
      function ya(){
        try{
          T("conversionPreview").textContent=me(F(R(T("inputAmount").value,2),R(T("inputRate").value,6)),"USD")
        }catch{
          T("conversionPreview").textContent="—"
        }
      }
      function je(){
        let pe=T("categorySuggestions");
        if(!pe||!a.ExpenseSuggestions)return;
        let Le=T("inputDescription").value.trim(),Ie=a.ExpenseSuggestions.suggest(Le);
        pe.hidden=!Le,T("categorySuggestionOptions").innerHTML=Ie.map(ft=>{
          let dt=ce.find(Te=>Te.id===ft.categoryId);
          return'<button type="button" class="expense-suggestion" data-suggest-category="'+dt.id+'" aria-pressed="'+(T("inputCategory").value===dt.id)+'" title="Eşleşme: '+We(ft.term)+'">'+n.categoryIcon(dt)+"<span>"+We(dt.name)+"</span></button>"
        }).join(""),T("categorySuggestionHint").textContent=Ie.length?"Öneriyi seçebilir veya kategoriyi listeden değiştirebilirsiniz.":"Öneri bulunamadı. Kategoriyi listeden seçebilirsiniz."
      }
      a.RulesOpenTransaction=st;
      function st(pe){
        tt=globalThis.RulesMechanisms.P.today(),T("inputDate").max=tt,Rt=pe||null,T("transactionForm").reset(),T("formError").textContent="",T("dialogTitle").textContent=pe?c.editLabel||"Harcama düzenle":c.addLabel||"Harcama ekle";
        let Le=pe?bt.find(Ie=>Ie.id===pe):null;
        T("inputDate").value=Le?Le.date:globalThis.RulesMechanisms.P.today(),Le&&(T("inputCategory").value=Le.category,T("inputDescription").value=Le.description,T("inputAmount").value=Oe(Le.amountKurus,2),T("inputRate").value=Oe(Le.rateMicros,6)),zt(),je(),ya(),T("transactionDialog").showModal(),T("inputDescription").focus()
      }
      async function Et(pe){
        if(pe.preventDefault(),T("formError").textContent="",ea){
          T("formError").textContent="Mevcut yerel kayıtlar okunamadığı için yeni kayıt eklenemiyor.";
          return
        }
        let Le,Ie;
        try{
          if(!Y(T("inputDate").value))throw T("inputDate").focus(),Error("Geçerli bir işlem tarihi seçin.");
          if(!T("inputDescription").value.trim())throw T("inputDescription").focus(),Error("İşlem açıklaması girin.");
          try{
            Le=R(T("inputAmount").value,2)
          }catch(pt){
            throw T("inputAmount").focus(),Error("TL tutarı: "+pt.message)
          }
          try{
            Ie=R(T("inputRate").value,6)
          }catch(pt){
            throw T("inputRate").focus(),Error("Dolar kuru: "+pt.message)
          }
          let ft={
            id:Rt||globalThis.RulesMechanisms.entityId("ledger"),date:T("inputDate").value,category:T("inputCategory").value,description:T("inputDescription").value.trim(),amountKurus:Le,rateMicros:Ie
          };
          if(!te(ft))throw Error("İşlem bilgilerini kontrol edin.");
          let dt=St?[]:bt,Te=Rt&&!St?dt.map(pt=>pt.id===Rt?ft:pt):[...dt,{
            ...ft,id:ft.id
          }];
          if(!await It(Te)){
            T("formError").textContent="Kaydedilemedi; bilgilerinizi kaybetmemek için bu pencereyi açık bıraktık.";
            return
          }
          bt=Te,St=!1,Pt(ft.date),T("categoryFilter").value="all",T("searchFilter").value="",T("transactionDialog").close(),Ut()
        }catch(ft){
          T("formError").textContent=ft.message
        }
      }
      if(T("bulkExpenseAdd")){
        let pe=function(){
          if(T("bulkExpenseError").textContent="",T("bulkExpensePreview").hidden=!0,T("bulkExpenseSave").disabled=!0,!Le)return null;
          try{
            let dt=a.ExpenseImport.prepare(Le,St?[]:bt,{
              includeDuplicates:T("bulkExpenseDuplicates").checked
            });
            return T("bulkExpenseSummary").textContent=dt.records.length+" yeni harcama · "+dt.duplicates+" tekrar atlandı · "+me(dt.usdCents,"USD")+" / "+me(dt.usdCents,"USD"),T("bulkExpenseRows").innerHTML=dt.records.slice(0,50).map(Te=>{
              let pt=ce.find(ia=>ia.id===Te.category);
              return"<tr><td>"+Ve(Te.date)+'</td><td class="expense-import-description">'+We(Te.description)+'</td><td><span class="tx-category">'+n.categoryIcon(pt)+We(pt.name)+"</span></td><td>"+me(Te.amountKurus?F(Te.amountKurus,Te.rateMicros):0,"USD")+"</td><td>"+ze(Te.rateMicros)+"</td><td>"+me(F(Te.amountKurus,Te.rateMicros),"USD")+"</td></tr>"
            }).join(""),T("bulkExpensePreviewNote").textContent=dt.records.length>50?"Önizlemede ilk 50 kayıt gösteriliyor; tüm yeni kayıtlar eklenecek.":"Mevcut kayıtlar korunur. Tekrarlar varsayılan olarak atlanır.",T("bulkExpensePreview").hidden=!1,T("bulkExpenseSave").disabled=!dt.records.length,dt
          }catch(dt){
            return T("bulkExpenseError").textContent=dt.message,null
          }
        },Le="",Ie=!1,ft=0;
        T("bulkExpenseAdd").addEventListener("click",()=>{
          ea||(Le="",ft++,T("bulkExpenseFile").value="",T("bulkExpenseDuplicates").checked=!1,T("bulkExpenseError").textContent="",T("bulkExpensePreview").hidden=!0,T("bulkExpenseSave").disabled=!0,T("bulkExpenseDialog").showModal())
        }),T("bulkExpenseFile").addEventListener("change",async()=>{
          let dt=++ft,Te=T("bulkExpenseFile").files[0];
          if(Le="",pe(),!!Te)try{
            if(Te.size>2e6)throw Error("JSON dosyası en fazla 2 MB olabilir.");
            let pt=await globalThis.RulesMechanisms.prepareExpenses(await Te.text());
            if(dt!==ft)return;
            Le=pt,pe()
          }catch(pt){
            dt===ft&&(T("bulkExpenseError").textContent=pt.message)
          }
        }),T("bulkExpenseDuplicates").addEventListener("change",pe),T("bulkExpenseSave").addEventListener("click",async()=>{
          if(Ie||ea)return;
          let dt=pe();
          if(dt?.records.length){
            Ie=!0,T("bulkExpenseSave").disabled=!0,T("bulkExpenseFile").disabled=!0,T("bulkExpenseDuplicates").disabled=!0;
            try{
              let Te=[...St?[]:bt,...dt.records];
              if(!await It(Te))throw Error("Harcamalar kaydedilemedi. Önizleme korunuyor; tekrar deneyebilirsiniz.");
              bt=Te,St=!1,Pt(dt.records.map(ia=>ia.date).sort().at(-1)),T("categoryFilter").value="all",T("searchFilter").value="",T("bulkExpenseDialog").close(),Ut();
              let pt=dt.records.length+" harcama eklendi.";
              a.FinanceNotify&&a.FinanceNotify(pt)
            }catch(Te){
              T("bulkExpenseError").textContent=Te.message,T("bulkExpenseSave").disabled=!1
            }finally{
              Ie=!1,T("bulkExpenseFile").disabled=!1,T("bulkExpenseDuplicates").disabled=!1
            }
          }
        });
        for(let dt of["bulkExpenseClose","bulkExpenseCancel"])T(dt).addEventListener("click",()=>{
          Ie||(ft++,T("bulkExpenseDialog").close())
        });
        T("bulkExpenseDialog").addEventListener("cancel",dt=>{
          Ie?dt.preventDefault():ft++
        })
      }
      ce.forEach(pe=>{
        for(let Le of["categoryFilter","inputCategory"]){
          let Ie=e.createElement("option");
          Ie.value=pe.id,Ie.textContent=pe.name,T(Le).append(Ie)
        }
      }),Ma(),z?(K(),A.replaceChildren(new Option("All Months","all")),Z.forEach((pe,Le)=>A.add(new Option(pe,String(Le+1)))),L.addEventListener("change",Ut),A.addEventListener("change",Ut),a.addEventListener("focus",()=>{
        K(),Ut()
      })):(T("monthFilter").value=St?"2026-12":tt.slice(0,7),T("monthFilter").addEventListener("change",Ut)),T("categoryFilter").addEventListener("change",Ut),T("inputCategory").addEventListener("change",()=>{
        zt(),je()
      }),T("categorySuggestions")&&(T("inputDescription").addEventListener("input",je),T("categorySuggestionOptions").addEventListener("click",pe=>{
        let Le=pe.target.closest("[data-suggest-category]");
        Le&&(T("inputCategory").value=Le.dataset.suggestCategory,zt(),je())
      })),T("searchFilter").addEventListener("input",Ut),T("addTransaction").addEventListener("click",()=>st()),T("closeDialog").addEventListener("click",()=>T("transactionDialog").close()),T("cancelDialog").addEventListener("click",()=>T("transactionDialog").close()),T("transactionForm").addEventListener("submit",Et);
      for(let pe of["inputAmount","inputRate"])T(pe).addEventListener("input",ya);
      T("transactionRows").addEventListener("click",pe=>{
        let Le=pe.target.closest("[data-edit]");
        if(Le){
          st(Le.dataset.edit);
          return
        }
        let Ie=pe.target.closest("[data-delete]");
        if(Ie){
          $t=Ie.dataset.delete;
          let ft=bt.find(dt=>dt.id===$t);
          T("deleteDescription").innerHTML=globalThis.RulesMechanisms.ledgerDeletionSummary("expenses",ft.id),T("deleteDialog").showModal(),T("cancelDelete").focus()
        }
      }),T("cancelDelete").addEventListener("click",()=>T("deleteDialog").close()),T("confirmDelete").addEventListener("click",async()=>{
        let pe=bt.filter(Le=>Le.id!==$t);
        !St&&!await It(pe)||(bt=pe,T("deleteDialog").close(),Ut())
      }),c.storageKey||(a.addEventListener("finance:loan-payments",pe=>{
        ut=Array.isArray(pe.detail)?pe.detail:pe.detail.items,it=it||ut.length>0||pe.detail.hasHistory===!0,Ut()
      }),a.addEventListener("finance:loan-payments-error",()=>Ja("Borç ödemeleri okunamadı; bu ödemeler gider ve nakit çıkışı toplamlarına dahil edilemedi."))),Ut(),a.addEventListener("finance:store-update",pe=>{
        let Le=c.storageKey?"income":"expenses";
        pe.detail.ids.includes(Le)&&(Ma(),Ut())
      })
    })()
  }),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      function c(){
        let R=o.getData("balance"),F=globalThis.RulesMechanisms.expenseLinks();
        a.dispatchEvent(new CustomEvent("finance:loan-payments",{
          detail:{
            items:F,hasHistory:(R.payments||[]).length>0
          }
        }))
      }
      a.addEventListener("finance:store-update",R=>{
        R.detail.ids.includes("balance")&&c()
      }),c()
    })()
  })
}