function(t){
  globalThis.addEventListener("coingos:currency-change",()=>t.events.dispatchEvent(new Event("finance:currency-change"))),t.run(function(e,a,r,n,i,s,o,u,p){
    a.PortfolioConfig={
      key:"finance.investments.v1",kind:"investment",assets:[{
        symbol:"THYAO",name:"Türk Hava Yolları",type:"Hisse · BIST",color:"#FF686B",quote:850,avatar:"TH"
      },{
        symbol:"SPY",name:"S&P 500 ETF",type:"Yabancı ETF",color:"#987CFA",quote:58e3,avatar:"SP"
      },{
        symbol:"XAU",name:"Altın",type:"Değerli maden · ons",color:"#FFD23F",quote:265e3,avatar:"Au"
      },{
        symbol:"FON",name:"Örnek yatırım fonu",type:"Yatırım fonu",color:"#68CC76",quote:125,avatar:"F"
      }],trades:[{
        date:"2026-11-03",symbol:"THYAO",side:"buy",quantity:1e10,price:775,fee:150
      },{
        date:"2026-11-08",symbol:"SPY",side:"buy",quantity:8e8,price:55e3,fee:400
      },{
        date:"2026-11-12",symbol:"XAU",side:"buy",quantity:2e8,price:25e4,fee:500
      },{
        date:"2026-12-01",symbol:"FON",side:"buy",quantity:15e10,price:115,fee:0
      },{
        date:"2026-12-03",symbol:"THYAO",side:"buy",quantity:5e9,price:800,fee:100
      }]
    }
  }),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      let c=a.PortfolioConfig,{
        valueCents:R,calculate:F
      }
      =i,Y=ut=>e.getElementById(ut),ce=ut=>String(ut).replace(/[&<>"']/g,it=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[it]),te=ut=>n.formatMoney(ut,"USD"),T=ut=>new Intl.NumberFormat("tr-TR",{
        maximumFractionDigits:8
      }).format(ut/1e8),me=ut=>new Intl.NumberFormat("tr-TR",{
        maximumFractionDigits:1
      }).format(ut)+"%",ze=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),Ve=[],Oe=!0,We=!1,tt="holdings";
      function W(ut){
        Y("portfolioWarning").hidden=!1,Y("portfolioWarning").textContent=ut
      }
      let L=ut=>ut&&typeof ut.id=="string"&&ut.id.length<100&&n.validDate(ut.date)&&c.assets.some(it=>it.symbol===ut.symbol)&&["buy","sell"].includes(ut.side)&&Number.isSafeInteger(ut.quantity)&&ut.quantity>0&&ut.quantity<=99999999999999&&Number.isSafeInteger(ut.price)&&ut.price>=0&&(ut.side==="sell"||ut.price>0||ut.nativePrice&&Number(ut.nativePrice)>0)&&ut.price<=99999999999999&&Number.isSafeInteger(ut.fee)&&ut.fee>=0&&ut.fee<=99999999999999;
      function A(){
        try{
          let ut=a.FinanceStore.getItem(c.key);
          if(ut!==null){
            let it=JSON.parse(ut);
            if(it.version!==1||!Array.isArray(it.trades)||!it.trades.every(L)||new Set(it.trades.map(bt=>bt.id)).size!==it.trades.length)throw Error("invalid");
            F(it.trades,c.assets),Ve=it.trades,Oe=!1;
            return
          }
        }catch{
          We=!0,Y("saveTrade").disabled=!0,W("Yerel kayıtlar okunamadı. Mevcut verileri korumak için yeni kayıt ekleme durduruldu. Gösterilen portföy örnektir.")
        }
        Ve=c.trades.map((ut,it)=>({
          ...ut,id:"demo-"+it
        }))
      }
      function z(){
        return Oe?c.assets:c.assets.map(ut=>{
          let it=Ve.filter(bt=>bt.symbol===ut.symbol).map((bt,St)=>({
            ...bt,index:St
          })).sort((bt,St)=>bt.date.localeCompare(St.date)||bt.index-St.index).at(-1);
          return{
            ...ut,quote:it?it.price:0
          }
        })
      }
      function Z(ut){
        return'<span class="asset-avatar'+(c.kind==="crypto"?" crypto":"")+'" style="--asset:'+ut.color+'">'+ut.avatar+"</span>"
      }
      function ge(ut){
        return'<div class="portfolio-asset">'+Z(ut)+"<div>"+ut.symbol+'<div class="asset-sub">'+ut.name+"</div></div></div>"
      }
      a.addEventListener("finance:currency-change",K);
      function K(){
        let ut=F(Ve,z()),it=ut.filter(Me=>Me.quantity>0),bt=it.reduce((Me,Ze)=>Me+Ze.value,0),St=it.reduce((Me,Ze)=>Me+Ze.cost,0),Rt=bt-St,$t=Y("portfolioSearch").value.toLocaleLowerCase("tr-TR").trim(),ea=Me=>(Me.symbol+" "+Me.name).toLocaleLowerCase("tr-TR").includes($t),Ja=it.filter(ea),Pa=[...Ve].sort((Me,Ze)=>Ze.date.localeCompare(Me.date)).filter(Me=>ea(ut.find(Ze=>Ze.symbol===Me.symbol)||c.assets.find(Ze=>Ze.symbol===Me.symbol)));
        Y("portfolioValue").textContent=te(bt),Y("portfolioCost").textContent=te(St),Y("portfolioPnl").textContent=(Rt>0?"+":"")+te(Rt),Y("portfolioPnl").classList.toggle("portfolio-positive",Rt>=0),Y("portfolioPnl").classList.toggle("portfolio-negative",Rt<0),Y("portfolioCount").textContent=String(it.length),Y("quoteHeading").textContent=Oe?"ÖRNEK FİYAT":"SON İŞLEM FİYATI",Y("quoteCaption").textContent=Oe?"Tasarım örnekleri · Güncel piyasa fiyatı değildir":"Son işlem fiyatları · Canlı piyasa fiyatı değildir",Y("portfolioValue").parentElement.querySelector(".stat-note").textContent=Oe?"Örnek değerleme fiyatlarına göre":"Her varlığın son işlem fiyatına göre",Y("holdingsRows").innerHTML=Ja.map(Me=>'<tr data-rules-symbol="'+ce(Me.symbol)+'"><td>'+ge(Me)+'</td><td class="tx-num">'+T(Me.quantity)+'</td><td class="tx-num tx-muted">'+te(Me.average)+'</td><td class="tx-num">'+te(Me.quote)+'</td><td class="tx-num">'+te(Me.value)+'</td><td class="tx-num '+(Me.value-Me.cost>=0?"portfolio-positive":"portfolio-negative")+'">'+(Me.value>Me.cost?"+":"")+te(Me.value-Me.cost)+"</td></tr>").join(""),Y("tradeRows").innerHTML=Pa.map(Me=>{
          let Ze=ut.find(vt=>vt.symbol===Me.symbol)||c.assets.find(vt=>vt.symbol===Me.symbol);
          return'<tr data-rules-trade="'+ce(Me.id)+'"><td>'+n.formatDate(Me.date)+"</td><td>"+ge(Ze)+'</td><td><span class="portfolio-chip '+Me.side+'">'+(Me.side==="buy"?"Alış":"Satış")+'</span></td><td class="tx-num">'+T(Me.quantity)+'</td><td class="tx-num">'+te(Me.price)+'</td><td class="tx-num tx-muted">'+te(Me.fee)+'</td><td class="tx-num">'+te(R(Me.quantity,Me.price)+(Me.side==="buy"?Me.fee:-Me.fee))+"</td></tr>"
        }).join(""),Y("holdingsPanel").hidden=tt!=="holdings",Y("historyPanel").hidden=tt!=="history",Y("holdingsTab").setAttribute("aria-selected",String(tt==="holdings")),Y("historyTab").setAttribute("aria-selected",String(tt==="history")),Y("holdingsTab").tabIndex=tt==="holdings"?0:-1,Y("historyTab").tabIndex=tt==="history"?0:-1;
        let Ma=tt==="holdings"?Ja.length:Pa.length;
        Y("portfolioEmpty").hidden=Ma>0,Y("portfolioResult").textContent=Ma+(tt==="holdings"?" varlık listeleniyor":" işlem listeleniyor");
        let It=0,Qt=it.map(Me=>{
          let Ze=It;
          return It+=bt?Me.value/bt*100:0,Me.color+" "+Ze+"% "+It+"%"
        });
        Y("allocation").style.background=bt?"conic-gradient("+Qt.join(",")+")":"#30363a",Y("allocationCount").textContent=it.length+" varlık",Y("allocationLegend").innerHTML=it.map(Me=>'<div class="allocation-line"><span><i class="dot" style="--dot:'+Me.color+'"></i>'+Me.symbol+"</span><span>"+me(bt?Me.value/bt*100:0)+"</span></div>").join("")||'<span class="tx-muted">Henüz varlık yok.</span>',Y("watchList").innerHTML=ut.filter(Me=>Oe||Me.quantity>0).map(Me=>'<div class="watch-row"><div class="portfolio-asset">'+Z(Me)+"<div>"+Me.symbol+'<div class="asset-sub">'+Me.type+'</div></div></div><div class="watch-price">'+te(Me.quote)+"<small>"+(Oe?"Örnek fiyat":"Son işlem")+"</small></div></div>").join("")||'<span class="tx-muted">İlk işleminizi ekleyin.</span>',Y("chartCaption").textContent=Oe?"Örnek portföy değerinin son altı aylık görünümü":"Gerçek işlemler için geçmiş değerleme serisi henüz oluşturulmadı",Y("portfolioChart").innerHTML=Oe?'<svg class="portfolio-chart" viewBox="0 0 800 155" preserveAspectRatio="none" role="img" aria-label="Temsili portföy grafiği; gerçek geçmiş veri değildir"><defs><linearGradient id="portfolioFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4ff5b" stop-opacity=".24"/><stop offset="1" stop-color="#b4ff5b" stop-opacity="0"/></linearGradient></defs><path d="M0 35H800M0 80H800M0 125H800" stroke="#343c3b" stroke-width=".6" stroke-dasharray="4 7"/><path d="M0 132C40 130 45 96 88 106S140 115 177 88 217 108 258 77 298 103 348 60 380 88 430 70 482 35 528 43 586 59 630 31 682 40 730 15 768 28 800 10V155H0Z" fill="url(#portfolioFade)" stroke="none"/><path d="M0 132C40 130 45 96 88 106S140 115 177 88 217 108 258 77 298 103 348 60 380 88 430 70 482 35 528 43 586 59 630 31 682 40 730 15 768 28 800 10" stroke="#b4ff5b" stroke-width="2.3"/></svg><div class="portfolio-chart-labels"><span>07.2026</span><span>08.2026</span><span>09.2026</span><span>10.2026</span><span>11.2026</span><span>12.2026</span></div>':'<div class="portfolio-empty-chart">Değerleme grafiği için zaman içindeki fiyat kayıtları gerekir.<br>İşlemlerinizi aşağıdaki listeden takip edebilirsiniz.</div>'
      }
      function wt(){
        let ut=n.parseDecimal(Y("tradeQuantity").value,8),it=globalThis.RulesMechanisms.unitCents(Y("tradePrice").value,Y("tradeSide").value==="sell"),bt=Y("tradeFee").value.trim(),St=/^0(?:[.,]0+)?$/.test(bt)||!bt?0:globalThis.RulesMechanisms.unitCents(bt,!0);
        return{
          quantity:ut,price:it,fee:St,...globalThis.RulesMechanisms.tradeFields(Y("tradePrice").value,Y("tradeFee").value)
        }
      }
      function Pt(){
        let ut=Y("tradeSide").value==="buy";
        Y("tradeNetLabel").textContent=ut?"Toplam ödeme · USD":"Net satış geliri · USD";
        try{
          let it=wt(),bt=R(it.quantity,it.price)+(ut?it.fee:-it.fee);
          Y("tradePreview").textContent=bt>=0?te(bt):"—"
        }catch{
          Y("tradePreview").textContent="—"
        }
      }
      for(let ut of c.assets){
        let it=e.createElement("option");
        it.value=ut.symbol,it.textContent=ut.symbol+" · "+ut.name,Y("tradeAsset").append(it)
      }
      Y("addTrade").addEventListener("click",()=>{
        Y("tradeForm").reset(),Y("tradeDate").value=globalThis.RulesMechanisms.P.today(),Y("tradeFee").value="0",Y("tradeError").textContent="",Pt(),Y("tradeDialog").showModal(),Y("tradeQuantity").focus()
      });
      for(let ut of["closeTrade","cancelTrade"])Y(ut).addEventListener("click",()=>Y("tradeDialog").close());
      for(let ut of["tradeQuantity","tradePrice","tradeFee"])Y(ut).addEventListener("input",Pt);
      Y("tradeSide").addEventListener("change",Pt),Y("tradeForm").addEventListener("submit",async ut=>{
        if(ut.preventDefault(),Y("tradeError").textContent="",We){
          Y("tradeError").textContent="Yerel kayıtlar okunamadığı için kayıt eklenemiyor.";
          return
        }
        try{
          let it={
            id:globalThis.RulesMechanisms.tradeEdit()||globalThis.RulesMechanisms.entityId("investment"),date:Y("tradeDate").value,symbol:Y("tradeAsset").value,side:Y("tradeSide").value,...wt()
          };
          if(!L(it))throw Error("Tarih, varlık ve tutar alanlarını kontrol edin.");
          let bt=!Oe&&Ve.some(St=>St.id===it.id)?Ve.map(St=>St.id===it.id?it:St):[...Oe?[]:Ve,it];
          F(bt,c.assets);
          try{
            await a.FinanceStore.setItem(c.key,JSON.stringify({
              version:1,trades:bt
            }))
          }catch{
            throw Error("Kayıt yapılamadı. Cihazdaki depolama alanını kontrol edin. Formdaki bilgileri koruduk.")
          }
          Ve=bt,Oe=!1,Y("portfolioSearch").value="",Y("tradeDialog").close(),K()
        }catch(it){
          Y("tradeError").textContent=it.message
        }
      });
      for(let ut of["holdings","history"])Y(ut+"Tab").addEventListener("click",()=>{
        tt=ut,K()
      });
      e.querySelector(".portfolio-tabs").addEventListener("keydown",ut=>{
        ["ArrowLeft","ArrowRight","Home","End"].includes(ut.key)&&(ut.preventDefault(),tt=ut.key==="Home"?"holdings":ut.key==="End"||tt==="holdings"?"history":"holdings",K(),Y(tt+"Tab").focus())
      }),Y("portfolioSearch").addEventListener("input",K),A(),K(),a.addEventListener("finance:store-update",ut=>{
        let it=c.kind==="crypto"?"crypto":"investments";
        ut.detail.ids.includes(it)&&(A(),K())
      })
    })()
  })
}