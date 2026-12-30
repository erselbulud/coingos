function yt(v,Q,ne){
  const ie=I.get(v==="income"?"Finance-Income.html":v==="expenses"?"Finance-Transactions.html":v==="cryptoBook"?"Finance-Crypto.html":v==="balance"?"Finance-Assets.html":"Finance-Investments.html");
  if(!ie)return Q;
  const ae=D?.state===ie?D.form:ie.stage.querySelector("dialog[open] form");
  if(!ae)return Q;
  if(v==="income"||v==="expenses")for(const Be of Q.records){
    const Pe=ne.records.find(Lt=>Lt.id===Be.id);
    if(Pe&&JSON.stringify(Pe)===JSON.stringify(Be))continue;
    const Ke=ae.querySelector("[data-rules-field=nativeCurrency]")?.value||Pe?.nativeCurrency||"TRY";
    Object.assign(Be,{
      ...Pe,...Be,nativeCurrency:Ke,nativeAmount:Dt(Be.amountKurus),estimated:!!ae.querySelector("[data-rules-field=estimated]")?.checked,stableOrder:Pe?.stableOrder??Date.now()
    });
    const Ye=ae.querySelector("[data-rules-field=statementId]")?.value;
    if(Yu(Be,Ye,d.peek().finance,Pe),v==="expenses")if(Be.capitalized=!!ae.querySelector("[data-rules-field=capitalized]")?.checked,Be.capitalized){
      if(Be.assetId=ae.querySelector("[data-rules-field=capitalAsset]").value,!Be.assetId)throw Error("Maliyetine eklenecek fiziksel varlığı seçin.");
      if(Ye)throw Error("Varlık maliyeti için nakit ödeme kullanın.")
    }else delete Be.assetId
  }
  if(v==="cryptoBook"){
    const Be=ie.document.getElementById("lotSide").value!=="sell";
    for(const Pe of Q.lots){
      const Ke=ne.lots.find(Ye=>Ye.id===Pe.id);
      if((!Ke||JSON.stringify(Ke)!==JSON.stringify(Pe))&&(Pe.estimated=Be?!!ae.querySelector("[data-rules-field=estimatedCrypto]")?.checked:!!Ke?.estimated,Pe.stableOrder=Ke?.stableOrder??Date.now(),Be&&ie.pendingCryptoInput&&Object.assign(Pe,{
        nativeCurrency:ie.pendingCryptoInput.nativeCurrency,nativePrice:ie.pendingCryptoInput.nativePrice,nativeFee:ie.pendingCryptoInput.nativeFee,historicalRate:ie.pendingCryptoInput.historicalRate
      })),Be&&Pe.status==="closed"&&(!Ke||Ke.status!=="closed")){
        const Ye=d.peek().finance.opening;
        if(Ye&&Pe.closedDate<Ye.date&&Ye.positions.some(be=>be.lotId===Pe.id))throw Error("Bu alım başlangıç pozisyonunda mevcut. Başlangıçtan önce kapanmışsa başlangıç pozisyonunu da düzeltin.");
        if(!b.default.date(Pe.closedDate)||Pe.closedDate>b.default.today())throw Error("Geçerli kapanış tarihi girin.");
        const Lt=b.default.clone(Q),Xt=Lt.lots.find(be=>be.id===Pe.id);
        Xt.status="open",delete Xt.closedDate;
        const Yt=Ar(Lt,Pe.closedDate).lots[Pe.id]?.quantity;
        Yt?.cmp(0)>0&&(Q.sales||=[],Q.sales.push({
          id:crypto.randomUUID(),lotId:Pe.id,date:Pe.closedDate,price:"0",quantity:Yt.text(),fee:"0",netCents:0,closure:"manual-zero-sale"
        }))
      }
    }
    ie.pendingCryptoInput=null
  }
  if(v==="investments")for(const Be of Q.trades){
    const Pe=ne.trades.find(Ke=>Ke.id===Be.id);
    (!Pe||JSON.stringify(Pe)!==JSON.stringify(Be))&&Object.assign(Be,{
      ...Pe,...Be,...ie.preparedInvestment,stableOrder:Pe?.stableOrder??Date.now()
    })
  }
  if(v==="balance"){
    for(let Be=0;
    Be<Q.debts.length;
    Be++){
      const Pe=Q.debts[Be],Ke=ne.debts.find(Ye=>Ye.id===Pe.id);
      if(Q.debts[Be]={
        ...Ke,...Pe
      },ae===ie.document.getElementById("debtForm")&&(!Ke||Pe.id===ie.editingDebt)){
        if(Q.debts[Be].nativeCurrency=Ke?.nativeCurrency||ae.querySelector("[data-rules-field=debtCurrency]").value,Q.debts[Be].nativeInitial=Ke?.nativeInitial||Dt(Pe.initial),Q.debts[Be].date=Ke?.date||Pe.valued,Ke&&Ke.type!=="card"&&Pe.remaining!==Ke.remaining){
          const Ye=d.peek().finance.opening;
          if(Ye&&Pe.valued<Ye.date)throw Error("Bakiye düzeltme tarihi başlangıç tarihinden önce olamaz.");
          Q.debts[Be].balanceUpdates=[...Ke.balanceUpdates||[],{
            id:crypto.randomUUID(),date:Pe.valued,amount:Dt(Pe.remaining),rate:Dt(Pe.rate,1e6),order:Date.now()*1e3
          }]
        }
        ae.querySelector("[data-rules-field=bankLoan]").checked&&(Q.debts[Be].loan=ke(ie,ae))
      }
    }
    if(ae===ie.document.getElementById("paymentForm"))for(const Be of Q.payments||[]){
      const Pe=ne.payments?.find(Ke=>Ke.id===Be.id);
      if(!(Pe&&JSON.stringify(Pe)===JSON.stringify(Be))&&(Be.installmentId=ae.querySelector("[data-rules-field=installmentId]").value||void 0,Be.early=ae.querySelector("[data-rules-field=paymentMode]").value==="early",Be.early)){
        delete Be.installmentId;
        const Ke=ae.querySelector("[data-rules-field=replacementPlan]").value.trim();
        if(Ke)try{
          const Ye=JSON.parse(Ke),Lt=Dt(Be.before-Be.principal);
          Be.replacementPlan=b.default.amortize({
            gross:Lt,net:Lt,bankPlan:Array.isArray(Ye)?Ye:Ye.rows
          })
        }catch{
          throw Error("Kalan ödeme planı geçerli JSON olmalı.")
        }
      }
    }
    if(ae===ie.document.getElementById("assetForm")){
      for(const Be of Q.assets){
        const Pe=ne.assets.find(Ke=>Ke.id===Be.id);
        (!Pe||JSON.stringify(Pe)!==JSON.stringify(Be))&&(Be.acquisitionFees=b.default.rat(Br(ae.querySelector("[data-rules-field=acquisitionFees]").value||"0",{
          zero:!0
        })).mul(100).round(),Be.estimated=ae.querySelector("[data-rules-field=estimatedAsset]").checked)
      }
      for(const Be of Q.assetSales||[]){
        const Pe=ne.assetSales?.find(Ke=>Ke.id===Be.id);
        (!Pe||JSON.stringify(Pe)!==JSON.stringify(Be))&&(Be.fee=b.default.rat(Br(ae.querySelector("[data-rules-field=assetSaleFee]").value||"0",{
          zero:!0
        })).mul(100).round())
      }
    }
  }
  const le=[];
  if(v==="cryptoBook"&&ae.querySelector("[data-rules-field=openingCrypto]")?.checked){
    const Be=d.peek().finance.opening;
    for(const Pe of Q.lots)(!ne.lots.some(Ke=>Ke.id===Pe.id)||Pe.id===ie.editingLot)&&!Be?.positions.some(Ke=>Ke.lotId===Pe.id)&&le.push({
      kind:"position",eventId:"crypto-buy:"+Pe.id
    })
  }
  if(v==="balance"){
    if(ae.querySelector("[data-rules-field=openingAsset]")?.checked)for(const Be of Q.assets)ne.assets.some(Pe=>Pe.id===Be.id)||le.push({
      kind:"asset",recordId:Be.id
    });
    if(ae.querySelector("[data-rules-field=openingDebt]")?.checked)for(const Be of Q.debts)ne.debts.some(Pe=>Pe.id===Be.id)||(Be.legacyOpeningOnly=!0,le.push({
      kind:"debt",recordId:Be.id,amount:Dt(Be.remaining)
    }))
  }
  return le.length&&(Q._openingChanges=le),Q
}
function ct(){
  h||(h=!0,queueMicrotask(()=>{
    h=!1;
    for(const v of I.values())if(v.active)try{
      E.refresh(v),Ce(v),S.refresh(v),g.refresh();
      const Q=v.stage.querySelector(".currency-switch");
      if(Q&&(Q.title="TL / USD Gösterimi"),["Finance-Dashboard.html","Finance-Income.html","Finance-Transactions.html"].includes(v.file)){
        const ie=E.report(E.selection(v));
        d.ensureReport(ie.end),ie.start===d.peek().finance.opening?.date&&d.ensureReport(ie.start);
        const ae=new Date(ie.start+"T12:00:00Z");
        ae.setUTCDate(ae.getUTCDate()-1),d.ensureReport(ae.toISOString().slice(0,10))
      }
      const ne=v.stage.querySelector("[data-rules-cash]");
      if(ne){
        const ie=E.report(E.selection(v)).end,ae=d.valued(ie);
        ne.querySelector("[data-rules-cash-value]").textContent=ae.available&&!ae.missingFx?C(B()==="TRY"?ae.cash:ae.cash.div(ae.fx.value)):"—",ne.querySelector("[data-rules-cash-value]").title=ae.available?d.status().pending||d.status().drafts.length?"Bu cihazda kayıtlı · Aktarım bekliyor":"Tek TL nakit hesabı · "+ie.split("-").reverse().join("."):"Bu tarih için başlangıç durumu bulunmuyor."
      }
    }catch(Q){
      console.error("Finansal görünüm hazırlanamadı",v.file,Q),d.notify("Bazı hesaplar gösterilemiyor: "+Q.message,!0)
    }
  }))
}
function Bt(v){
  for(const Q of Object.values(v)){
    const ne=Q.initialize;
    Q.initialize=function(ie){
      const ae=ie.run;
      ie.run=le=>{
        ae(le),_(ie),xh(d,ie);
        const Be=ie.window.FinanceLedgerConfig?.categories?.find(Pe=>Pe.id==="interest");
        Be&&(Be.name="Mevduat ve Faiz Geliri")
      },ne.call(this,ie),ie.run=ae,Ne(ie)
    }
  }
}
function M(v,Q){
  return Q==="transactionForm"?v.file==="Finance-Income.html"?"income":"expenses":Q==="lotForm"?"cryptoBook":Q==="tradeForm"?"investments":"balance"
}