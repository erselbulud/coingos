function ke(v,Q){
  const ne=Ae=>Q.querySelector('[data-rules-field="'+Ae+'"]'),ie=d.peek().legacy.balance.debts.find(Ae=>Ae.id===v.editingDebt),ae=ie?.loan,le=Br(v.document.getElementById("debtInitial").value),Be=Br(ne("loanDeductions").value||"0",{
    zero:!0
  }),Pe=Br(ne("loanInsurance").value||"0",{
    zero:!0
  }),Ke=b.default.rat(le).sub(Be).sub(Pe);
  if(Ke.cmp(0)<0)throw Error("Kesintiler ve sigorta kredi tutarını aşamaz.");
  const Ye=Ke.text(),Lt=ne("loanRate").value.trim()?Br(ne("loanRate").value,{
    zero:!0
  }):void 0,Xt=ne("loanModel").value==="bank",Yt=ne("loanFirstDate").value,be=Number(ne("loanMonths").value)||0,X=void 0;
  if(ae&&b.default.rat(le).cmp(ie.nativeInitial||Dt(ie.initial))===0&&b.default.rat(Be).cmp(ae.deductions||"0")===0&&b.default.rat(Pe).cmp(ae.insurance||"0")===0&&be===ae.months&&Yt===ae.firstDate&&(Lt||"")===(ae.monthlyRate||"")&&v.debtSchedule?.unchanged())return ae;
  if(!b.default.date(Yt)||Yt<v.document.getElementById("debtValued").value)throw Error("İlk ödeme tarihi borç tarihinden önce olamaz.");
  if(X&&X[0]?.date!==Yt)throw Error("İlk ödeme tarihi banka planının ilk tarihiyle eşleşmeli.");
  const ue=v.debtSchedule.plan(),Ge=v.debtSchedule.settings().monthly;
  return{
    net:Ye,deductions:Be,insurance:Pe,months:ue.rows.length,monthlyRate:Lt,monthlyPayment:Ge,firstDate:Yt,planBasis:"full",basisAmount:le,openingPaidThrough:0,effectiveDate:v.document.getElementById("debtValued").value,plan:ue
  }
}
function Ne(v){
  if(I.has(v.file))return;
  I.set(v.file,v);
  for(const ae of["transactionForm","lotForm","tradeForm","assetForm","debtForm","paymentForm"]){
    const le=v.document.getElementById(ae);
    le&&(le.noValidate=!0)
  }
  const Q=v.document.getElementById("transactionForm");
  if(Q){
    q(Q,mr("nativeCurrency","İşlem Para Birimi",[["TRY","TL"],["USD","USD"]])+Ur("estimated","Tahmini Bilgi"));
    const ae=v.document.getElementById("inputRate");
    ae.readOnly=!0,ae.setAttribute("aria-label","İşlem tarihinin otomatik USD/TL kuru"),v.file==="Finance-Income.html"?(v.document.getElementById("inputDescription").required=!1,v.document.getElementById("inputDate").max=b.default.today()):q(Q,mr("statementId","Ödeme Türü / Kart",[["","Nakit"],...d.get().finance.cards.map(le=>["card:"+le.id,le.name])]))
  }
  const ne=v.document.getElementById("lotForm");
  if(ne&&(q(ne,mr("cryptoBuyCurrency","Alım Para Birimi",[["USD","USD"],["TRY","TL"]])+Ca("cryptoBuyRate","Alım Tarihindeki Dolar Kuru")+Ur("estimatedCrypto","Alış Tarihi / Maliyet Tahmini")+Ur("openingCrypto","Başlangıçta Mevcut Pozisyon Olarak Ekle")),v.cryptoFormUI=zu(v,d)),se(v),ye(v),oe(v),j(v),S.attach(v),Kl(d,v,k),v.file==="Finance-Dashboard.html"&&Xu(v),v.file==="Finance-Transactions.html"){
    Hu(v,d.owner);
    const ae=v.document.getElementById("bulkExpenseDialog");
    ae.querySelector(".expense-import-tools").insertAdjacentHTML("beforeend",mr("bulkStatement","Dosyanın Tamamı İçin Ödeme Türü / Kart",[["","Nakit"]]));
    const le=ae.querySelector("[data-rules-field=bulkStatement]"),Be=v.window.ExpenseImport.prepare;
    v.window.ExpenseImport.prepare=(...Pe)=>{
      const Ke=Be(...Pe);
      for(const Ye of Ke.records)Yu(Ye,le.value,d.peek().finance);
      return Ke
    },le.onchange=()=>v.document.getElementById("bulkExpenseDuplicates").dispatchEvent(new Event("change",{
      bubbles:!0
    })),v.document.getElementById("bulkExpenseAdd").addEventListener("click",()=>{
      le.replaceChildren(...Ku(d.peek().finance))
    }),ae.querySelector(".expense-import-format p").textContent="Her satır için date, category, description ve amountTL (veya amount_tl) alanlarını kullanın."
  }
  v.stage.addEventListener("click",ae=>{
    const le=ae.target.closest("[data-edit]");
    le&&(v.editingTransaction=le.dataset.edit);
    const Be=ae.target.closest("[data-edit-debt]"),Pe=ae.target.closest("[data-edit-asset]"),Ke=ae.target.closest("[data-lot]");
    if(Be){
      const Ye=d.peek().legacy.balance.debts.find(Lt=>Lt.id===Be.dataset.editDebt);
      if(Ye?.cardId){
        ae.preventDefault(),ae.stopImmediatePropagation(),ve(Ye.cardId);
        return
      }
      v.editingDebt=Be.dataset.editDebt
    }
    Pe&&(v.editingAsset=Pe.dataset.editAsset),Ke&&(v.editingLot=Ke.dataset.lot),ae.target.closest('[id$="--addTransaction"]')&&(v.editingTransaction=null),ae.target.closest('[id$="--balanceAdd"]')&&(v.editingDebt=null,v.editingAsset=null),ae.target.closest('[id$="--addCryptoLot"]')&&(v.editingLot=null),setTimeout(()=>_e(v),0)
  },!0),dn(v),Bh(v),new MutationObserver(ae=>{
    ae.some(le=>le.attributeName==="open")&&_e(v)
  }).observe(v.stage,{
    subtree:!0,attributes:!0,attributeFilter:["open"]
  }),v.stage.addEventListener("close",()=>setTimeout(()=>{
    d.reconnect()
  },0),!0),v.events.addEventListener("finance:store-update",ct),v.events.addEventListener("finance:view-active",ct);
  for(const ae of["change","input","click"])v.stage.addEventListener(ae,le=>{
    le.target.closest("form")||ct()
  });
  ct(),setTimeout(()=>{
    d.reconnect()
  },0)
}
function _e(v){
  const Q=v.stage.querySelector("dialog[open]");
  if(!Q)return;
  const ne=Q.querySelector("form");
  if(!ne||ne.dataset.rulesOpened==="true")return;
  ne.dataset.rulesOpened="true",Q.addEventListener("close",()=>{
    delete ne.dataset.rulesOpened,ne===v.document.getElementById("paymentForm")&&(v.editingPayment=null),ne===v.document.getElementById("lotForm")&&(v.editingCryptoSale=null)
  },{
    once:!0
  });
  const ie=ae=>ne.querySelector('[data-rules-field="'+ae+'"]');
  if(ne===v.document.getElementById("transactionForm")){
    const ae=v.file==="Finance-Income.html"?"income":"expenses",le=d.peek().legacy[ae].records.find(Pe=>Pe.id===v.editingTransaction);
    ie("nativeCurrency").value=le?.nativeCurrency||"TRY",le?.nativeAmount&&(v.document.getElementById("inputAmount").value=rr(le.nativeAmount)),ie("estimated").checked=!!le?.estimated;
    const Be=ie("statementId");
    Be&&(Be.replaceChildren(...Ku(d.peek().finance,le?.statementId)),Be.value=le?.cardId?"card:"+le.cardId:le?.statementId||"",ie("capitalized").checked=!!le?.capitalized,ie("capitalAsset").value=le?.assetId||"",ne.querySelector("[data-rules-refund]").hidden=!le||!!le.capitalized)
  }
  if(ne===v.document.getElementById("debtForm")){
    const ae=d.peek().legacy.balance.debts.find(Be=>Be.id===v.editingDebt),le=ae?.loan;
    ie("bankLoan").checked=!!le||!ae&&["mortgage","vehicle","consumer"].includes(v.document.getElementById("debtType").value),ne.querySelector("[data-rules-loan-fields]").hidden=!ie("bankLoan").checked,ie("loanNet").value=le?.net!==null&&le?.net!==void 0?rr(le.net):"",ie("loanDeductions").value=le?rr(le.deductions||"0"):"0",ie("loanInsurance").value=le?rr(le.insurance||"0"):"0",ie("loanMonths").value=le?.months||"",ie("loanFirstDate").value=le?.firstDate||le?.plan.rows[0]?.date||"",ie("loanPlanBasis").value=le?.planBasis||(ae?.legacyOpeningOnly?"remaining":"full"),ie("loanCovered").value=le?.openingPaidThrough||"0",ie("debtCurrency").value=ae?.nativeCurrency||"TRY",ie("debtCurrency").disabled=!!ae,ae&&(v.document.getElementById("debtValued").value=ae.date||ae.valued),ie("loanRate").value=le?.monthlyRate?rr(le.monthlyRate):"",ie("loanModel").value=le?.plan.model==="bank"?"bank":"equal",ie("loanBankPlan").value=le?.plan.model==="bank"?JSON.stringify(le.plan.rows):"",ie("loanModel").onchange(),ie("loanBankPlan").closest("label").hidden=!0,v.debtFormUI?.sync(),v.debtSchedule?.reset(ae)
  }
  if(ne===v.document.getElementById("assetForm")){
    const ae=d.peek().legacy.balance.assets.find(le=>le.id===v.editingAsset);
    ie("acquisitionFees").value=rr(Dt(ae?.acquisitionFees||0)),ie("estimatedAsset").checked=!!ae?.estimated,ie("assetSaleFee").value="0",v.assetFormUI?.sync()
  }
  if(ne===v.document.getElementById("paymentForm")&&!v.editingPayment&&(ie("paymentCurrency").value="TRY",J(v),v.paymentFormUI?.reset()),ne===v.document.getElementById("lotForm")){
    v.cryptoFormUI?.sync();
    const ae=d.peek().legacy.cryptoBook.lots.find(Ke=>Ke.id===v.editingLot),le=d.peek().finance.opening,Be=ie("openingCrypto"),Pe=!!ae&&!!le?.positions.some(Ke=>Ke.lotId===ae.id);
    ie("estimatedCrypto").checked=!!ae?.estimated,Be.checked=Pe,Be.disabled=Pe,Be.closest("label").hidden=v.document.getElementById("lotSide").value==="sell"||!!ae&&!!le&&ae.date>=le.date,ie("cryptoBuyCurrency").value=ae?.nativeCurrency||"USD",ae?.nativeCurrency==="TRY"&&(v.document.getElementById("lotPrice").value=rr(ae.nativePrice||ae.price),v.document.getElementById("lotFee").value=rr(ae.nativeFee||ae.fee)),v.pendingCryptoInput=null
  }
  ne===v.document.getElementById("tradeForm")&&(v.preparedInvestment=null,delete ne.dataset.rulesRate,delete ne.dataset.rulesRateDate),we(v,ne).then(()=>et(v,ne)).catch(()=>{})
}