var id=(()=>{const chapters=[
  [
    "Başlarken",
    "Sol alttaki hesap menüsünü aç ve Başlangıç Durumu’nu seç. Takibe hangi gün başlamak istiyorsan o tarihi gir.",
    "O günün ilk işleminden önceki nakdini, sahip olduğun varlıkları ve kalan borçlarını gir. Örneğin sabah elinde 5.000 TL varsa başlangıç nakdin 5.000 TL’dir.",
    "Başlangıç durumunu kaydet. Öğleden sonra 300 TL harcarsan Harcamalar’a git ve o gün için 300 TL’lik bir harcama ekle."
  ],
  [
    "Genel Bakış",
    "Üstten yıl ve ayı seç. Aylık Gelir kartı o dönemde kaydettiğin gelirleri toplar. Kartın sağ üstündeki halkaya basarak aylık ortalamayı ve pasif geliri görebilirsin.",
    "Net Varlık kartında nakit, yatırımlar ve diğer varlıkların değerinden borçların çıkarılır. Yatırım Tutarı kartında bir alımın hangi aya gireceğini alış tarihi belirler.",
    "Harcama grafiğinde bir kategorinin yanındaki tutarı ve yüzdeyi birlikte oku. Örneğin %25, o dönemdeki harcamalarının dörtte birinin bu kategoriye ait olduğunu gösterir.",
    "Üst şeritte bir Bitcoin, bir dolar ve bir gram altın için son kayıtlı fiyatlar yer alır. Ayı değiştirsen de bu şerit son fiyatı gösterir. Doların karşılığı her zaman TL’dir. Çizgi görürsen gösterilecek fiyat veya kur kaydı yoktur."
  ],
  [
    "Gelirler",
    "Gelir Ekle’ye bas. Paranın hesabına geçtiği tarihi gir. Örneğin kasım maaşın 2 Aralık’ta yattıysa işlem tarihi 2 Aralık’tır.",
    "Kaynağı seç, aldığın tutarı gir ve açıklamaya sonradan tanıyacağın bir ad yaz. Örneğin kaynak olarak Maaş seçip açıklamaya “Kasım maaşı” yazabilirsin. Kaydet’e bas.",
    "Kaydı bulmak için parayı aldığın ayı seç. Gelir Hareketleri’nde satırın sağındaki kalemle kaydı düzeltebilirsin. Kaynak filtresi ve sağdaki liste dönemde gelir getiren kaynakları gösterir. Ekleme ve düzenlemede tüm kaynaklar açıktır."
  ],
  [
    "Harcamalar",
    "Harcama Ekle’ye bas. Alışveriş tarihini, açıklamayı, kategoriyi ve tutarı gir. Örneğin berber için Kişisel Bakım’ı seç.",
    "Ödeme türünü seçip kaydet. Nakit seçtiğinde nakdin azalır. Kredi kartını seçtiğinde harcama kaydedilir ve o kartın borcu artar.",
    "Birden fazla harcamayı ekstreyle gireceksen Toplu Ekle’yi aç. JSON Prompt yanındaki kopyalama ikonuyla talimatı kopyala. Ekstreni bu talimatla JSON dosyasına dönüştür.",
    "Dosyayı seç, ait olduğu kartı belirt, önizlemedeki satırları kontrol et ve Harcamaları Ekle’ye bas. Hareket filtresinde ve sağdaki dağılımda yalnızca dönem toplamı sıfırdan farklı kategoriler görünür."
  ],
  [
    "Yatırımlar",
    "Yatırım işlemi ekleme penceresini aç. İşlem türü olarak Alış’ı seç ve varlığı satın aldığın tarihi gir.",
    "Varlık grubunu seç, ardından varlığın adını veya kodunu ara. Örneğin gramla altın aldıysan Değerli Madenler altında Gram Altın’ı seç.",
    "Ödediğin para birimini seç. İki gramı gram başına 3.000 TL’ye aldıysan miktara 2, birim fiyata 3.000 gir. Komisyon ödediysen ayrı alana yaz ve kaydet.",
    "Satarken Satış’ı ve aynı varlığı seç. Satış tarihini, sattığın miktarı ve birim satış fiyatını gir. İki gramdan birini satarsan elinde bir gram kalır."
  ],
  [
    "Kripto",
    "İşlem Ekle’ye bas ve Alım’ı seç. Coin sembolünü, sepeti ve alım tarihini gir. Alım para birimini seç, miktarı, birim fiyatı ve komisyonu yazıp kaydet.",
    "Satış için Satım’ı seç. Satılacak Varlık listesinden ilgili alımı bul. Satış tarihini, miktarı ve fiyatı gir. Beş coinden ikisini satarsan üçü açık kalır. Hepsi satıldığında kayıt kapanır.",
    "Fiyatları Güncelle’ye basarak son fiyatları iste. Bu düğme, Bitcoin tutmasan da ana sayfadaki Bitcoin fiyatını günceller. Bir satışı düzeltmek için Satış İşlemleri’ndeki kalemi kullan.",
    "Sonuç kartındaki halkaya bas. Güncel Durum elindeki coinlerin, Gerçekleşen Durum sattığın miktarların kârını veya zararını gösterir. Tüm Zamanlar Durum bu iki sonucu toplar.",
    "TL görünümünde İşlem Kuru, alış ve satış günlerindeki kurları kullanır. Bugünün Kuru, dolar tutarlarını son kayıtlı kurla TL’ye çevirir. Seçim maliyet, sepet yatırımı ve kâr/zarar tutarlarına uygulanır."
  ],
  [
    "Varlıklar",
    "Evini veya aracını eklemek için Varlıklar’da yeni kayıt aç. Varlığa tanıyacağın bir ad ver ve grubunu seç.",
    "Alış tarihini, ödediğin bedeli ve varsa edinim masraflarını girip kaydet. Varlık için kullandığın krediyi Borçlar’da bu varlığa bağlayabilirsin.",
    "Evinin veya aracının değeri değiştiğinde mevcut kaydı aç. Yeni değeri ve bu değerin geçerli olduğu tarihi gir. Sattığında ise satış işlemini aç, satış tarihini ve bedelini kaydet."
  ],
  [
    "Borçlar",
    "Borç Ekle’yi aç. Borcun adını, türünü ve tutarını gir. Örneğin bir ihtiyaç kredisini daha sonra kolayca bulmak için adına bankayı yazabilirsin.",
    "Bir taksit ödediğinde Ödeme Yap’a bas, ilgili borcu seç ve gerçek ödeme tarihini gir. Anapara, faiz ve masrafı ödeme belgendeki alanlara göre yaz. Anapara kalan borcu azaltır. Faiz, gecikme faizi ve masrafları Harcamalar’da Finansman Maliyeti kategorisinde görebilirsin.",
    "Ödeme Geçmişi’ni açarak kaydı kontrol et. Borç Kayıtları ilk açılışta devam eden borçları listeler. Ödemesi biten bir borcu bulmak için Tüm Borçlar’ı seç."
  ],
  [
    "Kredi Kartları",
    "Borçlar ekranında Kart Ekle’ye bas. Kart adını, limitini ve hesap kesim tarihini gir. Son ödeme tarihini biliyorsan yaz. Boş bırakırsan uygulama kesim tarihine göre hesaplar. Bu tarihi sonradan düzenleyebilirsin.",
    "Kartla alışveriş yaptığında Harcamalar’da bir harcama ekle ve ödeme türünden bu kartı seç. Örneğin 500 TL’lik alışveriş hem giderlerine eklenir hem de kart borcunu 500 TL artırır.",
    "Ekstreyi ödediğinde Borçlar’da ödeme gir. Ödediğin kartı ve ekstreyi seç, ödeme tarihini ve tutarı kaydet. Bu kez nakdin ve kart borcun azalır. Alışveriş giderlerine ikinci kez eklenmez."
  ]
];

const t=text=>globalThis.CoingosI18n?.t(text)||text;
function installUserGuide(menu,before){
 if(menu.querySelector('[data-user-guide]'))return;
 const item=document.createElement('button');item.type='button';item.dataset.userGuide='';
 item.setAttribute('role','menuitem');item.textContent=t('Kullanma Kılavuzu');menu.insertBefore(item,before);
 item.onclick=()=>{
  if(document.querySelector('dialog[open]'))return;
  const trigger=document.getElementById('cloudAccountTrigger');
  menu.closest('.cloud-account')?.__coingosAccountMenu?.close();menu.hidden=true;trigger?.setAttribute('aria-expanded','false');
  const dialog=document.createElement('dialog');dialog.className='tx-dialog rules-standard-dialog rules-large-dialog rules-user-guide';
  dialog.setAttribute('aria-labelledby','rules-guide-heading');
  const head=document.createElement('div');head.className='tx-dialog-head';
  const title=document.createElement('h2');title.id='rules-guide-heading';title.textContent=t('Kullanma Kılavuzu');
  const close=document.createElement('button');close.type='button';close.className='tx-icon-button';close.textContent='×';close.setAttribute('aria-label',t('Pencereyi kapat'));close.onclick=()=>dialog.close();
  head.append(title,close);
  const body=document.createElement('div');body.className='rules-dialog-body';
  const tabs=document.createElement('div');tabs.className='rules-guide-tabs';tabs.setAttribute('role','tablist');tabs.setAttribute('aria-labelledby',title.id);
  body.id='rules-guide-content';body.setAttribute('role','tabpanel');body.tabIndex=0;
  function selectChapter(index){
   const [name,...steps]=chapters[index],tab=tabs.children[index];
   for(const button of tabs.children){button.setAttribute('aria-selected',String(button===tab));button.tabIndex=button===tab?0:-1}
   const heading=document.createElement('h3');heading.textContent=t(name);
   const list=document.createElement('ol');
   for(const text of steps){const step=document.createElement('li');step.textContent=t(text);list.append(step)}
   body.replaceChildren(heading,list);body.setAttribute('aria-labelledby',tab.id);body.scrollTop=0;
  }
  chapters.forEach(([name],index)=>{
   const tab=document.createElement('button');tab.type='button';tab.textContent=t(name);tab.id='rules-guide-tab-'+index;
   tab.setAttribute('role','tab');tab.setAttribute('aria-controls',body.id);tab.onclick=()=>selectChapter(index);
   tab.onkeydown=e=>{
    const next={ArrowRight:(index+1)%chapters.length,ArrowLeft:(index+chapters.length-1)%chapters.length,Home:0,End:chapters.length-1}[e.key];
    if(next===undefined)return;e.preventDefault();selectChapter(next);tabs.children[next].focus();
   };
   tabs.append(tab);
  });
  selectChapter(0);
  dialog.append(head,tabs,body);document.body.append(dialog);
  dialog.addEventListener('close',()=>{dialog.remove();trigger?.focus()},{once:true});
  dialog.showModal();
 };
}

return installUserGuide;})();
function sd(d,g,k){
  const I=P=>d.document.getElementById(P),y=P=>g.querySelector('[data-rules-field="'+P+'"]').closest("label"),h=g.querySelector(".tx-fields"),m=document.createElement("div");
  m.className="rules-asset-heading";
  for(const P of["inputDescription","inputCategory"]){
    const B=I(P).closest("label");
    B.classList.remove("tx-field-wide"),m.append(B)
  }
  h.before(m),h.classList.add("rules-asset-grid"),h.append(I("inputDate").closest("label"),I("inputAmount").closest("label"),y("nativeCurrency"),I("inputRate").closest("label"),y("statementId"),y("capitalAsset"),I("categorySuggestions"),I("conversionPreview").closest(".tx-conversion"));
  const D=document.createElement("div");
  D.className="rules-asset-options",D.append(y("estimated"),y("capitalized"),k),h.after(D),g.closest("dialog").classList.add("rules-large-dialog","rules-expense-dialog")
}