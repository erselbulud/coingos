function dn(d){
  if(d.file!=="Finance-Assets.html")return;
  const g=d.document.getElementById("debtsView"),I=g.querySelector(":scope>.balance-grid")?.querySelector(":scope>.tx-ledger"),y=g.querySelector(":scope>.payment-history"),h=I?.querySelector(".tx-ledger-heading");
  if(!I||!y||!h||h.querySelector(".rules-debt-tabs"))return;
  const m=h.querySelector("h2"),D=h.querySelector(".tx-count"),P=d.document.createElement("div");
  P.className="rules-debt-tabs",P.setAttribute("role","tablist"),P.setAttribute("aria-label","Borç görünümü");
  const B=["Borç Kayıtları","Ödeme Geçmişi"].map((E,S)=>{
    const O=d.document.createElement("button");
    return O.type="button",O.className="rules-debt-tab",O.id="debtViewTab"+S,O.setAttribute("role","tab"),O.setAttribute("aria-controls",S?"paymentHistoryPanel":"debtRecordsPanel"),O.textContent=E,P.append(O),O
  });
  m.replaceWith(P);
  const C=d.document.createElement("div");
  C.id="debtRecordsPanel",C.setAttribute("role","tabpanel"),C.setAttribute("aria-labelledby",B[0].id);
  for(const E of[...I.children].filter(S=>!S.classList.contains("tx-ledger-top")))C.append(E);
  I.append(C,y),y.classList.remove("card"),y.classList.add("rules-debt-payment-panel"),y.id="paymentHistoryPanel",y.setAttribute("role","tabpanel"),y.setAttribute("aria-labelledby",B[1].id);
  const x=E=>{
    for(let S=0;
    S<B.length;
    S++)B[S].setAttribute("aria-selected",String(S===E)),B[S].tabIndex=S===E?0:-1,[C,y][S].hidden=S!==E;
    D.hidden=E!==0
  };
  B.forEach((E,S)=>{
    E.addEventListener("click",()=>x(S)),E.addEventListener("keydown",O=>{
      if(!["ArrowLeft","ArrowRight","Home","End"].includes(O.key))return;
      O.preventDefault();
      const w=O.key==="Home"?0:O.key==="End"?B.length-1:(S+(O.key==="ArrowRight"?1:-1)+B.length)%B.length;
      x(w),B[w].focus()
    })
  }),x(0)
}