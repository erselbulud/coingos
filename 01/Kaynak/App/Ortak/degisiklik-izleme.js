return document.addEventListener("change",v=>{
  const Q=[...I.values()].find(ie=>ie.stage.contains(v.target));
  if(!Q)return;
  const ne=v.target.closest("form");
  ne&&(v.target.type==="date"||["assetSide","assetSaleSource","paymentDebt"].some(ie=>v.target===Q.document.getElementById(ie))?we(Q,ne).then(()=>et(Q,ne)).catch(()=>{}):et(Q,ne))
}),document.addEventListener("input",v=>{
  const Q=[...I.values()].find(ie=>ie.stage.contains(v.target)),ne=v.target.closest("form");
  Q&&ne&&et(Q,ne)
}),document.addEventListener("submit",async v=>{
  const Q=v.target;
  if(Q.__rulesPrepared){
    delete Q.__rulesPrepared;
    return
  }
  const ne=[...I.values()].find(le=>le.stage.contains(Q));
  if(!ne)return;
  const ie=Q.id.split("--").at(-1),ae={
    transactionForm:"formError",lotForm:"lotError",tradeForm:"tradeError",assetForm:"assetError",debtForm:"debtError",paymentForm:"paymentError"
  };
  if(ae[ie]&&(v.preventDefault(),v.stopImmediatePropagation(),!(Q.dataset.rulesPreparing||d.busy()))){
    Q.dataset.rulesPreparing="true";
    try{
      if(ne.file==="Finance-Income.html"&&ne.document.getElementById("inputDate").value>b.default.today())throw Error("Gelecek tarihli gelir kaydedilemez.");
      if(ie==="debtForm"&&ne.debtFormUI.prepare(),ie==="paymentForm"&&ne.paymentFormUI?.prepare(),await we(ne,Q),ie==="tradeForm"&&await H(ne,Q),ie==="debtForm"&&Q.querySelector("[data-rules-field=bankLoan]").checked){
        const Be=ke(ne,Q);
        ne.document.getElementById("debtPayment").value=rr(Be.plan.rows[Be.openingPaidThrough]?.total||"0"),ne.document.getElementById("debtRemaining").value.trim()||(ne.document.getElementById("debtRemaining").value=ne.document.getElementById("debtInitial").value)
      }
      ht(ne,Q);
      const le=ie==="lotForm"?ne.cryptoFormUI.prepare():null;
      ie==="lotForm"&&(ne.pendingCryptoInput=le),Q.__rulesPrepared=!0,Q.dispatchEvent(new Event("submit",{
        bubbles:!0,cancelable:!0
      })),le&&queueMicrotask(()=>ne.cryptoFormUI.restore(le))
    }catch(le){
      if(navigator.onLine===!1||le.code==="offline-rate"||le instanceof TypeError)try{
        await d.queueForm(Re(ne,Q)),Q.closest("dialog").close()
      }catch(Pe){
        ne.document.getElementById(ae[ie]).textContent=Pe.message
      }else ne.document.getElementById(ae[ie]).textContent=le.message
    }finally{
      delete Q.dataset.rulesPreparing
    }
  }
},!0),window.addEventListener("coingos:currency-change",ct),{
  paymentMeta:()=>{
    const v=I.get("Finance-Assets.html"),Q=v.document.getElementById("paymentForm");
    return v.paymentFormUI?.meta()||{
      nativeCurrency:Q.querySelector("[data-rules-field=paymentCurrency]").value
    }
  },attach:Ne,decorateViews:Bt,enrich:yt,refresh:ct,opening:V,correction:U,format:C,pair:x,expectedDraft:O,replayDraft:Ft,replayModal:De,submissionStarted:rt,submissionComplete:Nt,replayCommandId:()=>D?.draft.id||P?.id||null,replayEntityId:()=>D?.draft.entityId||null,cryptoSaleEdit:()=>I.get("Finance-Crypto.html")?.editingCryptoSale||null,tradeEdit:()=>I.get("Finance-Investments.html")?.editingTrade||null,tradeMeta:()=>{
    const v=I.get("Finance-Investments.html"),Q=v?.document.getElementById("tradeForm");
    return{
      nativeCurrency:Q?.querySelector("[data-rules-field=nativeCurrency]")?.value||"USD",historicalRate:Q?.dataset.rulesRateDate===v?.document.getElementById("tradeDate").value?Q?.dataset.rulesRate:void 0
    }
  },paymentEdit:()=>I.get("Finance-Assets.html")?.editingPayment||null,get saving(){
    return m||!!D||!!P
  }
}