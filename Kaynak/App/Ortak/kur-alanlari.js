async function we(v,Q){
  const ne=Symbol();
  Q.__rulesFxRequest=ne;
  const ie=Q.id.split("--").at(-1),ae=ie==="transactionForm"?[["inputDate","inputRate"]]:ie==="assetForm"?v.document.getElementById("assetSide").value==="sell"?[["assetSaleDate","assetSaleRate"]]:[["assetDate","assetPurchaseRate"],["assetValued","assetRate"]]:ie==="debtForm"?[["debtValued","debtRate"]]:ie==="paymentForm"?[["paymentDate","paymentRate"]]:[];
  for(const[le,Be]of ae){
    const Pe=v.document.getElementById(le).value;
    if(!b.default.date(Pe)||Pe>b.default.today())throw Error("Geçerli işlem tarihi seçin.");
    const Ke=await d.history.fx(Pe);
    if(Q.__rulesFxRequest!==ne||v.document.getElementById(le).value!==Pe)throw Error("İşlem tarihi değişti; kuru yeniden hazırlayın.");
    const Ye=v.document.getElementById(Be);
    Ye.value=rr(b.default.rat(Ke.value).text(6)),Ye.dispatchEvent(new Event("input",{
      bubbles:!0
    }))
  }
  if(ie==="lotForm"||ie==="tradeForm"){
    const le=v.document.getElementById(ie==="lotForm"?"lotDate":"tradeDate").value;
    if(ie==="lotForm"&&Q.dataset.rulesRateDate!==le&&(Q.querySelector("[data-rules-field=cryptoBuyRate]").value=""),!b.default.date(le)||le>b.default.today())throw Error("Geçerli işlem tarihi seçin.");
    const Be=await d.history.fx(le);
    if(Q.__rulesFxRequest!==ne||v.document.getElementById(ie==="lotForm"?"lotDate":"tradeDate").value!==le)throw Error("İşlem tarihi değişti; kuru yeniden hazırlayın.");
    Q.dataset.rulesRate=Be.value,Q.dataset.rulesRateDate=le
  }
}
function et(v,Q){
  const ne=Q.id.split("--").at(-1),ie=le=>Q.querySelector('[data-rules-field="'+le+'"]'),ae=(le,Be=!1)=>b.default.rat(d.decimal(v.document.getElementById(le).value,Be));
  if(ne==="lotForm"){
    const le=ie("cryptoBuyRate"),Be=v.document.getElementById("lotSide").value==="sell";
    le.value=Q.dataset.rulesRateDate===v.document.getElementById("lotDate").value?rr(Q.dataset.rulesRate):"",v.document.getElementById("lotPriceLabel").textContent=Be?"Birim Satış":"Birim Alış",v.document.getElementById("lotNetLabel").textContent=Be?"Net Satış Geliri":"Toplam Alış";
    const Pe=v.document.getElementById("lotFee").closest("label");
    Pe.firstChild?.nodeType===3&&(Pe.firstChild.nodeValue="Komisyon")
  }
  if(ne==="paymentForm"){
    const le=ne==="debtForm"?ie("debtCurrency").value:d.debtCurrency(v.document.getElementById("paymentDebt").value),Be=ne==="paymentForm"?ie("paymentCurrency").value:le;
    for(const Pe of ne==="debtForm"?["debtInitial","debtRemaining","debtPayment"]:["paymentTotal","paymentPrincipal","paymentInterest","paymentFees"]){
      const Ke=v.document.getElementById(Pe).closest("label"),Ye=[...Ke.childNodes].find(Lt=>Lt.nodeType===3);
      Ye&&(Ye.nodeValue=Ye.nodeValue.replace(/(?:TL|USD)\s*$/,(Pe==="paymentPrincipal"||ne==="debtForm"?le:Be)==="TRY"?"TL":"USD"))
    }
  }
  try{
    if(ne==="transactionForm"){
      const le=ie("nativeCurrency").value,Be=ae("inputAmount"),Pe=ae("inputRate"),Ke=v.document.getElementById("inputAmount").closest("label");
      Ke.firstChild.nodeType===3&&(Ke.firstChild.nodeValue="Tutar · "+(le==="TRY"?"TL":"USD")),v.document.getElementById("conversionPreview").textContent=x(b.default.pair(Be,le,Pe))
    }
    if(ne==="lotForm"){
      const le=v.document.getElementById("lotSide").value==="sell",Be=le?"USD":ie("cryptoBuyCurrency").value,Pe=ae("lotPrice",le).mul(ae("lotQuantity")),Ke=ae("lotFee",!0),Ye=le?Pe.sub(Ke):Pe.add(Ke);
      v.document.getElementById("lotPreview").textContent=Ye.cmp(0)>=0&&Q.dataset.rulesRateDate===v.document.getElementById("lotDate").value?x(b.default.pair(Ye,Be,Q.dataset.rulesRate)):"—"
    }
    if(ne==="tradeForm"){
      const le=ie("nativeCurrency").value,Be=v.document.getElementById("tradeSide").value==="sell",Pe=ae("tradePrice",Be).mul(ae("tradeQuantity")),Ke=ae("tradeFee",!0),Ye=Be?Pe.sub(Ke):Pe.add(Ke);
      for(const Lt of["tradePrice","tradeFee"]){
        const Xt=v.document.getElementById(Lt).closest("label");
        Xt.firstChild.nodeType===3&&(Xt.firstChild.nodeValue=(Lt==="tradePrice"?"Birim Fiyat":"Komisyon")+" · "+(le==="TRY"?"TL":"USD"))
      }
      v.document.getElementById("tradePreview").textContent=Ye.cmp(0)>=0&&Q.dataset.rulesRate?x(b.default.pair(Ye,le,Q.dataset.rulesRate)):"—"
    }
    if(ne==="assetForm"){
      const le=v.document.getElementById("assetSide").value==="sell";
      if(ie("acquisitionFees").closest("label").hidden=le,ie("assetSaleFee").closest("label").hidden=!le,le){
        const Be=ae("assetSaleAmount",!0).sub(b.default.rat(d.decimal(ie("assetSaleFee").value||"0",!0)));
        v.document.getElementById("assetSalePreview").textContent=Be.cmp(0)>=0?x(b.default.pair(Be,"TRY",ae("assetSaleRate"))):"—"
      }else v.document.getElementById("assetPreview").textContent=x(b.default.pair(ae("assetValue",!0),"TRY",ae("assetRate")))
    }
    if(ne==="debtForm"&&(v.document.getElementById("debtPreview").textContent=x(b.default.pair(ae("debtRemaining",!0),ie("debtCurrency").value,ae("debtRate")))),ne==="paymentForm"){
      const le=ae("paymentRate"),Be=ae("paymentTotal"),Pe=ae("paymentPrincipal",!0),Ke=ae("paymentInterest",!0).add(ae("paymentFees",!0));
      v.document.getElementById("paymentPreview").textContent=x(b.default.pair(Be,ie("paymentCurrency").value,le)),v.document.getElementById("paymentEffects").textContent="Toplam Ödeme: "+x(b.default.pair(Be,"TRY",le))+" · Borç Azalması: "+x(b.default.pair(Pe,d.debtCurrency(v.document.getElementById("paymentDebt").value),le))+" · Gider: "+x(b.default.pair(Ke,ie("paymentCurrency").value,le))
    }
  }catch{}
}