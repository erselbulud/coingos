var Vl=new Set(["mortgage","vehicle","consumer"]),Dh="Takibe başladığınız tarihte zaten mevcut olan borcu başlangıç bakiyesine ekler. Geçmişte alınan kredi parası nakde yeniden eklenmez. Yeni çekilen kredi için işaretlemeyin.";
function wh(d,g){
  const k=d.document,I=k.getElementById("debtForm"),y=I.closest("dialog"),h=S=>k.getElementById(S),m=S=>I.querySelector('[data-rules-field="'+S+'"]');
  y.classList.add("rules-debt-dialog");
  const D=(S,O)=>{
    const w=[...S.closest("label").childNodes].find(V=>V.nodeType===3);
    w&&(w.nodeValue=O)
  };
  for(const S of["debtCreditor","debtRemaining","debtPayment","debtRate"])h(S).closest("label").hidden=!0;
  h("debtPreview").closest(".tx-conversion").hidden=!0;
  for(const S of["bankLoan","loanPlanBasis","loanCovered"])m(S).closest("label").hidden=!0;
  m("loanPlanBasis").value="full",m("loanCovered").value="0",m("bankLoan").disabled=!0,D(h("debtInitial"),"Borç Miktarı"),D(h("debtValued"),"Borç Tarihi"),D(h("debtDue"),"Ödeme Tarihi");
  for(const[S,O]of[["loanNet","Hesaba Geçen Tutar"],["loanDeductions","Kesintiler"],["loanInsurance","Sigorta"],["loanFirstDate","İlk Ödeme Tarihi"]])D(m(S),O);
  m("loanNet").readOnly=!0,m("loanBankPlan").dataset.i18nUser="",m("loanBankPlan").placeholder='[{"date":"2027-01-15","principal":"1000","interest":"200","fee":"0"}]';
  const P=m("openingDebt").closest("label");
  P.classList.add("rules-opening-debt-choice");
  const B=document.createElement("span");
  B.className="rules-debt-tooltip",B.innerHTML='<button type="button" class="rules-debt-info" aria-label="Başlangıç Borcu Açıklaması" aria-expanded="false">i</button><span role="tooltip"></span>',B.querySelector("[role=tooltip]").textContent=Dh,P.append(B),B.querySelector("button").onclick=S=>{
    S.preventDefault();
    const O=B.classList.toggle("is-open");
    S.currentTarget.setAttribute("aria-expanded",String(O))
  };
  const C=I.querySelector(".tx-fields"),x=document.createElement("div");
  x.className="rules-debt-body",I.insertBefore(x,C),x.append(C),h("debtName").closest("label").classList.add("rules-debt-name");
  for(const S of["debtName","debtType"])C.append(h(S).closest("label"));
  C.append(m("debtCurrency").closest("label"));
  for(const S of["debtAsset","debtInitial","debtValued","debtDue"])C.append(h(S).closest("label"));
  C.append(P),C.append(I.querySelector("[data-rules-loan-fields]"));
  const E=()=>{
    const S=Vl.has(h("debtType").value);
    if(m("bankLoan").checked=S,I.querySelector("[data-rules-loan-fields]").hidden=!S,h("debtDue").closest("label").hidden=S,D(h("debtInitial"),S?"Kredi Tutarı":"Borç Miktarı"),g.peek().legacy.balance.debts.find(w=>w.id===d.editingDebt)||(h("debtRemaining").value=h("debtInitial").value||"0"),S)try{
      const w=b.default.rat(g.decimal(h("debtInitial").value,!0)),V=b.default.rat(g.decimal(m("loanDeductions").value||"0",!0)),U=b.default.rat(g.decimal(m("loanInsurance").value||"0",!0)),se=w.sub(V).sub(U);
      m("loanNet").value=se.cmp(0)>=0?se.text().replace(".",","):""
    }catch{
      m("loanNet").value=""
    }
  };
  return I.addEventListener("input",E),h("debtType").addEventListener("change",E),m("debtCurrency").addEventListener("change",E),{
    sync:E,prepare(){
      E();
      const S=g.peek().legacy.balance.debts.find(O=>O.id===d.editingDebt);
      h("debtRemaining").value=S?Dt(S.remaining).replace(".",","):h("debtInitial").value,S||(h("debtPayment").value="0"),Vl.has(h("debtType").value)&&(h("debtDue").value=m("loanFirstDate").value)
    },isLoan:()=>Vl.has(h("debtType").value)
  }
}