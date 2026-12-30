function ht(v,Q){
  const ne=Q.id.split("--").at(-1),ie=(le,Be=!1)=>d.decimal(v.document.getElementById(le).value,Be),ae=le=>{
    const Be=v.document.getElementById(le).value;
    if(!b.default.date(Be)||Be>b.default.today())throw Error("Geçerli işlem tarihi seçin.");
    return Be
  };
  if(ne==="transactionForm"&&(ae("inputDate"),ie("inputAmount"),v.file==="Finance-Transactions.html"&&!v.document.getElementById("inputDescription").value.trim()))throw Error("İşlem açıklaması girin.");
  if(ne==="lotForm"){
    ae("lotDate");
    const le=v.document.getElementById("lotSide").value==="sell";
    ie("lotQuantity");
    const Be=b.default.rat(ie("lotPrice",le)),Pe=b.default.rat(ie("lotFee",!0)),Ke=b.default.rat(ie("lotQuantity"));
    if(le&&Be.mul(Ke).sub(Pe).cmp(0)<0)throw Error("Komisyon satış tutarından büyük olamaz.");
    if(!le&&(!v.document.getElementById("lotCode").value.trim()||!v.document.getElementById("lotTicker").value.trim()||!v.document.getElementById("lotBasket").value))throw Error("Kod, varlık ve basket seçimini tamamlayın.");
    if(le&&!v.document.getElementById("lotSource").value)throw Error("Satış için alım kaydı seçin.")
  }
  if(ne==="tradeForm"&&(ae("tradeDate"),ie("tradeQuantity"),ie("tradePrice",v.document.getElementById("tradeSide").value==="sell"),ie("tradeFee",!0)),ne==="assetForm"){
    const le=v.document.getElementById("assetSide").value==="sell";
    if(ae(le?"assetSaleDate":"assetDate"),ie(le?"assetSaleAmount":"assetPurchase",le),!le&&(ae("assetValued"),ie("assetValue",!0),!v.document.getElementById("assetName").value.trim()))throw Error("Varlık adı girin.")
  }
  if(ne==="debtForm"&&(ae("debtValued"),ie("debtInitial"),ie("debtRemaining",!0),!v.document.getElementById("debtName").value.trim()))throw Error("Borç adı girin.");
  if(ne==="paymentForm"){
    v.paymentFormUI?.prepare(),ae("paymentDate");
    const le=b.default.rat(ie("paymentTotal")),Be=b.default.rat(ie("paymentPrincipal",!0)),Pe=b.default.rat(ie("paymentInterest",!0)),Ke=b.default.rat(ie("paymentFees",!0)),Ye=v.paymentFormUI.meta(),Lt=Be.add(Pe).add(Ke).add(Ye.lateInterest||"0");
    if(le.cmp(0)<=0||Be.cmp(0)<0||Be.cmp(0)===0&&!Q.querySelector("[data-rules-field=installmentId]").value)throw Error("Pozitif ödeme ve anapara tutarı girin.");
    if(Ye.nativeCurrency===Ye.allocationCurrency&&!Ye.manualSettlement&&le.cmp(Lt)!==0)throw Error("Toplam ödeme = anapara + faiz + masraf olmalı.");
    if(!v.document.getElementById("paymentDebt").value)throw Error("Borç seçin.")
  }
}
function Re(v,Q){
  ht(v,Q);
  const ne=Q.id.split("--").at(-1),ie=M(v,ne),ae={};
  for(const Ye of["editingTransaction","editingLot","editingDebt","editingAsset","editingAssetSale","editingPayment","editingTrade","editingCryptoSale"])ae[Ye]=v[Ye]||null;
  const le=[...Q.querySelectorAll("input,select,textarea")].filter(Ye=>Ye.type!=="file"&&Ye.dataset.rulesMoneyDisplay===void 0&&(Ye.id||Ye.dataset.rulesField)).map(Ye=>({
    id:Ye.id?Ye.id.split("--").at(-1):null,field:Ye.dataset.rulesField||null,value:Ye.value,checked:!!Ye.checked
  })),Be=ne==="transactionForm"?"records":ne==="lotForm"?v.document.getElementById("lotSide").value==="sell"?"sales":"lots":ne==="tradeForm"?"trades":ne==="debtForm"?"debts":ne==="paymentForm"?"payments":v.document.getElementById("assetSide").value==="sell"?"assetSales":"assets",Pe=ne==="transactionForm"?ae.editingTransaction:ne==="lotForm"?Be==="lots"?ae.editingLot:ae.editingCryptoSale:ne==="tradeForm"?ae.editingTrade:ne==="debtForm"?ae.editingDebt:ne==="paymentForm"?ae.editingPayment:Be==="assetSales"?ae.editingAssetSale:ae.editingAsset,Ke=Pe&&d.peek().legacy[ie][Be]?.find(Ye=>Ye.id===Pe)||null;
  return{
    page:v.file,formId:ne,section:ie,collection:Be,editing:ae,entityId:Pe||crypto.randomUUID(),expected:b.default.clone(Ke),values:le
  }
}
function He(v,Q,ne){
  const ie=ae=>ae.field?[...Q.querySelectorAll("[data-rules-field]")].find(le=>le.dataset.rulesField===ae.field):v.document.getElementById(ae.id);
  for(const ae of ne){
    const le=ie(ae);
    le&&(le.tagName==="SELECT"&&![...le.options].some(Be=>Be.value===ae.value)&&le.add(new Option(ae.value,ae.value)),le.value=ae.value,le.type==="checkbox"&&(le.checked=ae.checked))
  }
}
async function ot(v){
  const Q=ae=>v.values.find(le=>le.id===ae)?.value,ne=ae=>v.values.find(le=>le.field===ae)?.value,ie=v.formId==="transactionForm"?[Q("inputDate")]:v.formId==="lotForm"?[Q("lotDate")]:v.formId==="tradeForm"?[Q("tradeDate")]:v.formId==="paymentForm"?[Q("paymentDate")]:v.formId==="debtForm"?[Q("debtValued")]:Q("assetSide")==="sell"?[Q("assetSaleDate")]:[Q("assetDate"),Q("assetValued")];
  for(const ae of[...new Set(ie)])await d.history.fx(ae);
  if(v.formId==="tradeForm"){
    const ae=Q("tradeAsset"),le=ne("providerKind"),Be=ne("providerCode")||{
      THYAO:"THYAO.IS",SPY:"SPY"
    }
    [ae]||ae,Pe=le==="auto"?["THYAO","SPY"].includes(ae)?"yahoo":ae==="FON"?"tefas":null:le;
    ["yahoo","tefas"].includes(Pe)&&await d.history.validateSecurity(Pe,Be)
  }
}