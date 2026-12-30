function _h(d,{
  modal:g,field:k,select:I,flag:y,esc:h,inputText:m,format:D
}){
  const P=(q,_)=>'<button type="button" class="crypto-text-button" '+_+">"+q+"</button>";
  function B(q){
    const _=q.insertCell();
    _.className="rules-actions-column";
    const j=document.createElement("div");
    return j.className="debt-row-actions rules-crypto-actions",_.append(j),j
  }
  function C(q,_,j,H,oe){
    const Fe=_==="rules-sale-edit",J=document.createElement("button");
    J.type="button",J.className="tx-icon-button"+(Fe?"":" danger"),J.setAttribute("data-"+_,H),J.title=J.ariaLabel=globalThis.CoingosI18n?.t(j)||j,J.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(Fe?"m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z":"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7")+'"/></svg>',J.onclick=oe,q.append(J)
  }
  function x(q,_){
    const j=d.peek(),H=j.legacy.cryptoBook,oe=(_?j.legacy.crypto.trades:H.sales).find(ke=>ke.id===q);
    if(!oe)return;
    const Fe=_?oe.symbol:H.lots.find(ke=>ke.id===oe.lotId)?.symbol,J=_?globalThis.PortfolioCore.valueCents(oe.quantity,oe.price)+(oe.side==="buy"?oe.fee:-oe.fee):oe.netCents;
    g(_?"Arşiv İşlemini Sil":"Satışı Sil",Fn({
      description:Fe+" · "+oe.date.split("-").reverse().join("."),amount:D(Dt(J),"USD"),note:_?"Bu işlem arşivden silinecek. Bağlı hesaplamalar güncellenecek.":"Satış silinecek. Kalan miktar ve kâr/zarar yeniden hesaplanacak."
    }),async()=>{
      const ke=d.peek().legacy,Ne=_?ke.crypto.trades:ke.cryptoBook.sales;
      if(JSON.stringify(Ne.find(_e=>_e.id===q))!==JSON.stringify(oe))throw Error("Kayıt değişti. Pencereyi kapatıp tekrar deneyin.");
      _?await d.commitLegacy({
        crypto:{
          ...ke.crypto,trades:Ne.filter(_e=>_e.id!==q)
        }
      },{
        metadata:!1
      }):await d.cancelCryptoSale(q)
    },{
      label:"Sil"
    }).querySelector("button[type=submit]").classList.add("tx-delete-confirm")
  }
  function E(q){
    const _=d.get(),j=_.revision,H=b.default.clone(_.legacy.balance.debts.find(Fe=>Fe.id===q));
    if(!H)throw Error("Silinecek borç bulunamadı.");
    g("Borcu Sil",Fn({
      description:H.name,amount:d.nativeMoney(H.remaining,H.nativeCurrency||"TRY"),label:"Kalan Borç",note:"Bu borç, bağlı ödemeleri ve geçmiş hesaplamalara etkileri tamamen kaldırılacak. Nakit ve toplamlar kalan kayıtlardan yeniden hesaplanacak. Bu işlem geri alınamaz."
    }),async()=>{
      await d.deleteDebt(q,H,j),d.notify("Borç silindi.")
    },{
      label:"Onayla"
    }).querySelector("button[type=submit]").classList.add("tx-delete-confirm")
  }
  function S(q){
    const _=d.get(),j=b.default.clone(_.legacy.cryptoBook.lots.find(Fe=>Fe.id===q));
    if(!j)return;
    const H=_.revision;
    g("Kripto İşlemini Sil",Fn({
      description:j.code+" · "+j.symbol,amount:D(Dt(j.totalCents),"USD"),label:"Alış Tutarı",note:"Bu alım ve bu alıma bağlı satışlar tamamen silinecek. Nakit, portföy ve kâr/zarar kalan kayıtlardan yeniden hesaplanacak. Bu işlem geri alınamaz."
    }),async()=>{
      await d.deleteCryptoLot(q,j,H),d.notify("Kripto işlemi silindi.")
    },{
      label:"Sil"
    }).querySelector("button[type=submit]").classList.add("tx-delete-confirm")
  }
  function O(q){
    const _=d.get(),j=_.finance.instruments.find(Fe=>Fe.id===q&&Fe.kind==="investment");
    if(!j)return;
    const H=_.revision;
    g("Yatırım Varlığını Sil",Fn({
      description:j.symbol+" · "+j.name,amount:(()=>{
        const Fe=d.valued().positions?.find(G=>G.id===q)?.value,J=globalThis.CoingosCurrency?.state().currency||"USD";
        return Fe?D(Fe[J],J):"—"
      })(),label:"Varlık Değeri",note:"Bu varlık, bağlı tüm alış/satış işlemleri, başlangıç miktarı ve değerlemeleri tamamen silinecek. Nakit, portföy ve kâr/zarar kalan kayıtlardan yeniden hesaplanacak. Bu işlem geri alınamaz."
    }),async()=>{
      await d.deleteInvestment(q,H),d.notify("Yatırım varlığı silindi.")
    },{
      label:"Sil"
    }).querySelector("button[type=submit]").classList.add("tx-delete-confirm")
  }
  function w(q){
    const _=d.get(),j=_.legacy.balance.assets.find(Ne=>Ne.id===q);
    if(!j)return;
    const H=_.revision,oe=d.valued().assets?.[q],Fe=globalThis.CoingosCurrency?.state().currency||"USD",J=b.default.fxAt(_.finance,b.default.today())?.value,G=oe&&!oe.sold?(oe.currency||"TRY")===Fe?oe.value:J?b.default.pair(oe.value,oe.currency||"TRY",J)[Fe]:null:null;
    g("Varlığı Sil",Fn({
      description:j.name,amount:G!==null?D(G,Fe):"—",label:"Varlık Değeri",note:"Bu varlık ve bağlı alış, satış ve değerleme kayıtları silinecek. İlişkili borçlar korunur; varlık bağlantıları kaldırılır. Ayrı kaydedilen giderler korunur ve gider olarak izlenir. Nakit ve toplamlar yeniden hesaplanır. Bu işlem geri alınamaz."
    }),async()=>{
      await d.deleteAsset(q,H),d.notify("Varlık silindi.")
    },{
      label:"Sil"
    }).querySelector("button[type=submit]").classList.add("tx-delete-confirm")
  }
  function V(q){
    const _=b.default.clone(d.peek().legacy.investments.trades.find(H=>H.id===q));
    if(!_)return;
    g("Yatırım İşlemini Sil",Fn({
      description:_.description||_.name||_.symbol,amount:D(b.default.rat(_.nativePrice||Dt(_.price)).mul(Dt(_.quantity,1e8)).add(b.default.rat(_.nativeFee||Dt(_.fee)).mul(_.side==="sell"?"-1":"1")),_.nativeCurrency||"USD"),label:"İşlem Tutarı",note:"Bu işlem silinecek; portföy, nakit ve kâr/zarar kalan kayıtlardan yeniden hesaplanacak. Devam etmek istiyor musunuz?"
    }),async()=>{
      const H=d.peek().legacy.investments;
      if(JSON.stringify(H.trades.find(oe=>oe.id===q))!==JSON.stringify(_))throw Error("İşlem değişti. Silmeden önce yeniden kontrol edin.");
      await d.commitLegacy({
        investments:{
          ...H,trades:H.trades.filter(oe=>oe.id!==q)
        }
      },{
        metadata:!1
      }),d.notify("İşlem silindi.")
    },{
      label:"Sil"
    }).querySelector("button[type=submit]").classList.add("tx-delete-confirm")
  }
  function U(){
    const q=d.status(),_=g("Kayıt Durumu",'<div class="tx-field-wide"><p>'+h(q.conflict||"Bekleyen İşlem: "+q.pending+" · Bekleyen Form: "+q.drafts.length)+"</p>"+P("Tekrar Dene","data-rules-sync")+" "+P("Cihaz Yedeğini İndir","data-rules-device-backup")+(q.conflict?" "+P("Sunucu Kaydını Kullan","data-rules-server")+"<p>Bu cihazdaki farklı kayıtlar kurtarma yedeğinde korunur; otomatik birleştirilmez.</p>":"")+q.drafts.map(j=>'<div class="balance-help"><strong>'+h(j.page?.replace("Finance-","").replace(".html","")||"Bekleyen Kayıt")+"</strong><p>"+h(j.reason||"Bağlantı ve gerekli kur bilgisi bekleniyor.")+"</p><p>"+h((j.values||[]).filter(H=>H.value&&/Date|Amount|Description|Price|Quantity|Total|Principal/.test(H.id||"")).map(H=>H.value).join(" · "))+"</p>"+(j.paused?P("Bu Taslağı Uygula",'data-rules-resume="'+h(j.id)+'"'):"")+"</div>").join("")+"</div>",async()=>{},{
      label:"Kapat"
    });
    _.addEventListener("click",async j=>{
      const H=j.target.closest("button");
      try{
        if(H?.hasAttribute("data-rules-device-backup")){
          const oe=URL.createObjectURL(new Blob([JSON.stringify(d.backup(),null,2)],{
            type:"application/json"
          })),Fe=document.createElement("a");
          Fe.href=oe,Fe.download="Coingos-Cihaz-Yedegi.json",Fe.click(),setTimeout(()=>URL.revokeObjectURL(oe),0)
        }
        if(H?.hasAttribute("data-rules-server")&&(await d.reload(),await d.store.useServer(),_.close()),H?.hasAttribute("data-rules-sync")&&(_.close(),await d.reconnect()),H?.dataset.rulesResume){
          const oe=d.status().drafts.find(J=>J.id===H.dataset.rulesResume),Fe=d.expectedDraft(oe);
          await d.store.resumeDraft(oe.id,Fe),_.close(),await d.reconnect()
        }
      }catch(oe){
        _.querySelector("[role=alert]").textContent=oe.message
      }
    })
  }
  function se(q,_,j){
    const H=d.peek().finance,oe=[...H.events,...H.archive].find(J=>J.id===j),Fe=[...H.events,...H.archive].find(J=>J.id===_);
    Fe&&g("İade Kaydet",k("date","İade Tarihi","date",oe?.date||b.default.today())+k("amount","İade Tutarı · "+(Fe.currency==="TRY"?"TL":"USD"),"text",oe?m(oe.amount):"")+k("description","Açıklama","text",oe?.description||Fe.description||"İade"),async J=>{
      const G=J("date").value;
      if(!b.default.date(G)||G>b.default.today())throw Error("Geçerli iade tarihi seçin.");
      const ke=(await d.history.fx(G)).value;
      await d.financeChanges([{
        entity:{
          ...oe,id:j||"refund:"+crypto.randomUUID(),type:"refund",date:G,amount:d.decimal(J("amount").value),currency:Fe.currency,rate:ke,relatedId:Fe.id,description:J("description").value
        }
      }])
    },{
      draft:{
        action:"refund",context:{
          id:_,eventId:j
        }
      }
    })
  }
  function ve(q,_){
    const j=d.peek().finance.instruments.find(oe=>oe.id===_),H=b.default.quote(d.peek().finance,_,b.default.today());
    g("Manuel Değerleme",k("date","Değerleme Tarihi","date",b.default.today())+k("price","Birim Fiyat","text",H?m(H.value):"")+I("currency","Para Birimi",[["USD","USD"],["TRY","TL"]]),async oe=>{
      const Fe=oe("date").value;
      if(!b.default.date(Fe)||Fe>b.default.today())throw Error("Geçerli değerleme tarihi seçin.");
      await d.history.fx(Fe),await d.financeChanges([{
        collection:"observations",entity:{
          id:"manual:"+_+":"+crypto.randomUUID(),kind:"price",instrumentId:_,date:Fe,value:d.decimal(oe("price").value,!0),currency:oe("currency").value,source:"Manuel",recordedAt:Date.now()
        }
      }])
    },{
      draft:{
        action:"manual-price",context:{
          id:_
        }
      },onOpen:oe=>oe("currency").value=H?.currency||"USD"
    })
  }
  function $(q,_){
    const j=d.peek().legacy.investments.trades.find(Fe=>Fe.id===_);
    if(!j)return;
    q.document.getElementById("addTrade").click(),q.editingTrade=_;
    const H=q.document.getElementById("tradeForm");
    for(const[Fe,J]of Object.entries({
      tradeDate:j.date,tradeAsset:j.symbol,tradeSide:j.side,tradeQuantity:Dt(j.quantity,1e8),tradePrice:j.nativePrice||Dt(j.price),tradeFee:j.nativeFee||Dt(j.fee)
    }))q.document.getElementById(Fe).value=["tradeDate","tradeAsset","tradeSide"].includes(Fe)?J:m(J);
    H.querySelector("[data-rules-field=nativeCurrency]").value=j.nativeCurrency||"USD",H.querySelector("[data-rules-field=estimatedInvestment]").checked=!!j.estimated;
    const oe=d.peek().finance.instruments.find(Fe=>Fe.id===(j.instrumentId||"investment:"+j.symbol));
    H.querySelector("[data-rules-field=providerKind]").value=oe?.provider?.kind==="frankfurter"?oe.provider.baseId==="XAU"?oe.provider.unit==="gram"?"gold-gram":"gold-ons":"currency":oe?.provider?.kind||"manual",H.querySelector("[data-rules-field=providerCode]").value=oe?.provider?.baseId||j.symbol,H.querySelector("[data-rules-field=openingInvestment]").checked=!1
  }
  function re(q,_){
    const j=d.peek().legacy.balance.payments.find(oe=>oe.id===_&&!oe.voided);
    if(!j)return;
    q.window.RulesOpenPayment(),q.editingPayment=_;
    const H=q.document.getElementById("paymentDebt");
    [...H.options].some(oe=>oe.value===j.debtId)||H.add(new Option(d.facade.getData("balance").debts.find(oe=>oe.id===j.debtId)?.name||j.debtId,j.debtId)),H.value=j.debtId,H.dispatchEvent(new Event("change",{
      bubbles:!0
    })),setTimeout(()=>{
      for(const[J,G]of Object.entries({
        paymentDate:j.date,paymentTotal:Dt(j.total),paymentPrincipal:Dt(j.principal),paymentInterest:Dt(j.interest),paymentFees:Dt(j.fees),paymentNextDue:j.nextDue||""
      }))q.document.getElementById(J).value=J==="paymentDate"||J==="paymentNextDue"?G:m(G);
      const oe=q.document.getElementById("paymentForm"),Fe=oe.querySelector("[data-rules-field=installmentId]");
      j.installmentId&&![...Fe.options].some(J=>J.value===j.installmentId)&&Fe.add(new Option("Kaydedilen Taksit",j.installmentId)),Fe.value=j.installmentId||"",oe.querySelector("[data-rules-field=paymentCurrency]").value=j.nativeCurrency||d.debtCurrency(j.debtId),oe.querySelector("[data-rules-field=paymentMode]").value=j.early?"early":"normal",oe.querySelector("[data-rules-field=paymentMode]").onchange(),oe.querySelector("[data-rules-field=replacementPlan]").value=j.replacementPlan?JSON.stringify(j.replacementPlan):"",q.paymentFormUI?.hydrate(j)
    },0)
  }
  function Ee(q,_){
    const j=d.peek().legacy.cryptoBook.sales.find(J=>J.id===_),H=d.peek().legacy.cryptoBook.lots.find(J=>J.id===j.lotId);
    q.window.RulesOpenCrypto(),q.editingCryptoSale=_;
    const oe=q.document.getElementById("lotSide");
    oe.value="sell",oe.dispatchEvent(new Event("change",{
      bubbles:!0
    }));
    const Fe=q.document.getElementById("lotSource");
    [...Fe.options].some(J=>J.value===H.id)||Fe.add(new Option(H.symbol+" — "+(globalThis.CoingosI18n?.t("Kalan:")||"Kalan:")+" "+j.quantity,H.id)),Fe.value=H.id,Fe.dispatchEvent(new Event("change",{
      bubbles:!0
    }));
    for(const[J,G]of Object.entries({
      lotDate:j.date,lotQuantity:j.quantity,lotPrice:j.price,lotFee:j.fee
    }))q.document.getElementById(J).value=J==="lotDate"?G:m(G)
  }
  function Se(){
    const q=document.getElementById("cloudAccountMenu");
    if(!q)return;
    let _=q.querySelector("[data-rules-opening]");
    _||(_=document.createElement("button"),_.type="button",_.setAttribute("role","menuitem"),_.dataset.rulesOpening="",_.textContent="Başlangıç Durumu");
    const j=q.querySelector("#cloudImport")||q.querySelector("#cloudBackup")||q.querySelector("[data-rules-status]");
    (!_.isConnected||j&&_.nextElementSibling!==j)&&q.insertBefore(_,j||null),id(q,_),_.onclick=()=>{
      q.closest(".cloud-account")?.__coingosAccountMenu?.close(),q.hidden=!0,document.getElementById("cloudAccountTrigger")?.setAttribute("aria-expanded","false"),globalThis.RulesMechanisms?.openOpening?.()
    }
  }
  function ye(q){
    Se(),queueMicrotask(Se);
    const _=document.getElementById("cloudAccountMenu");
    if(_&&!_.querySelector("[data-rules-status]")){
      const j=document.createElement("button");
      j.type="button",j.role="menuitem",j.dataset.rulesStatus="",j.textContent="Kayıt Durumu",j.onclick=()=>{
        _.hidden=!0,U()
      },_.append(j)
    }
    if(q.file==="Finance-Transactions.html"){
      const j=q.document.getElementById("transactionForm");
      j.querySelector(".tx-fields").insertAdjacentHTML("beforeend",y("capitalized","Fiziksel Varlığın Maliyetine Ekle")+I("capitalAsset","İlgili Fiziksel Varlık",[["","Varlık Seçin"],...d.peek().legacy.balance.assets.map(oe=>[oe.id,oe.name])]));
      const H=document.createElement("div");
      H.className="tx-field-wide",H.innerHTML=P("İade Kaydet","data-rules-refund"),sd(q,j,H),H.onclick=()=>{
        q.editingTransaction&&(j.closest("dialog").close(),se(q,"expenses:"+q.editingTransaction))
      }
    }
    if(q.file==="Finance-Income.html"&&q.document.getElementById("transactionRows").closest("table").classList.add("rules-income-ledger"),q.file==="Finance-Assets.html"){
      const j=q.document.getElementById("assetsView").querySelector(".balance-grid");
      j.classList.add("rules-assets-wide"),j.querySelector(".balance-side").hidden=!0
    }
    if(q.file==="Finance-Crypto.html"){
      const j=document.createElement("select");
      j.className="dropdown-control",j.dataset.rulesCryptoPriceFilter="",j.setAttribute("aria-label","Fiyat Bilgisine Göre Filtrele"),j.innerHTML='<option value="all">Tüm Fiyatlar</option><option value="missing">Fiyat Bilgisi Olmayanlar</option>',q.document.getElementById("cryptoSearch").before(j),j.addEventListener("change",()=>Ce(q))
    }
    if(q.file==="Finance-Investments.html"){
      const j=q.document.getElementById("addTrade"),H=document.createElement("button");
      H.type="button",H.className="tx-button tx-secondary",H.textContent="Update Prices",H.dataset.rulesInvestmentPrices="",j.before(H),q.stage.querySelector(".portfolio-side").hidden=!0,q.stage.querySelector(".portfolio-layout").classList.add("rules-investment-wide"),H.onclick=async()=>{
        H.disabled=!0;
        try{
          await d.updateInvestmentPrices(),d.notify("Yatırım fiyatları güncellendi.")
        }catch(oe){
          d.notify(oe.message,!0)
        }finally{
          H.disabled=!1
        }
      },j.addEventListener("click",()=>q.editingTrade=null)
    }
    q.stage.addEventListener("click",async j=>{
      const H=j.target.closest("button");
      if(H)try{
        H.dataset.rulesDeleteAsset&&w(H.dataset.rulesDeleteAsset),H.dataset.rulesDeleteInvestment&&O(H.dataset.rulesDeleteInvestment),H.dataset.rulesDeleteCrypto&&S(H.dataset.rulesDeleteCrypto),H.dataset.rulesDeleteDebt&&E(H.dataset.rulesDeleteDebt),H.dataset.rulesEditTrade&&$(q,H.dataset.rulesEditTrade),H.dataset.rulesDeleteTrade&&V(H.dataset.rulesDeleteTrade),H.dataset.rulesPrice&&ve(q,H.dataset.rulesPrice),H.dataset.rulesEditPayment&&re(q,H.dataset.rulesEditPayment),H.dataset.rulesInsuranceRefund&&se(q,"debt-open:"+H.dataset.rulesInsuranceRefund)
      }catch(oe){
        d.notify(oe.message,!0)
      }
    })
  }
  function Ce(q){
    if(Se(),q.file==="Finance-Transactions.html")for(const _ of q.document.getElementById("transactionRows").rows){
      const j=_.dataset.rulesFlow,H=[...d.peek().finance.events,...d.peek().finance.archive].find(oe=>oe.id===j);
      if(H?.type==="refund"&&!_.querySelector("[data-rules-refund-edit]")){
        const oe=_.cells[_.cells.length-1];
        oe.innerHTML=P("Düzenle","data-rules-refund-edit")+" "+P("İptal Et","data-rules-refund-void"),oe.querySelector("[data-rules-refund-edit]").onclick=()=>se(q,H.relatedId,H.id),oe.querySelector("[data-rules-refund-void]").onclick=()=>{
          d.financeChanges([{
            action:"void",entity:H,expected:H
          }]).catch(Fe=>d.notify(Fe.message,!0))
        }
      }
    }
    if(q.file==="Finance-Assets.html")for(const _ of q.stage.querySelectorAll("[data-edit-asset]")){
      if(_.parentElement.querySelector("[data-rules-delete-asset]"))continue;
      const j=document.createElement("div");
      j.className="debt-row-actions",_.before(j),_.setAttribute("aria-label","Varlığı Düzenle"),_.title="Varlığı Düzenle",j.append(_),j.insertAdjacentHTML("beforeend",'<button type="button" class="tx-icon-button danger" data-rules-delete-asset="'+h(_.dataset.editAsset)+'" aria-label="Varlığı Sil" title="Varlığı Sil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg></button>')
    }
    if(q.file==="Finance-Assets.html"){
      for(const _ of q.stage.querySelectorAll("[data-edit-asset-sale]")){
        if(_.parentElement.querySelector("[data-rules-sale-cancel]"))continue;
        const j=_.dataset.editAssetSale;
        _.insertAdjacentHTML("afterend",P("Satışı İptal Et","data-rules-sale-cancel")),_.parentElement.querySelector("[data-rules-sale-cancel]").onclick=()=>{
          const H=d.peek().legacy.balance;
          d.commitLegacy({
            balance:{
              ...H,assetSales:H.assetSales.filter(oe=>oe.id!==j)
            }
          },{
            metadata:!1
          }).catch(oe=>d.notify(oe.message,!0))
        }
      }
      for(const _ of q.stage.querySelectorAll("[data-edit-debt]")){
        const j=d.peek().legacy.balance.debts.find(H=>H.id===_.dataset.editDebt);
        j&&!_.parentElement.querySelector("[data-rules-delete-debt]")&&_.insertAdjacentHTML("afterend",'<button type="button" class="tx-icon-button danger" data-rules-delete-debt="'+h(j.id)+'" aria-label="Borcu Sil" title="Borcu Sil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg></button>'),j?.loan&&b.default.rat(j.loan.insurance||"0").cmp(0)>0&&!_.closest("td").querySelector("[data-rules-insurance-refund]")&&_.parentElement.insertAdjacentHTML("afterend",'<div class="rules-secondary-row-actions">'+P("Sigorta İadesi",'data-rules-insurance-refund="'+h(j.id)+'"')+"</div>")
      }
    }
    if(q.file==="Finance-Crypto.html"){
      const _=d.peek().legacy.cryptoBook,j=q.stage.querySelector("[data-rules-crypto-price-filter]"),H=d.market?.state().prices;
      let oe=0;
      for(const Fe of q.document.getElementById("cryptoRows").rows){
        const J=_.lots.find(Ne=>Ne.id===Fe.dataset.priceLot);
        if(!J)continue;
        const G=Fe.querySelector("[data-lot]"),ke=Fe.querySelector(".crypto-row-actions");
        G&&!ke.querySelector("[data-rules-delete-crypto]")&&(ke.classList.add("debt-row-actions","rules-crypto-actions"),G.className="tx-icon-button",G.setAttribute("aria-label","Kripto İşlemini Düzenle"),G.title="Kripto İşlemini Düzenle",G.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z"/></svg>',G.insertAdjacentHTML("afterend",'<button type="button" class="tx-icon-button danger" data-rules-delete-crypto="'+h(J.id)+'" aria-label="Kripto İşlemini Sil" title="Kripto İşlemini Sil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg></button>')),Fe.hidden=j?.value==="missing"&&(J.status!=="open"||!!H?.has(J.symbol)),Fe.hidden||oe++
      }
      q.document.getElementById("cryptoEmpty").hidden=oe>0,q.document.getElementById("cryptoResult").textContent=oe+" / "+_.lots.length+" alım listeleniyor"
    }
    if(q.file==="Finance-Crypto.html"){
      for(const _ of q.document.getElementById("cryptoSaleRows").rows){
        const j=_.dataset.rulesSale;
        if(!j||_.querySelector("[data-rules-sale-edit]"))continue;
        const H=B(_);
        C(H,"rules-sale-edit","Kripto İşlemini Düzenle",j,()=>Ee(q,j)),C(H,"rules-sale-void","Satışı Sil",j,()=>x(j,!1))
      }
      for(const _ of q.document.getElementById("legacyCryptoRows").rows){
        const j=_.dataset.archiveTrade;
        !j||_.querySelector("[data-archive-delete]")||C(B(_),"archive-delete","Arşiv İşlemini Sil",j,()=>x(j,!0))
      }
    }
    if(q.file==="Finance-Investments.html"){
      const _=(J,G,ke=!1)=>'<button type="button" class="tx-icon-button'+(ke?" danger":"")+'" '+G+' aria-label="'+J+'" title="'+J+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(ke?"M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7":"m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z")+'"/></svg></button>',j=J=>{
        const G=J.closest("table").tHead.rows[0];
        if(!G.querySelector("[data-rules-investment-actions]")){
          const ke=document.createElement("th");
          ke.dataset.rulesInvestmentActions="",ke.textContent="İŞLEMLER",G.append(ke)
        }
      },H=(J,G)=>{
        let ke=J.querySelector("td[data-rules-investment-actions]");
        ke||(ke=J.insertCell(),ke.dataset.rulesInvestmentActions="",ke.innerHTML='<div class="debt-row-actions rules-investment-row-actions">'+G+"</div>")
      },oe=q.document.getElementById("tradeRows"),Fe=q.document.getElementById("holdingsRows");
      j(oe),j(Fe);
      for(const J of oe.rows){
        const G=J.dataset.rulesTrade;
        d.peek().legacy.investments.trades.find(Ne=>Ne.id===G)&&H(J,_("Yatırım İşlemini Düzenle",'data-rules-edit-trade="'+h(G)+'"')+_("Yatırım İşlemini Sil",'data-rules-delete-trade="'+h(G)+'"',!0))
      }
      for(const J of Fe.rows){
        const G=d.peek().finance.instruments.find(ke=>ke.kind==="investment"&&ke.symbol===J.dataset.rulesSymbol);
        G&&H(J,_("Değerlemeyi Düzenle",'data-rules-price="'+h(G.id)+'"')+_("Yatırım Varlığını Sil",'data-rules-delete-investment="'+h(G.id)+'"',!0))
      }
    }
    if(q.file==="Finance-Assets.html")for(const _ of q.stage.querySelectorAll("[data-undo-payment]")){
      if(_.parentElement.classList.contains("debt-row-actions"))continue;
      const j=document.createElement("div");
      j.className="debt-row-actions",_.before(j);
      const H=document.createElement("button");
      H.type="button",H.className="tx-icon-button",H.dataset.rulesEditPayment=_.dataset.undoPayment,H.setAttribute("aria-label","Ödemeyi Düzenle"),H.title="Ödemeyi Düzenle",H.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z"/></svg>',_.type="button",_.className="tx-icon-button danger",_.setAttribute("aria-label","Ödemeyi Sil"),_.title="Ödemeyi Sil",_.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v7m4-7v7"/></svg>',j.append(H,_)
    }
  }
  return{
    editPayment:re,attach:ye,refresh:Ce,reopen(q){
      if(q.action==="refund")se(null,q.context.id,q.context.eventId);
      else if(q.action==="manual-price")ve(null,q.context.id);
      else return!1;
      return!0
    }
  }
}
var da=d=>String(d??"").replace(/[&<>"']/g,g=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
})[g]),Ca=(d,g,k="text",I="")=>'<label class="tx-field">'+da(g)+'<input class="tx-input" data-rules-field="'+d+'" type="'+k+'" value="'+da(I)+'" '+(k==="text"&&!/(name|description|code|source|plan)/i.test(d)?'inputmode="decimal"':"")+"></label>",mr=(d,g,k)=>'<label class="tx-field">'+da(g)+'<select class="dropdown-control" data-rules-field="'+d+'">'+k.map(([I,y])=>'<option value="'+da(I)+'">'+da(y)+"</option>").join("")+"</select></label>",Ur=(d,g)=>'<label class="balance-help"><input type="checkbox" data-rules-field="'+d+'"> '+da(g)+"</label>",rr=d=>String(d).replace(".",","),Br=(d,{
  zero:g=!1
}
={})=>{
  let k=String(d).trim().replace(/\s/g,"");
  k.includes(",")&&(k=k.replace(/\./g,"").replace(",","."));
  const I=b.default.rat(k);
  if(I.cmp(0)<0||!g&&I.cmp(0)===0)throw Error("Sıfırdan "+(g?"küçük olmayan":"büyük")+" geçerli tutar girin.");
  return I.text()
};