function is(d,g,k){
  for(const I of d.debts){
    const y=g.debts.find(D=>D.id===I.id);
    if(!I.loan||JSON.stringify(I.loan.plan)===JSON.stringify(y?.loan?.plan))continue;
    let h=0;
    const m=(d.payments||[]).filter(D=>D.debtId===I.id&&!D.voided).sort((D,P)=>D.date.localeCompare(P.date)||(D.stableOrder||0)-(P.stableOrder||0));
    for(const D of m){
      const P=g.payments?.find(E=>E.id===D.id);
      if(!P)continue;
      const B=I.loan.plan.rows.find(E=>E.id===D.installmentId),C=y?.loan?.plan.rows.find(E=>E.id===D.installmentId),x=D.principal;
      if(D.allocationEstimated&&B){
        if(!C||B.date!==C.date||b.default.rat(B.total).cmp(C.total)!==0)throw Error("Ödenmiş taksidin tutarı veya tarihi değiştirilemez. Ödeme kaydını düzenleyin.");
        if(k&&D.date<k.date&&["principal","interest","fee"].some(E=>b.default.rat(B[E]||"0").cmp(C[E]||"0")!==0))throw Error("Başlangıç öncesi ödeme dağılımını değiştirmek için başlangıç bakiyesini de doğrulayın.");
        D.principal=b.default.rat(B.principal).mul(100).round(),D.nativePrincipal=b.default.rat(B.principal).text(),D.interest=b.default.rat(B.interest).mul(100).round(),D.fees=b.default.rat(B.fee||"0").mul(100).round(),D.allocationEstimated=!!B.estimated,D.combinedCost=!!B.combinedCost
      }
      D.before=P.before+h,D.after=D.before-D.principal,h+=x-D.principal
    }
  }
  return d
}
function ss(d,g,k){
  const I=d.legacy.balance.debts.find(x=>x.id===g);
  if(!I)throw Error("Silinecek borç bulunamadı.");
  if(I.cardId||I.type==="card")throw Error("Kredi kartı bu işlemle silinemez.");
  if(k!==void 0&&JSON.stringify(I)!==JSON.stringify(k))throw Error("Borç kaydı değişti. Silmeden önce yeniden kontrol edin.");
  const y=b.default.clone(d),h=y.finance,m=y.legacy.balance,D=new Set([g,"debt-open:"+g]);
  for(const x of m.payments||[])x.debtId===g&&(D.add(x.id),D.add("payment:"+x.id));
  const P=x=>x&&(x.debtId===g||x.loanId===g||D.has(x.id)||["relatedId","refundOf","paymentId","sourceId"].some(E=>D.has(x[E])));
  let B=!0;
  for(;
  B;
  ){
    B=!1;
    for(const x of[...h.events,...h.archive,...y.legacy.income.records,...y.legacy.expenses.records])P(x)&&!D.has(x.id)&&(D.add(x.id),B=!0)
  }
  m.debts=m.debts.filter(x=>x.id!==g),m.payments=(m.payments||[]).filter(x=>!P(x));
  for(const x of["income","expenses"])y.legacy[x].records=y.legacy[x].records.filter(E=>!P(E));
  h.events=h.events.filter(x=>!P(x)),h.archive=h.archive.filter(x=>!P(x)),h.loans=h.loans.filter(x=>x.id!==g),h.opening&&(h.opening.debts=h.opening.debts.filter(x=>x.id!==g));
  const C=x=>Array.isArray(x)?x.filter(E=>!P(E)).map(C):x&&typeof x=="object"?Object.fromEntries(Object.entries(x).map(([E,S])=>[E,C(S)])):x;
  h.audit=h.audit.filter(x=>!D.has(x.entityId)).map(C),y.audit=y.audit.filter(x=>!D.has(x.entityId)).map(C),h.deletedDebtIds=[...new Set([...h.deletedDebtIds||[],g])];
  try{
    h.opening&&b.default.state(h)
  }catch(x){
    if(!/Ana nakit bakiyesi yetersiz/.test(x.message))throw x;
    h.debtDeletionReplayIds=[...new Set([...h.debtDeletionReplayIds||[],...h.events.map(E=>E.id)])],h.opening&&b.default.state(h)
  }
  if(!$r(y))throw Error("Silme sonrası kayıtlar doğrulanamadı.");
  return y.revision++,y
}
function Ru(d){
  const g=[...d.finance.archive,...d.finance.events];
  let k=null,I=!1;
  try{
    k=d.finance.opening?b.default.state(d.finance):null
  }catch{
    I=!0
  }
  return d.legacy.balance.debts.filter(y=>y.type!=="card").map(y=>{
    const h=g.find(E=>E.id==="debt-open:"+y.id&&!E.voided),m=d.finance.opening?.debts.find(E=>E.id===y.id),D=y.nativeCurrency||h?.currency||"TRY",P=y.nativeInitial||Dt(y.initial),B=k?.available?k.debts[y.id]?.text()??null:null,C=[];
    I&&C.push("financial-replay-error"),k?.available&&B===null&&C.push("missing-opening-debt"),h&&(h.currency!==D||b.default.rat(h.amount).cmp(P)!==0)&&C.push("original-source-conflict"),B!==null&&b.default.rat(B).cmp(Dt(y.remaining))!==0&&C.push("derived-balance-differs");
    const x=(d.legacy.balance.payments||[]).filter(E=>E.debtId===y.id&&!E.voided).map(E=>({
      id:E.id,date:E.date,cash:E.nativeAmount||Dt(E.total),cashCurrency:E.nativeCurrency||"TRY",principal:E.nativePrincipal||Dt(E.principal),principalCurrency:E.principalCurrency||D
    }));
    return x.some(E=>E.principalCurrency!==D)&&C.push("principal-currency-conflict"),{
      id:y.id,name:y.name,currency:D,original:P,originalSource:y.nativeInitial?"native-input":"legacy-native-cents",opening:m?b.default.clone(m):null,recordedRemaining:Dt(y.remaining),remaining:B,payments:x,balanceUpdates:b.default.clone(y.balanceUpdates||[]),issues:C
    }
  })
}