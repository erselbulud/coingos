function zu(d,g){
  const k=w=>d.document.getElementById(w),I=k("lotForm");
  if(!I)return;
  const y=k("lotDialog"),h=I.querySelector(".tx-fields"),m=k("lotSource");
  y.classList.add("rules-crypto-dialog"),h.classList.add("rules-crypto-grid"),m.dataset.rulesSearch="true",m.dataset.rulesSearchPlaceholder="Varlık adı veya sembol ara…";
  const D=k("lotSourceField");
  for(const w of D.childNodes)w.nodeType===3&&w.nodeValue.trim()&&(w.nodeValue="Satılacak Varlık");
  D.classList.add("rules-crypto-source");
  for(const w of["lotSide","lotSource","lotCode","lotTicker","lotBasket","lotDate","lotPrice","lotQuantity","lotFee"])h.append(k(w).closest("label"));
  const P=k("lotPreview").closest(".tx-conversion");
  P.classList.add("rules-crypto-total"),k("lotPreview").classList.add("tx-input"),h.append(P);
  const B=I.querySelector("[data-rules-field=cryptoBuyCurrency]"),C=I.querySelector("[data-rules-field=cryptoBuyRate]");
  C.readOnly=!0,C.inputMode="",C.setAttribute("aria-label","Alım tarihindeki otomatik USD/TL kuru"),h.append(B.closest("label"),C.closest("label")),h.append(k("manualPriceField"));
  const x=document.createElement("div");
  x.className="rules-crypto-options",h.after(x);
  for(const w of["estimatedCrypto","openingCrypto"])x.append(I.querySelector("[data-rules-field="+w+"]").closest("label"));
  function E(){
    const w=k("lotSide").value==="sell";
    x.hidden=w,B.closest("label").hidden=w,C.closest("label").hidden=w,k("lotStatus").closest("label").hidden=!0,k("closedDateField").hidden=!0,k("lotClosedDate").required=!1,k("manualPriceField").hidden=w||!k("lotSide").disabled
  }
  function S(){
    if(k("lotSide").value==="sell")return null;
    const w=k("lotDate").value,V=I.dataset.rulesRateDate===w?I.dataset.rulesRate:null;
    if(!V)throw Error("Alım tarihinin dolar kuru henüz hazır değil.");
    const U=B.value,se=g.decimal(k("lotPrice").value),ve=g.decimal(k("lotFee").value||"0",!0),$={
      price:k("lotPrice").value,fee:k("lotFee").value
    };
    if(U==="TRY"){
      const re=b.default.rat(V),Ee=b.default.rat(se).div(re).text(18),Se=b.default.rat(ve).div(re).text(18);
      if(b.default.rat(Ee).cmp(0)<=0)throw Error("Dolar karşılığı sıfırdan büyük olmalı.");
      k("lotPrice").value=Ee.replace(".",","),k("lotFee").value=Se.replace(".",",")
    }
    return{
      nativeCurrency:U,nativePrice:se,nativeFee:ve,historicalRate:V,original:$
    }
  }
  function O(w){
    w&&(k("lotPrice").value=w.original.price,k("lotFee").value=w.original.fee)
  }
  return k("lotSide").addEventListener("change",E),E(),{
    sync:E,prepare:S,restore:O
  }
}