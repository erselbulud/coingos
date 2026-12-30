var Aa=ba(Ua(),1),Ir=d=>d.nativePrincipal?Aa.default.rat(d.nativePrincipal):Aa.default.rat(String(d.principal)).div("100"),Mr=d=>!d.voided&&!d.deleted,Ln=(d,g)=>Mr(d)&&d.date<g;
function Fl(d,g){
  const k=d.finance.opening,I=g.finance.opening;
  if(!(!k||!I))for(const y of k.debts.filter(h=>h.paymentBasis)){
    const h=I.debts.find(B=>B.id===y.id);
    if(!h)continue;
    if(k.date===I.date){
      h.paymentBasis=Aa.default.clone(y.paymentBasis);
      continue
    }
    if(I.date<k.date)throw Error("Başlangıç tarihini ve geçmiş ödeme seçimlerini birlikte kontrol et.");
    const m=y.paymentBasis,D=m.debtId||y.id,P=(g.legacy.balance.payments||[]).filter(B=>B.debtId===D&&Ln(B,I.date)&&(B.includeInOpeningDebt===!0||B.includeInOpeningDebt===void 0&&(m.implicitPaymentIds.includes(B.id)||B.date>=k.date)));
    h.paymentBasis={
      ...Aa.default.clone(m),date:I.date,amount:Aa.default.rat(h.amount).add(P.reduce((B,C)=>B.add(Ir(C)),Aa.default.rat("0"))).text(),implicitPaymentIds:P.filter(B=>B.includeInOpeningDebt===void 0).map(B=>B.id),anchorIds:[]
    }
  }
}
function ai(d,g,k){
  return(d.legacy.balance.payments||[]).filter(I=>I.debtId===g&&Ln(I,k.date)&&(I.includeInOpeningDebt===!0||I.includeInOpeningDebt===void 0&&k.implicitPaymentIds.includes(I.id))).reduce((I,y)=>{
    if((y.principalCurrency||k.currency)!==k.currency)throw Error("Anapara para birimi borçla eşleşmiyor.");
    return I.add(Ir(y))
  },Aa.default.rat("0"))
}
function Pl(d,g){
  const k=g.finance.opening;
  if(!k)return;
  const I=d.finance.opening,y=Aa.default.clone(k),h=new Set([...(g.legacy.balance.payments||[]).filter(m=>Ln(m,k.date)&&typeof m.includeInOpeningDebt=="boolean").map(m=>m.debtId),...k.debts.filter(m=>m.paymentBasis).map(m=>m.paymentBasis.debtId||m.id)]);
  for(const m of h){
    const D=g.legacy.balance.debts.find(S=>S.id===m),P=g.finance.cards.find(S=>S.id===(D?.cardId||m));
    if(!D&&!P)continue;
    let B=k.debts.find(S=>S.id===(P?.id||m)),C=B?.paymentBasis;
    if(!C){
      if(!I||I.date!==k.date)throw Error("Başlangıç tarihini ve geçmiş ödeme seçimlerini birlikte kontrol et.");
      const S=I.debts.find(re=>re.id===(P?.id||m)),O=d.finance,w=O.events.filter(re=>re.date<k.date||re.date===k.date&&["debt-balance","card-balance"].includes(re.type)),V=Aa.default.state({
        ...O,events:w
      },k.date,{
        validateCash:!1
      }),U=P?V.cardDebt[P.id]:V.debts[m];
      if(U===void 0)throw Error("Bu borcun başlangıç bakiyesi doğrulanamadı. Başlangıç Durumu kayıtlarını kontrol edin.");
      const se=S?.derivedFromDebtHistory?(d.legacy.balance.payments||[]).filter(re=>re.debtId===m&&Ln(re,k.date)).map(re=>re.id):[],ve=(d.legacy.balance.payments||[]).filter(re=>se.includes(re.id)).reduce((re,Ee)=>re.add(Ir(Ee)),Aa.default.rat("0")),$=O.events.filter(re=>!re.voided&&re.date===k.date&&(re.type==="debt-balance"&&re.debtId===m||re.type==="card-balance"&&re.cardId===P?.id)).map(re=>re.id);
      C={
        debtId:m,date:k.date,amount:U.add(ve).text(),currency:P?"TRY":D.nativeCurrency||"TRY",implicitPaymentIds:se,anchorIds:$
      },B||(B={
        id:P?.id||m,name:D?.name||P.name,amount:U.text(),currency:C.currency
      },k.debts.push(B)),B.paymentBasis=C
    }
    if(C.date!==k.date)throw Error("Başlangıç tarihini ve geçmiş ödeme seçimlerini birlikte kontrol et.");
    const x=Aa.default.rat(C.amount).sub(ai(g,m,C));
    if(x.cmp(0)<0)throw Error("Başlangıca dahil edilen ödemeler başlangıç borcunu aşıyor. Seçimlerini kontrol et.");
    if(ai(d,m,C).cmp(ai(g,m,C))!==0&&g.finance.events.some(S=>!S.voided&&S.date>k.date&&(S.type==="debt-balance"&&S.debtId===m||S.type==="card-balance"&&S.cardId===P?.id)))throw Error("Başlangıçtan sonra bir bakiye düzeltmesi var. Geçmiş ödeme seçimini değiştirmeden önce bu düzeltmeyi kontrol et.");
    B.amount=x.text(),B.currency=C.currency;
    for(const S of g.finance.events)if(C.anchorIds.includes(S.id)&&!S.voided&&Aa.default.rat(S.amount).cmp(x)!==0){
      const O=Aa.default.clone(S);
      S.amount=x.text(),g.finance.audit.push({
        id:crypto.randomUUID(),at:Date.now(),collection:"events",entityId:S.id,old:O,new:Aa.default.clone(S)
      })
    }
  }
  JSON.stringify(y)!==JSON.stringify(k)&&g.finance.audit.push({
    id:crypto.randomUUID(),at:Date.now(),collection:"opening",entityId:"opening",old:y,new:Aa.default.clone(k)
  })
}