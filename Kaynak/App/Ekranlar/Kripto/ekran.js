function(t){
  globalThis.addEventListener("coingos:currency-change",()=>t.events.dispatchEvent(new Event("finance:currency-change"))),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      let c=a.CryptoBook,R=n,F=je=>e.getElementById(je),Y="finance.cryptoBook.v1",ce=je=>String(je).replace(/[&<>"']/g,st=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[st]),te=je=>n.formatMoney(je,"USD"),T=je=>je===null?"—":"%"+Math.trunc(Math.abs(je)),me=je=>globalThis.CoingosCurrency.unit(String(je/100)),ze=je=>{
        let[st,Et]=je.split(".");
        return st.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(Et?","+Et:"")
      },Ve=je=>(je=je.trim().replace(/\s/g,""),je.includes(",")&&(je=je.replace(/\./g,"").replace(",",".")),je),Oe=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),We=null,tt="descending",W="",L={
        version:1,baskets:[],lots:[]
      },A=null,z=null,Z=!1,ge=!1,K=()=>a.FinanceStore||localStorage,wt=a.CryptoMarket||(a.CryptoMarket=a.GatePrices.create());
      function Pt(je){
        F("cryptoWarning").hidden=!1,F("cryptoWarning").textContent=je
      }
      function ut(){
        try{
          let je=K().getItem(Y),st=je?JSON.parse(je):{
            version:1,baskets:[],lots:[]
          };
          if(!c.valid(st))throw Error("Kripto kayıtları okunamadı. Mevcut verileri korumak için kayıt işlemleri durduruldu.");
          L=st,Z=!1
        }catch(je){
          Z=!0,Pt(je.message)
        }
      }
      async function it(je){
        if(Z)throw Error("Kayıtlar okunamadığı için yeni kayıt yapılamıyor.");
        if(ge)throw Error("Önceki kaydın tamamlanmasını bekleyin.");
        if(!c.valid(je))throw Error("Kripto kayıtlarını kontrol edin.");
        ge=!0;
        try{
          await K().setItem(Y,JSON.stringify(je)),L=je,St()
        }finally{
          ge=!1
        }
      }
      function bt(je,st){
        let Et=je.value;
        je.innerHTML=(st?'<option value="all">Tüm Sepetler</option>':'<option value="">Sepet seçin</option>')+L.baskets.map(pe=>'<option value="'+ce(pe.id)+'">'+ce(pe.name)+"</option>").join(""),[...je.options].some(pe=>pe.value===Et)&&(je.value=Et)
      }
      a.addEventListener("finance:currency-change",St);
      function St(){
        bt(F("basketFilter"),!0),bt(F("lotBasket"),!1),zt();
        let je=L.lots.filter(Te=>Te.status==="open"),st=L.lots.filter(Te=>Te.status==="closed");
        Rt();
        let Et=je.reduce((Te,pt)=>Te+c.position(L,pt).costCents,0);
        F("cryptoBasketList").innerHTML=L.baskets.map((Te,pt)=>{
          let ia=je.filter(tr=>tr.basketId===Te.id),Wa=ia.reduce((tr,_a)=>tr+c.position(L,_a).costCents,0);
          return'<article class="crypto-basket"><div class="portfolio-heading"><h3><i class="dot" style="--dot:'+["#987CFA","#42B5F5","#FFD23F","#68CC76","#FF686B"][pt%5]+'"></i>'+ce(Te.name)+'</h3><span class="crypto-basket-share" title="Toplam açık yatırım maliyeti içindeki pay" aria-label="'+ce(Te.name)+" yatırım payı: %"+(Et?Math.round(Wa/Et*100):0)+'">%'+(Et?Math.round(Wa/Et*100):0)+'</span></div><div class="crypto-basket-metrics"><div class="crypto-basket-metric"><strong>'+te(Wa)+'</strong><span>Investment</span></div><div class="crypto-basket-metric"><strong data-basket-current="'+ce(Te.id)+'">—</strong><span>Current Value</span></div><div class="crypto-basket-metric"><strong>'+ia.length+"</strong><span>Open Positions</span></div></div></article>"
        }).join("")||'<p class="tx-section-caption">İlk sepetinizi oluşturup alımlarınızı bu sepete ekleyin.</p>';
        let pe=F("cryptoSearch").value.toLocaleLowerCase("tr-TR").trim(),Le=F("basketFilter").value,Ie=F("statusFilter").value,ft=L.lots.filter(Te=>(Le==="all"||Te.basketId===Le)&&(Ie==="all"||Te.status===Ie)&&(Te.code+" "+Te.symbol+" "+L.baskets.find(pt=>pt.id===Te.basketId).name).toLocaleLowerCase("tr-TR").includes(pe)).sort((Te,pt)=>pt.date.localeCompare(Te.date)||Te.id.localeCompare(pt.id));
        F("cryptoRows").innerHTML=ft.map(Te=>'<tr data-price-lot="'+ce(Te.id)+'"><td><strong>'+ce(Te.code)+'</strong></td><td><span class="crypto-ticker">'+ce(Te.symbol)+"</span></td><td>"+ce(L.baskets.find(pt=>pt.id===Te.basketId).name)+'</td><td><span class="portfolio-chip '+(Te.status==="open"?"buy":"sell")+'">'+(Te.status==="open"?"Açık":"Kapalı")+"</span></td><td>"+R.formatDate(Te.date)+'</td><td class="tx-num">'+globalThis.CoingosCurrency.unit(Te.price)+'</td><td class="tx-num">'+ze(Te.quantity)+'</td><td class="tx-num">'+ze(c.position(L,Te).quantity)+'</td><td class="tx-num">'+globalThis.CoingosCurrency.unit(Te.fee)+'</td><td class="tx-num">'+te(Te.totalCents)+'</td><td class="tx-num" data-current-value>—</td><td class="tx-num crypto-roi" data-roi>—</td><td><div class="crypto-row-actions"><span class="crypto-price-warning" data-price-warning hidden tabindex="0" role="img" aria-label="Fiyat bulunamadı; güncel değeri 0 kabul ediliyor." title="Fiyat bulunamadı; güncel değeri 0 kabul ediliyor."><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m10.3 4.4-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-2.6l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/></svg></span><button type="button" class="crypto-text-button" data-lot="'+ce(Te.id)+'">Düzenle</button></div></td></tr>').join(""),F("cryptoEmpty").hidden=ft.length>0,F("cryptoResult").textContent=ft.length+" / "+L.lots.length+" alım listeleniyor";
        let dt=[...L.sales||[]].sort((Te,pt)=>pt.date.localeCompare(Te.date));
        F("cryptoSales").hidden=!dt.length,F("cryptoSaleRows").innerHTML=dt.map(Te=>{
          let pt=L.lots.find(ia=>ia.id===Te.lotId);
          return'<tr data-rules-sale="'+ce(Te.id)+'"><td>'+R.formatDate(Te.date)+"</td><td>"+ce(pt.code)+"</td><td>"+ce(pt.symbol)+'</td><td class="tx-num">'+ze(Te.quantity)+'</td><td class="tx-num">'+globalThis.CoingosCurrency.unit(Te.price)+'</td><td class="tx-num">'+globalThis.CoingosCurrency.unit(Te.fee)+'</td><td class="tx-num">'+te(Te.netCents)+"</td></tr>"
        }).join(""),Rt();
        try{
          let Te=K().getItem("finance.crypto.v1"),pt=Te?JSON.parse(Te).trades:[];
          F("legacyCrypto").hidden=!pt?.length,F("legacyCryptoRows").innerHTML=(pt||[]).map(ia=>'<tr data-archive-trade="'+ce(ia.id)+'"><td>'+R.formatDate(ia.date)+"</td><td>"+ce(ia.symbol)+"</td><td>"+(ia.side==="buy"?"Alış":"Satış")+'</td><td class="tx-num">'+ze(String(ia.quantity/1e8))+'</td><td class="tx-num">'+me(ia.price)+"</td></tr>").join("")
        }catch{
          Pt("Önceki kripto işlemleri okunamadı; mevcut kayıtlar korunuyor.")
        }
      }
      function Rt(){
        let je=wt.state(),st={
          ...je,prices:c.effectivePrices(L,je)
        },Et=!!st.updatedAt||Object.keys(L.priceOverrides||{}).length>0,pe=c.marketValue(L,st.prices),Le=!pe.count||Et;
        F("cryptoOpenCost").textContent=te(pe.cost),F("cryptoOpenCount").textContent=String(pe.count),F("cryptoPortfolioValue").textContent=Le?te(pe.value):"—";
        let Ie=Le?pe.pnlPercent:null,ft=F("cryptoPnl");
        ft.textContent=T(Ie),ft.classList.toggle("portfolio-positive",Ie!==null&&Ie>0),ft.classList.toggle("portfolio-negative",Ie!==null&&Ie<0),F("refreshCryptoPrices").disabled=st.loading,F("cryptoPortfolioValue").parentElement.querySelector(".stat-note").textContent=pe.count?Et?st.updatedAt?[...st.prices.values()].some(dt=>dt.quote==="USDT")?"Gate fiyatları · USDT ≈ USD":"Gate · Son alınan fiyatlarla değerleme":"Manuel birim fiyatlarla değerleme":st.loading?"Gate fiyatları yükleniyor":"Update Prices ile fiyat alın":"Açık pozisyon yok",F("cryptoPriceUpdated").textContent="Son fiyat güncellemesi: "+(st.updatedAt?R.formatDate(new Intl.DateTimeFormat("sv-SE",{
          timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
        }).format(new Date(st.updatedAt)))+" "+new Intl.DateTimeFormat("tr-TR",{
          timeZone:"Europe/Istanbul",hour:"2-digit",minute:"2-digit"
        }).format(new Date(st.updatedAt)):"—"),F("cryptoPnl").parentElement.querySelector(".stat-note").textContent="(Güncel değer − kalan maliyet) / kalan maliyet";
        for(let dt of F("cryptoRows").querySelectorAll("tr[data-price-lot]")){
          let Te=L.lots.find($n=>$n.id===dt.dataset.priceLot);
          if(!Te)continue;
          let pt=c.position(L,Te),ia=Te.status==="open"&&c.remaining(L,Te)>0n,Wa=st.prices.get(Te.symbol),tr=null,_a=null,Wn=Et&&ia&&!Wa;
          if(Et&&ia)if(Wa)try{
            tr=c.decimal(Wa.price,!0).n===0n?0:c.total(Wa.price,pt.quantity,"0"),_a=pt.costCents>0?(tr-pt.costCents)/pt.costCents*100:null
          }catch{
            tr=0,Wn=!0
          }else tr=0;
          dt.dataset.sortCost=String(Te.totalCents),dt.dataset.sortCurrent=tr===null?"":String(tr),dt.dataset.sortRoi=_a===null?"":String(_a);
          let su=dt.querySelector("[data-current-value]"),Qn=dt.querySelector("[data-roi]");
          su.textContent=tr===null?"—":te(tr),Qn.textContent=T(_a),Qn.classList.toggle("portfolio-positive",_a!==null&&_a>0),Qn.classList.toggle("portfolio-negative",_a!==null&&_a<0),Qn.title=_a===null?Wn?"Fiyat bulunamadığı için ROI hesaplanamıyor.":ia?"ROI için güncel fiyat ve pozitif kalan maliyet gerekir.":"Kapalı pozisyon; güncel değer üzerinden ROI hesaplanmaz.":"(Güncel değer − kalan maliyet) / kalan maliyet";
          let Ji=Et&&ia&&!je.prices.has(Te.symbol),Ei=Ji&&!Wn&&!!Wa,sn=dt.querySelector("[data-price-warning]");
          if(sn){
            sn.hidden=!(Wn||Ji),sn.classList.toggle("crypto-price-warning-manual",Ei);
            let $n=Ei?Te.symbol+" için API fiyatı bulunamadı; "+(Wa.source==="manual"?"manuel fiyat":"son kayıtlı fiyat")+" kullanılıyor.":Te.symbol+" fiyatı bulunamadı; güncel değeri 0 kabul ediliyor. ROI hesaplanamıyor.";
            sn.title=$n,sn.setAttribute("aria-label",$n)
          }
        }
        for(let dt of F("cryptoBasketList").querySelectorAll("[data-basket-current]")){
          let Te={
            ...L,lots:L.lots.filter(ia=>ia.basketId===dt.dataset.basketCurrent)
          },pt=c.marketValue(Te,st.prices);
          dt.textContent=!pt.count||Et?te(pt.value):"—"
        }
        Pa()
      }
      let $t;
      function ea(je,st=!1){
        if(a.FinanceNotify){
          a.FinanceNotify(je,st);
          return
        }
        let Et=e.querySelector(".crypto-price-toast");
        Et||(Et=e.createElement("div"),Et.className="crypto-price-toast",Et.setAttribute("role","status"),Et.setAttribute("aria-live","polite"),e.body.append(Et)),clearTimeout($t),Et.textContent=je,Et.hidden=!1,Et.classList.toggle("crypto-price-toast-error",st),$t=a.setTimeout(()=>Et.hidden=!0,4e3)
      }
      async function Ja(){
        let je=wt.refresh(!0,L.lots.filter(Et=>Et.status==="open").map(Et=>Et.symbol));
        Rt(),await je;
        let st=wt.state();
        if(!st.error){
          let Et={
            ...L.priceOverrides||{}
          },pe=!1;
          for(let Le of Object.keys(Et)){
            let Ie=st.prices.get(Le);
            Ie&&(Et[Le]={
              price:Ie.price,updatedAt:st.updatedAt,source:"api"
            },pe=!0)
          }
          if(pe)try{
            await it({
              ...L,priceOverrides:Et
            })
          }catch{
            Rt(),ea("Fiyatlar alındı; fiyat değişiklikleri kaydedilemedi. Tekrar deneyin.",!0);
            return
          }
        }
        Rt(),ea(globalThis.RulesRuntime.cryptoRefreshMessage(st,globalThis.CoingosI18n?.language),!!st.refreshCounts?.failed||!!st.error)
      }
      function Pa(){
        for(let Et of e.querySelectorAll("[data-crypto-sort]")){
          let pe=Et.dataset.cryptoSort===We,Le=Et.querySelector(".crypto-sort-direction");
          Et.closest("th").setAttribute("aria-sort",pe?tt:"none"),Le.toggleAttribute("hidden",!pe),Le.style.transform=tt==="ascending"?"rotate(180deg)":""
        }
        if(!We)return;
        let je={
          cost:"sortCost",current:"sortCurrent",roi:"sortRoi"
        }
        [We],st=[...F("cryptoRows").querySelectorAll("tr[data-price-lot]")];
        st.sort((Et,pe)=>{
          let Le=Et.dataset[je],Ie=pe.dataset[je],ft=Le==null||Le==="",dt=Ie==null||Ie==="";
          if(ft||dt)return Number(ft)-Number(dt);
          let Te=Number(Le)-Number(Ie);
          return tt==="ascending"?Te:-Te
        }),F("cryptoRows").append(...st)
      }
      for(let je of e.querySelectorAll("[data-crypto-sort]"))je.addEventListener("click",()=>{
        tt=We===je.dataset.cryptoSort&&tt==="descending"?"ascending":"descending",We=je.dataset.cryptoSort,Pa()
      });
      F("refreshCryptoPrices").addEventListener("click",Ja);
      function Ma(){
        return F("lotSide").value==="sell"
      }
      function It(){
        try{
          let je=Ve(F("lotPrice").value),st=Ve(F("lotQuantity").value),Et=Ve(F("lotFee").value)||"0";
          F("lotPreview").textContent=te(Ma()?c.saleTotal(je,st,Et):c.total(je,st,Et))
        }catch{
          F("lotPreview").textContent="—"
        }
      }
      function Qt(){
        let je=!Ma()&&F("lotStatus").value==="closed";
        F("closedDateField").hidden=!je,F("lotClosedDate").required=je
      }
      function Me(){
        let je=L.lots.find(st=>st.id===F("lotSource").value);
        F("lotRemaining").textContent=je?globalThis.CoingosI18n.t("Kalan Miktar")+": "+ze(c.position(L,je).quantity)+" "+je.symbol:"Satılacak varlığı seçin",It()
      }
      function Ze(){
        let je=Ma();
        F("saleZeroNote").hidden=!je,F("manualPriceField").hidden=je,F("lotSourceField").hidden=!je;
        for(let st of["lotCode","lotTicker","lotBasket","lotStatus"])F(st).closest("label").hidden=je;
        if(F("lotPriceLabel").textContent=je?"Birim satış · USD":"Birim alış · USD",F("lotNetLabel").textContent=je?"Net satış geliri · USD":"Toplam alış · USD",je){
          let st=F("lotSource").value;
          F("lotSource").innerHTML='<option value="">Satılacak varlığı seçin</option>'+L.lots.filter(Et=>c.remaining(L,Et)>0n).map(Et=>'<option value="'+ce(Et.id)+'">'+ce(Et.symbol)+" — "+globalThis.CoingosI18n.t("Kalan:")+" "+ze(c.position(L,Et).quantity)+"</option>").join(""),F("lotSource").value=st,Me()
        }
        Qt(),It()
      }
      a.RulesOpenCrypto=vt;
      function vt(je){
        if(Oe=globalThis.RulesMechanisms.P.today(),Z)return;
        A=je||null,F("lotForm").reset(),F("lotError").textContent="",bt(F("lotBasket"),!1);
        let st=L.lots.find(Et=>Et.id===je);
        F("lotDialogTitle").textContent=st?"Alımı düzenle":"Kripto işlemi ekle",F("lotSide").value="buy",F("lotSide").disabled=!!st,F("lotCode").value=st?.code||"",F("lotTicker").value=st?.symbol||"",W=st&&L.priceOverrides?.[st.symbol]?.price||"",F("lotManualPrice").value=W.replace(".",","),F("lotBasket").value=st?.basketId||"",F("lotStatus").value=st?.status||"open",F("lotDate").value=st?.date||Oe,F("lotClosedDate").value=st?.closedDate||"",F("lotPrice").value=st?st.price.replace(".",","):"",F("lotQuantity").value=st?st.quantity.replace(".",","):"",F("lotFee").value=st?st.fee.replace(".",","):"0",Ze(),F("lotDialog").showModal(),st?F("lotCode").focus():F("lotSide").focus()
      }
      F("addCryptoLot").addEventListener("click",()=>vt()),F("cryptoRows").addEventListener("click",je=>{
        let st=je.target.closest("[data-lot]");
        st&&vt(st.dataset.lot)
      }),F("lotTicker").addEventListener("input",()=>{
        W=L.priceOverrides?.[F("lotTicker").value.trim().toUpperCase()]?.price||"",F("lotManualPrice").value=W.replace(".",",")
      }),F("lotSide").addEventListener("change",Ze),F("lotSource").addEventListener("change",Me),F("lotForm").addEventListener("submit",async je=>{
        je.preventDefault(),F("lotError").textContent="";
        try{
          if(Ma()){
            let Ie={
              id:globalThis.RulesMechanisms.entityId("crypto-sale"),lotId:F("lotSource").value,date:F("lotDate").value,price:Ve(F("lotPrice").value),quantity:Ve(F("lotQuantity").value),fee:Ve(F("lotFee").value)||"0"
            };
            await it(c.applySale(L,Ie)),F("lotDialog").close();
            return
          }
          let st=L.lots.find(Ie=>Ie.id===A),Et={
            ...st,id:A||globalThis.RulesMechanisms.entityId("crypto-lot"),code:F("lotCode").value.trim().toUpperCase(),symbol:F("lotTicker").value.trim().toUpperCase(),basketId:F("lotBasket").value,status:F("lotStatus").value,date:F("lotDate").value,price:Ve(F("lotPrice").value),quantity:Ve(F("lotQuantity").value),fee:Ve(F("lotFee").value)||"0"
          };
          if(delete Et.closedDate,st&&Et.status!==st.status&&(Et.autoClosed=!1),Et.status==="closed"&&(Et.closedDate=F("lotClosedDate").value,!R.validDate(Et.closedDate)||Et.closedDate<Et.date))throw Error("Kapanış tarihi, alış tarihinden önce olamaz.");
          Et.totalCents=c.total(Et.price,Et.quantity,Et.fee);
          let pe=Ve(F("lotManualPrice").value),Le={
            ...L.priceOverrides||{}
          };
          pe&&pe!==W&&(c.decimal(pe,!0),Le[Et.symbol]={
            price:pe,updatedAt:Date.now(),source:"manual"
          }),await it({
            ...L,...Object.keys(Le).length?{
              priceOverrides:Le
            }:{},lots:A?L.lots.map(Ie=>Ie.id===A?Et:Ie):[...L.lots,Et]
          }),F("lotDialog").close()
        }catch(st){
          F("lotError").textContent=st.message
        }
      });
      function zt(){
        F("basketManagerList").innerHTML=L.baskets.map(je=>'<button type="button" class="crypto-basket-manager-item" data-manage-basket="'+ce(je.id)+'" aria-pressed="'+(z===je.id)+'"><span><strong>'+ce(je.name)+"</strong><small>"+ce(je.risk||"Risk notu eklenmedi")+'</small></span><span class="crypto-basket-manager-edit">Düzenle</span></button>').join("")||'<p class="tx-section-caption">Henüz basket yok. Yeni Basket ile oluşturabilirsiniz.</p>'
      }
      function Ut(je){
        z=je||null;
        let st=L.baskets.find(Et=>Et.id===je);
        F("basketForm").reset(),F("basketName").value=st?.name||"",F("basketRisk").value=st?.risk||"",F("basketError").textContent="",F("basketSaved").textContent="",F("basketFormTitle").textContent=st?"Basket Düzenle":"Yeni Basket",zt(),F("basketName").focus()
      }
      function ya(){
        Z||(Ut(),F("basketDialog").showModal(),F("basketName").focus())
      }
      F("addBasket").addEventListener("click",ya),F("newBasket").addEventListener("click",()=>{
        ge||Ut()
      }),F("basketManagerList").addEventListener("click",je=>{
        let st=je.target.closest("[data-manage-basket]");
        st&&!ge&&Ut(st.dataset.manageBasket)
      }),F("basketForm").addEventListener("submit",async je=>{
        je.preventDefault(),F("basketError").textContent="";
        try{
          let st={
            id:z||crypto.randomUUID(),name:F("basketName").value.trim(),risk:F("basketRisk").value.trim()
          };
          if(!st.name)throw Error("Sepet adı girin.");
          if(L.baskets.some(Et=>Et.id!==st.id&&Et.name.toLocaleLowerCase("tr-TR")===st.name.toLocaleLowerCase("tr-TR")))throw Error("Bu isimde bir sepet zaten var.");
          await it({
            ...L,baskets:z?L.baskets.map(Et=>Et.id===st.id?st:Et):[...L.baskets,st]
          }),Ut(st.id),F("basketSaved").textContent="Basket kaydedildi."
        }catch(st){
          F("basketError").textContent=st.message
        }
      });
      for(let je of["lot","basket"])for(let st of["Close","Cancel"])F(je+st).addEventListener("click",()=>{
        ge||F(je+"Dialog").close()
      });
      for(let je of["lotPrice","lotQuantity","lotFee"])F(je).addEventListener("input",It);
      F("lotStatus").addEventListener("change",Qt);
      for(let je of["basketFilter","statusFilter"])F(je).addEventListener("change",St);
      F("cryptoSearch").addEventListener("input",St);
      for(let je of["lot","basket"])F(je+"Dialog").addEventListener("cancel",st=>{
        ge&&st.preventDefault()
      });
      a.addEventListener("finance:store-update",je=>{
        (je.detail.ids.includes("cryptoBook")||je.detail.ids.includes("crypto"))&&(ut(),St())
      }),ut(),St()
    })()
  })
}