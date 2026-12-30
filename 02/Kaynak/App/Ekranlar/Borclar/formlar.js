function oe(v){
  const Q=v.document.getElementById("debtForm");
  if(!Q)return;
  q(Q,mr("debtCurrency","Borç Para Birimi",[["TRY","TL"],["USD","USD"]])),q(Q,Ur("bankLoan","Banka Kredisi / Ödeme Planı")+Ur("openingDebt","Başlangıçta Mevcut Borç Olarak Dahil Et")+'<div class="tx-field-wide" data-rules-loan-fields hidden><div class="tx-fields">'+Ca("loanNet","Hesaba Geçen Net Tutar · TL")+Ca("loanDeductions","Kesintiler · TL","text","0")+Ca("loanInsurance","Sigorta · TL","text","0")+Ca("loanMonths","Vade · Ay")+Ca("loanFirstDate","İlk Taksit Tarihi","date","")+mr("loanPlanBasis","Planın Kapsamı",[["full","Başlangıçtaki Tam Plan"],["remaining","Kalan Anaparaya Ait Plan"]])+Ca("loanCovered","Bu Planda Önceden Ödenmiş Taksit Sayısı","number","0")+Ca("loanRate","Aylık Faiz Oranı · %")+mr("loanModel","Plan Kaynağı",[["equal","Eşit Taksit · Hesaplanan Plan"],["bank","Bankanın Gerçek Ödeme Planı"]])+'<label class="tx-field tx-field-wide">Banka Planı · Tarih / Anapara / Faiz / Masraf (JSON)<textarea class="tx-input" data-rules-field="loanBankPlan" rows="3" placeholder="[{&quot;date&quot;:&quot;2026-12-20&quot;,&quot;principal&quot;:&quot;1000&quot;,&quot;interest&quot;:&quot;200&quot;,&quot;fee&quot;:&quot;0&quot;}]"></textarea></label></div></div>');
  const ne=Q.querySelector("[data-rules-field=bankLoan]");
  ne.onchange=()=>Q.querySelector("[data-rules-loan-fields]").hidden=!ne.checked,v.document.getElementById("debtType").addEventListener("change",()=>{
    ["mortgage","vehicle","consumer"].includes(v.document.getElementById("debtType").value)&&(ne.checked=!0,ne.onchange())
  });
  const ie=Q.querySelector("[data-rules-field=loanModel]"),ae=Q.querySelector("[data-rules-field=loanBankPlan]").closest("label");
  ie.onchange=()=>ae.hidden=ie.value!=="bank",ie.onchange(),v.debtFormUI=wh(v,d),v.debtSchedule=Eh(v,d);
  const le=v.document.getElementById("paymentForm");
  q(le,mr("paymentCurrency","Ödeme Para Birimi",[["TRY","TL"],["USD","USD"]])+mr("installmentId","Planlanan Taksit",[["","Manuel Ödeme"]])+mr("paymentMode","Ödeme Türü",[["normal","Taksit / Normal Ödeme"],["early","Erken Ödeme / Kapama"]])+'<label class="tx-field tx-field-wide">Kısmi Erken Ödeme Sonrası Bankanın Kalan Planı · JSON<textarea class="tx-input" data-rules-field="replacementPlan" rows="3"></textarea></label>');
  for(const Xt of["debtRate","paymentRate","assetPurchaseRate","assetRate","assetSaleRate"])v.document.getElementById(Xt).readOnly=!0;
  const Be=le.querySelector("[data-rules-field=paymentMode]"),Pe=le.querySelector("[data-rules-field=replacementPlan]").closest("label");
  Be.onchange=()=>Pe.hidden=Be.value!=="early",Be.onchange();
  const Ke=le.querySelector("[data-rules-field=installmentId]");
  Ke.onchange=()=>G(v),v.document.getElementById("paymentDebt").addEventListener("change",()=>setTimeout(()=>J(v),0));
  const Ye=v.document.getElementById("paymentPrincipal");
  le.querySelector("[data-rules-field=paymentCurrency]").addEventListener("change",()=>{
    Ye.dataset.rulesAutomatic&&(Ye.value="",delete Ye.dataset.rulesAutomatic),Fe(v),et(v,le)
  }),le.addEventListener("input",Xt=>{
    if(Xt.target===Ye){
      delete Ye.dataset.rulesAutomatic;
      return
    }
    ["paymentTotal","paymentInterest","paymentFees"].some(Yt=>Xt.target===v.document.getElementById(Yt))&&Fe(v)
  },!0),v.document.getElementById("paymentDebt").addEventListener("change",()=>delete Ye.dataset.rulesAutomatic),v.paymentFormUI=kh(v,d);
  const Lt=v.document.getElementById("assetForm");
  q(Lt,Ca("acquisitionFees","Doğrudan Edinim Masrafları · TL","text","0")+Ca("assetSaleFee","Satış Masrafları · TL","text","0")+Ur("estimatedAsset","Alış / Değerleme Bilgisi Tahmini")+Ur("openingAsset","Başlangıçta Mevcut Varlık Olarak Dahil Et")),v.assetFormUI=Ch(v,{
    api:d,pair:x
  })
}
function Fe(v){
  const Q=v.document.getElementById("paymentForm"),ne=v.document.getElementById("paymentPrincipal");
  if(!(Q.querySelector("[data-rules-field=paymentCurrency]").value!==d.debtCurrency(v.document.getElementById("paymentDebt").value)||Q.querySelector("[data-rules-field=installmentId]").value||ne.value.trim()&&!ne.dataset.rulesAutomatic))try{
    const ie=le=>b.default.rat(d.decimal(v.document.getElementById(le).value||"0",!0)),ae=ie("paymentTotal").sub(ie("paymentInterest")).sub(ie("paymentFees"));
    if(ae.cmp(0)<0)return;
    ne.value=rr(ae.text()),ne.dataset.rulesAutomatic="true"
  }catch{}
}
function J(v){
  const Q=v.document.getElementById("paymentForm"),ne=v.document.getElementById("paymentDebt").value,ie=d.stateAt(),ae=ie.available?ie.loanPlans[ne]:null,le=Q.querySelector("[data-rules-field=installmentId]");
  le.innerHTML='<option value="">Manuel Ödeme</option>'+(ae?.rows||[]).filter(Be=>!ae.paid.includes(Be.id)).map(Be=>'<option value="'+da(Be.id)+'">'+da(Be.date.split("-").reverse().join("."))+" · "+da(C(Be.total,"TRY"))+"</option>").join(""),le.value=ae?.rows.find(Be=>!ae.paid.includes(Be.id))?.id||"",Q.querySelector("[data-rules-field=paymentCurrency]").value=d.debtCurrency(ne),G(v),et(v,Q)
}
function G(v){
  const Q=v.document.getElementById("paymentForm"),ne=v.document.getElementById("paymentDebt").value,ie=b.default.state(d.get().finance),ae=ie.available?ie.loanPlans[ne]?.rows.find(le=>le.id===Q.querySelector("[data-rules-field=installmentId]").value):null;
  if(ae){
    for(const[le,Be]of Object.entries({
      paymentPrincipal:ae.principal,paymentInterest:ae.interest,paymentFees:ae.fee||"0",paymentTotal:ae.total
    }))v.document.getElementById(le).value=rr(Be);
    v.document.getElementById("paymentTotal").dispatchEvent(new Event("input",{
      bubbles:!0
    }))
  }
}