async function Ft(v){
  if(d.peek().finance.appliedCommands?.includes(v.id))return!0;
  if(D||document.querySelector("dialog[open]"))return!1;
  const Q=I.get(v.page);
  if(!Q)return!1;
  const ne=d.peek().legacy[v.section][v.collection]?.find(Ye=>Ye.id===v.entityId)||null;
  if(JSON.stringify(ne)!==JSON.stringify(v.expected))throw await d.store.pauseDraft(v.id,"Kayıt cihazda beklerken değişti. Taslak korunuyor; karşılaştırılmadan üzerine yazılmayacak."),Error("Bekleyen kayıt değişen veriyle çakışıyor. Taslak korundu.");
  if(await ot(v),document.querySelector("dialog[open]"))return!1;
  const ie=Q.document.getElementById(v.formId),ae=ie.closest("dialog"),le=[...ie.querySelectorAll("input,select,textarea")].filter(Ye=>Ye.type!=="file").map(Ye=>({
    node:Ye,value:Ye.value,checked:Ye.checked
  })),Be={};
  for(const Ye of Object.keys(v.editing))Be[Ye]=Q[Ye];
  const Pe=document.activeElement;
  Q.events.dispatchEvent(new CustomEvent("finance:store-update",{
    detail:{
      ids:Object.values(d.keys)
    }
  }));
  const Ke=ae.showModal;
  ae.showModal=()=>{};
  try{
    v.formId==="transactionForm"?Q.window.RulesOpenTransaction(v.editing.editingTransaction||void 0):v.formId==="lotForm"?Q.window.RulesOpenCrypto(v.editing.editingLot||void 0):v.formId==="debtForm"?Q.window.RulesOpenDebt(v.editing.editingDebt||void 0):v.formId==="assetForm"?Q.window.RulesOpenAsset(v.editing.editingAsset||void 0):v.formId==="paymentForm"?Q.window.RulesOpenPayment():Q.document.getElementById("addTrade").click()
  }finally{
    ae.showModal=Ke
  }
  Object.assign(Q,v.editing);
  for(const Ye of["lotSide","assetSide","paymentDebt"]){
    const Lt=v.values.find(Yt=>Yt.id===Ye),Xt=Q.document.getElementById(Ye);
    Lt&&Xt&&([...Xt.options].some(Yt=>Yt.value===Lt.value)||Xt.add(new Option(Lt.value,Lt.value)),Xt.value=Lt.value,Xt.dispatchEvent(new Event("change",{
      bubbles:!0
    })))
  }
  return He(Q,ie,v.values),await we(Q,ie),v.formId==="tradeForm"&&await H(Q,ie),new Promise((Ye,Lt)=>{
    D={
      draft:v,state:Q,form:ie,started:!1,resolve:Ye,reject:Lt
    },ie.dataset.rulesReplaying="true";
    const Xt={
      transactionForm:"formError",lotForm:"lotError",tradeForm:"tradeError",assetForm:"assetError",debtForm:"debtError",paymentForm:"paymentError"
    }
    [v.formId],Yt=()=>{
      delete ie.dataset.rulesReplaying;
      for(const X of le)X.node.value=X.value,X.node.type==="checkbox"&&(X.node.checked=X.checked);
      Object.assign(Q,Be),Pe?.focus?.({
        preventScroll:!0
      }),D=null
    };
    D.finish=Yt;
    let be;
    try{
      be=v.formId==="lotForm"?Q.cryptoFormUI.prepare():null,be&&(Q.pendingCryptoInput=be),ie.__rulesPrepared=!0,ie.dispatchEvent(new Event("submit",{
        bubbles:!0,cancelable:!0
      })),be&&queueMicrotask(()=>Q.cryptoFormUI.restore(be))
    }catch(X){
      Yt(),Lt(X);
      return
    }
    if(!D?.started){
      const X=Q.document.getElementById(Xt)?.textContent||"Taslak doğrulanamadı.";
      Yt(),d.store.pauseDraft(v.id,X),Lt(Error(X))
    }
  })
}
async function De(v){
  if(d.peek().finance.appliedCommands?.includes(v.id))return!0;
  if(P||D||document.querySelector("dialog[open]"))return!1;
  if(v.expected!==void 0&&JSON.stringify(v.expected)!==JSON.stringify(O(v)))throw await d.store.pauseDraft(v.id,"Bağlı kayıt beklerken değişti. Bekleyen değerler korundu; karşılaştırmadan üzerine yazılmayacak."),Error("Bekleyen form güncel kayıtla çakışıyor.");
  P=v;
  const Q=v.context||{};
  try{
    if(v.action==="opening")V();
    else if(v.action==="correction")U();
    else if(v.action==="card")ve(Q.id);
    else if(v.action==="statement")$(Q.cardId,Q.id);
    else if(v.action==="statement-payment")re(Q.id,Q.eventId);
    else if(!S.reopen(v))throw Error("Bekleyen form türü desteklenmiyor.");
    const ne=y,ie=ae=>[...ne.querySelectorAll("[data-rules-field]")].find(le=>le.dataset.rulesField===ae);
    for(const ae of v.values){
      const le=ie(ae.field);
      if(!le)throw Error("Bekleyen formun bir alanı bulunamadı.");
      le.tagName==="SELECT"&&![...le.options].some(Be=>Be.value===ae.value)&&le.add(new Option(ae.value,ae.value)),le.value=ae.value,le.type==="checkbox"&&(le.checked=ae.checked),ae.field.startsWith("market:")&&(le.dataset.userEdited="true")
    }
    return await ne.__rulesSubmit(ie,ne),!0
  }finally{
    y?.remove(),y=null,P=null
  }
}
function rt(v){
  D&&v.includes(D.draft.section)&&(D.started=!0)
}
function Nt(v,Q){
  if(!D||!v.includes(D.draft.section))return;
  const ne=D;
  setTimeout(()=>{
    ne.finish(),Q?ne.reject(Q):ne.resolve(!0)
  },0)
}