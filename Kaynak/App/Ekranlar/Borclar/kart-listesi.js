function ye(v){
  if(v.file!=="Finance-Assets.html")return;
  const Q=v.document.getElementById("debtsView"),ne=document.createElement("section"),ie=Q.querySelector(".tx-summary"),ae=document.createElement("div");
  ie.insertAdjacentHTML("beforeend",'<article class="stat"><div class="stat-label">Kredi Kartı Borcu</div><div class="stat-value" id="debtCardTotal">—</div><div class="stat-note">Kartların kalan borcu</div></article><article class="stat"><div class="stat-label">Diğer Borçlar</div><div class="stat-value" id="debtOtherTotal">—</div><div class="stat-note">Kredi kartları dışındaki borçlar</div></article>'),ae.className="rules-debt-overview",ie.before(ae),ae.append(ie,ne),ne.className="rules-credit-cards",ne.dataset.rulesCards="",ne.innerHTML='<div class="rules-credit-grid" data-rules-card-rows></div><div class="rules-card-navigation"><button type="button" data-rules-card-step="-1" aria-label="Önceki kart">‹</button><button type="button" data-rules-card-step="1" aria-label="Sonraki kart">›</button><select class="dropdown-control" data-rules-card-select aria-label="Kart seçimi"></select></div>';
  const le=document.createElement("button");
  le.type="button",le.className="tx-button tx-secondary",le.dataset.addCard="",le.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>Kart Ekle</span>',v.document.getElementById("makeDebtPayment").after(le),le.onclick=()=>ve();
  const Be=()=>{
    le.hidden=v.hash!=="#debts"
  };
  v.events.addEventListener("hashchange",Be),v.events.addEventListener("finance:view-active",Be),Be(),document.addEventListener("pointerdown",Pe=>{
    for(const Ke of ne.querySelectorAll(".rules-card-menu[open]"))Ke.contains(Pe.target)||(Ke.open=!1)
  }),ne.addEventListener("keydown",Pe=>{
    if(Pe.key==="Escape"){
      const Ke=Pe.target.closest(".rules-card-menu");
      Ke&&(Ke.open=!1,Ke.querySelector("summary").focus())
    }
  }),ne.addEventListener("click",Pe=>{
    const Ke=Pe.target.closest("button");
    Ke&&Ke.closest(".rules-card-menu")?.removeAttribute("open"),Ke?.dataset.cardEdit&&ve(Ke.dataset.cardEdit),Ke?.dataset.statementAdd&&$(Ke.dataset.statementAdd),Ke?.dataset.statementEdit&&$(null,Ke.dataset.statementEdit),Ke?.dataset.statementPay&&re(Ke.dataset.statementPay),Ke?.dataset.cardDetails&&Se(Ke.dataset.cardDetails)
  }),ne.addEventListener("click",Pe=>{
    const Ke=Pe.target.closest("[data-rules-card-step]");
    if(!Ke)return;
    const Ye=ne.querySelector("[data-rules-card-select]"),Lt=[...Ye.options];
    Lt.length&&(Ye.selectedIndex=(Ye.selectedIndex+Number(Ke.dataset.rulesCardStep)+Lt.length)%Lt.length,Ye.dispatchEvent(new Event("change",{
      bubbles:!0
    })))
  }),ne.addEventListener("change",Pe=>{
    if(Pe.target.matches("[data-rules-card-select]")){
      ne.dataset.selectedCard=Pe.target.value;
      for(const Ke of ne.querySelectorAll(".rules-credit-card"))Ke.hidden=Ke.dataset.cardId!==Pe.target.value
    }
  })
}
function Ce(v){
  const Q=v.stage.querySelector("[data-rules-card-rows]");
  if(!Q)return;
  const ne=d.peek().finance,ie=d.stateAt(),ae=b.default.fxAt(ne,b.default.today()),le=X=>B()==="TRY"?C(X,"TRY"):ae?C(b.default.rat(X).div(ae.value),"USD"):"—",Be=JSON.stringify([ne.cards,ne.statements,ne.events,ne.opening,ie.available,ae?.value,B()]);
  if(Q.__rulesSignature===Be)return;
  Q.__rulesSignature=Be,Q.replaceChildren(),Q.closest("[data-rules-cards]").hidden=ne.cards.length===0;
  const Pe=b.default.today(),Ke=X=>X.cutDay?Vu(ne,X,Pe):X.due||"",Ye=[...ne.cards].sort((X,ue)=>{
    const Ge=Ke(X),Ae=Ke(ue),fe=Ge>=Pe?0:1,Je=Ae>=Pe?0:1;
    return fe-Je||Ge.localeCompare(Ae)||X.name.localeCompare(ue.name)
  });
  for(const X of Ye){
    const ue=b.default.sorted(ne.events.filter(Zt=>Zt.type==="card-balance"&&Zt.cardId===X.id&&!Zt.voided)).at(-1),Ge=ie.available?ie.cardDebt[X.id]||b.default.rat("0"):b.default.rat(ue?.amount||"0"),Ae=ql({
      title:X.name
    });
    Ae.classList.add("rules-credit-card"),Ae.dataset.cardId=X.id;
    const fe=Ae.querySelector(".stat-label");
    fe.dataset.i18nUser="",Ae.insertAdjacentHTML("beforeend",'<svg class="rules-card-contactless" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M8 12a7 7 0 0 1 0 8m5-12a13 13 0 0 1 0 16m5-20a20 20 0 0 1 0 24m5-27a26 26 0 0 1 0 30"/></svg>'),fe.insertAdjacentHTML("afterend",'<svg class="rules-card-chip" viewBox="0 0 60 44" aria-hidden="true"><defs><linearGradient id="card-chip-'+da(X.id)+'" x2="1" y2="1"><stop stop-color="#e2c58a"/><stop offset=".48" stop-color="#c39b5b"/><stop offset="1" stop-color="#a8793e"/></linearGradient></defs><rect x="1" y="1" width="58" height="42" rx="8" fill="url(#card-chip-'+da(X.id)+')"/><path d="M22 1c-8 7-8 14-8 21s0 14 8 21M38 1c8 7 8 14 8 21s0 14-8 21M1 14h15m28 0h15M1 30h15m28 0h15M22 1l5 9h6l5-9M22 43l5-9h6l5 9M14 22h32M27 10v24m6-24v24"/></svg><span class="rules-card-debt-label" data-i18n-tr="Borç" data-i18n-en="Balance">Borç</span>'),Ae.querySelector(".stat-value").textContent=le(Ge);
    const Je=(X.cutDay?Vu(ne,X,b.default.today()):X.due)||ne.statements.filter(Zt=>Zt.cardId===X.id&&b.default.statement(ne,Zt.id).remaining.cmp(0)>0).sort((Zt,la)=>Zt.due.localeCompare(la.due))[0]?.due;
    Ae.querySelector(".stat-note").innerHTML="<span><span>Limit</span><strong>"+da(le(X.limit||"0"))+'</strong></span><span><span data-i18n-tr="Son Ödeme" data-i18n-en="Due Date">Son Ödeme</span><strong>'+da(Je?.split("-").reverse().join(".")||"—")+"</strong></span>";
    const Xe=Ae.querySelector(".stat-note"),gt=document.createElement("span");
    gt.className="rules-card-current",gt.append(Ae.querySelector(".rules-card-debt-label"),Ae.querySelector(".stat-value")),Xe.prepend(gt),Ae.insertAdjacentHTML("beforeend",'<details class="rules-card-menu"><summary>İşlemler<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg></summary><div class="rules-card-menu-panel"><button type="button" class="crypto-text-button" data-card-edit="'+da(X.id)+'">Düzenle</button><button type="button" class="crypto-text-button" data-statement-add="'+da(X.id)+'">Ekstre Ekle</button><button type="button" class="crypto-text-button" data-card-details="'+da(X.id)+'">Ödemeler</button></div></details>');
    const Tt=document.createElement("div");
    Tt.className="rules-card-header",fe.before(Tt),Tt.append(fe,Ae.querySelector(".rules-card-contactless"));
    const na=document.createElement("div");
    na.className="rules-card-middle",Xe.before(na),na.append(Ae.querySelector(".rules-card-chip"),Ae.querySelector(".rules-card-menu"));
    const ta=ne.statements.filter(Zt=>Zt.cardId===X.id);
    if(ta.length){
      const Zt=document.createElement("details");
      Zt.className="rules-credit-statements";
      const la=document.createElement("summary");
      la.textContent="Ekstreler ("+ta.length+")",Zt.append(la);
      for(const Ta of ta){
        const Ni=b.default.statement(ne,Ta.id),wn=document.createElement("div");
        wn.className="rules-credit-statement",wn.innerHTML="<strong>"+da(Ta.period.split("-").reverse().join("."))+"</strong><span>Ekstre "+da(le(Ni.total))+" · Ödenen "+da(le(Ni.paid))+"</span><span>Kalan "+da(le(Ni.remaining))+" · Son Ödeme "+da(Ta.due.split("-").reverse().join("."))+'</span><div class="rules-credit-actions"><button type="button" class="crypto-text-button" data-statement-edit="'+da(Ta.id)+'">Düzenle</button><button type="button" class="crypto-text-button" data-statement-pay="'+da(Ta.id)+'">Ekstre Ödemesi Kaydet</button></div>',Zt.append(wn)
      }
      Ae.querySelector(".rules-card-menu-panel").append(Zt)
    }
    Q.append(Ae)
  }
  if(!ne.cards.length){
    const X=document.createElement("p");
    X.className="balance-help",X.textContent="Henüz kredi kartı eklenmedi.",Q.append(X)
  }
  const Lt=Q.closest("[data-rules-cards]"),Xt=Lt.closest(".rules-debt-overview"),Yt=Lt.querySelector("[data-rules-card-select]");
  Xt.classList.toggle("has-cards",Ye.length>0),Yt.replaceChildren(...Ye.map(X=>new Option(X.name,X.id)));
  const be=Ye.some(X=>X.id===Lt.dataset.selectedCard)?Lt.dataset.selectedCard:Ye[0]?.id||"";
  Lt.dataset.selectedCard=be,Yt.value=be;
  for(const X of Q.querySelectorAll(".rules-credit-card"))X.hidden=X.dataset.cardId!==be;
  Lt.querySelector(".rules-card-navigation").hidden=Ye.length<2
}
function q(v,Q){
  (v.querySelector(".tx-fields")||v).insertAdjacentHTML("beforeend",Q)
}