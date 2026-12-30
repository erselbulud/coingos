var vn=ba(Ua(),1),ha=d=>vn.default.rat(String(d)).div("100").text(),ka=(d,g)=>d.legacy.balance.payments?.filter(k=>!k.voided&&k.debtId===g)||[];
function Wr(d,g,k,I){
  const y=ka(d,g.id).find(P=>P.id===I),h=y?.stableOrder??Number.MAX_SAFE_INTEGER;
  let m=vn.default.rat(g.nativeInitial||ha(g.initial));
  const D=[...ka(d,g.id).filter(P=>P.id!==I).map(P=>({
    date:P.date,order:P.stableOrder||0,p:P
  })),...(g.balanceUpdates||[]).map(P=>({
    date:P.date,order:P.order||0,u:P
  }))].filter(P=>P.date<k||P.date===k&&P.order<h).sort((P,B)=>P.date.localeCompare(B.date)||P.order-B.order);
  for(const P of D)m=P.u?vn.default.rat(P.u.amount):m.sub(P.p.nativePrincipal||ha(P.p.principal));
  return m
}
function Qr(d){
  const g=d.finance,k=g.opening;
  if(!k)return!1;
  const I=JSON.stringify([k.debts,d.legacy.balance.payments,g.events,g.archive]);
  for(const y of d.legacy.balance.debts){
    if(y.cardId||y.type==="card")continue;
    const h=y.loan?.plan.rows||[],m=new Set(ka(d,y.id).filter(E=>E.installmentId).map(E=>E.installmentId));
    for(const E of ka(d,y.id).filter(S=>!S.installmentId&&!S.early)){
      if((E.principalCurrency||y.nativeCurrency||"TRY")!==(y.nativeCurrency||"TRY")||(E.allocationCurrency||E.nativeCurrency||"TRY")!==(y.nativeCurrency||"TRY"))continue;
      const S=h.filter(w=>!m.has(w.id)&&w.date===E.date&&vn.default.rat(w.principal).cmp(E.nativePrincipal||ha(E.principal))===0&&vn.default.rat(w.interest||"0").cmp(ha(E.interest))===0&&vn.default.rat(w.fee||"0").cmp(ha(E.fees))===0);
      if(S.length!==1)continue;
      const O=S[0];
      E.installmentId=O.id,m.add(O.id);
      for(const w of[...g.events,...g.archive])w.id==="payment:"+E.id&&!w.voided&&(w.installmentId=O.id,w.type="loan-pay")
    }
    const D=y.date||y.valued,P=k.debts.find(E=>E.id===y.id);
    if(P?.paymentBasis||!D||D>=k.date||P&&!P.derivedFromDebtHistory||y.legacyOpeningOnly&&!(y.loan?.planBasis==="full"&&y.nativeInitial)||(y.loan?.openingPaidThrough||0)>0&&!P)continue;
    const B=[...g.events,...g.archive].find(E=>!E.voided&&E.id==="debt-open:"+y.id);
    if(B&&((B.currency||"TRY")!==(y.nativeCurrency||"TRY")||vn.default.rat(B.amount).cmp(y.nativeInitial||ha(y.initial))!==0))continue;
    const C=Wr(d,y,k.date);
    if(C.cmp(0)<0)continue;
    const x={
      id:y.id,name:y.name,amount:C.text(),currency:y.nativeCurrency||"TRY",derivedFromDebtHistory:!0
    };
    P?Object.assign(P,x):k.debts.push(x)
  }
  return JSON.stringify([k.debts,d.legacy.balance.payments,g.events,g.archive])!==I
}