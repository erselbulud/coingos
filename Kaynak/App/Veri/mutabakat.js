function as(d,g,{
  catalog:k,at:I=Date.now(),historicalRates:y={},allowInitial:h=!1
}
={}){
  const m=hr(d),D=Os(g,k),P=new Map(Os(d.legacy,k).events.map(E=>[E.id,E]));
  m.legacy=hr(g);
  const B=m.finance;
  for(const E of D.instruments){
    const S=B.instruments.find(O=>O.id===E.id);
    S?Object.assign(S,{
      ...E,provider:E.provider||S.provider
    }):B.instruments.push(E)
  }
  B.baskets=D.baskets;
  for(const E of m.legacy.balance.debts.filter(S=>S.type==="card"))E.cardId||=E.id,E.cardBaseline||={
    date:E.valued,amount:Dt(E.remaining),rate:Dt(E.rate,1e6),includedPaymentIds:(m.legacy.balance.payments||[]).filter(S=>S.debtId===E.id&&S.date<=E.valued&&!S.voided).map(S=>S.id)
  },B.cards.some(S=>S.id===E.cardId)||B.cards.push({
    id:E.cardId,name:E.name,limit:"0",legacyDebtId:E.id
  });
  const C=new Map([...B.archive,...B.events].map(E=>[E.id,E]));
  for(const E of D.events){
    const S=C.get(E.id),O=P.get(E.id);
    let w=!O||JSON.stringify({
      ...E,rate:null
    })!==JSON.stringify({
      ...O,rate:null
    });
    if(E.type==="income"&&E.date>b.default.today())throw Error("Gelecek tarihli gelir kaydedilemez.");
    if(!w&&S)continue;
    const V={
      ...E,rate:y[E.date]||E.rate||S?.rate,...S?.openingReference?{
        openingReference:!0
      }:{}
    };
    if(B.opening&&V.date>=B.opening.date&&V.legacyClosureMissing&&!S&&!h)throw Error("Pozitif miktar kapatılacaksa tarihli sıfır bedelli satış kaydedin.");
    if(!V.rate&&B.opening&&V.date>=B.opening.date)throw Error(V.date+": işlem tarihi kuru alınamadı.");
    B.events=B.events.filter(U=>U.id!==V.id),B.archive=B.archive.filter(U=>U.id!==V.id),(B.opening&&V.date>=B.opening.date&&!V.openingReference?B.events:B.archive).push({
      ...V,order:S?.order??E.order
    }),S&&B.audit.push({
      id:crypto.randomUUID(),at:I,collection:"events",entityId:V.id,old:hr(S),new:hr(V)
    })
  }
  const x=new Set(D.events.map(E=>E.id));
  for(const[E,S]of C)if(P.has(E)&&!x.has(E)&&!S.voided){
    if(S.type==="valuation"&&g.balance.assets.some(V=>V.id===S.assetId))continue;
    const O=hr(S);
    S.voided=!0;
    const w=g.balance.payments?.find(V=>"payment:"+V.id===E&&V.deleted);
    w&&(S.deleted=!0,S.deletedAt=w.deletedAt,S.deletionReason=w.deletionReason),B.audit.push({
      id:crypto.randomUUID(),at:I,collection:"events",entityId:E,old:O,new:hr(S)
    })
  }
  for(const E of g.balance.debts||[])if(E.loan){
    const S={
      id:E.id,name:E.name,plan:hr(E.loan.plan),effectiveDate:E.loan.effectiveDate||E.date||E.valued,openingPaidThrough:E.loan.openingPaidThrough||0,...E.loan.basisAmount?{
        basisAmount:E.loan.basisAmount
      }:{}
    },O=B.loans.findIndex(w=>w.id===E.id);
    O<0?B.loans.push(S):B.loans[O]=S
  }
  if(Pl(d,m),Qr(m),on(m),!b.default.valid(B))throw Error("Finansal kayıtlar doğrulanamadı. Kayıtlar değiştirilmedi.");
  if(B.opening){
    const E=b.default.state(B);
    for(const S of m.legacy.balance.debts){
      const O=E.debts[S.id]||E.cardDebt[S.cardId||S.id];
      O&&(S.remaining=O.mul(100).round())
    }
  }
  return m.revision++,m
}
function Jc(d,g){
  const k=as(d,d.legacy,{
    catalog:g,allowInitial:!0
  });
  for(const[I,y]of Object.entries(d.legacy.cryptoBook.priceOverrides||{})){
    if(y.source!=="manual")continue;
    const h=k.finance.instruments.find(D=>D.kind==="crypto"&&D.symbol===I),m=new Intl.DateTimeFormat("sv-SE",{
      timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
    }).format(new Date(y.updatedAt));
    h&&m<=b.default.today()&&k.finance.observations.push({
      id:"manual:"+h.id+":"+y.updatedAt,kind:"price",instrumentId:h.id,date:m,value:y.price,currency:"USD",source:"Manuel",recordedAt:y.updatedAt
    })
  }
  return k
}
function Au(d,g,{
  catalog:k
}
={}){
  const I=hr(d),y=Date.now();
  I.finance.audit.push({
    id:crypto.randomUUID(),at:y,collection:"opening",entityId:"opening",old:hr(I.finance.opening),new:hr(g)
  }),I.finance.opening=hr({
    ...g,receivables:[]
  }),Fl(d,I);
  const h=[...new Map([...I.finance.archive,...I.finance.events].map(m=>[m.id,m])).values()];
  for(const m of h)["debt-open","loan-open"].includes(m.type)&&g.debts.some(D=>D.id===m.debtId)&&(m.openingReference=!0);
  if(I.finance.events=h.filter(m=>m.date>=g.date&&!m.openingReference),I.finance.archive=h.filter(m=>m.date<g.date||m.openingReference),on(I),!b.default.valid(I.finance))throw Error("Başlangıç bilgileri eksik veya geçersiz.");
  return b.default.state(I.finance),I.revision++,I
}
function On(d,g){
  const k=hr(d);
  return k.finance=b.default.applyBatch(k.finance,g.map(I=>({
    ...I,id:crypto.randomUUID(),at:Date.now(),expected:I.expected===void 0?I.collection==="opening"?k.finance.opening:k.finance[I.collection||"events"].find(y=>y.id===I.entity.id)||(!I.collection||I.collection==="events"?k.finance.archive.find(y=>y.id===I.entity.id):null)||null:I.expected
  }))),k.revision++,k
}
function Wc(d,g,{
  catalog:k
}
={}){
  if(!d.legacy.balance.assets.find(S=>S.id===g))throw Error("Silinecek varlık bulunamadı.");
  const y=b.default.clone(d),h=y.finance,m=y.legacy.balance,D=new Set([g,"asset-buy:"+g]);
  for(const S of m.assetSales||[])S.assetId===g&&(D.add(S.id),D.add("asset-sale:"+S.id));
  m.assets=m.assets.filter(S=>S.id!==g),m.assetSales=(m.assetSales||[]).filter(S=>S.assetId!==g);
  for(const S of m.debts)S.assetId===g&&(S.assetId="");
  for(const S of y.legacy.expenses.records)S.assetId===g&&(S.capitalized=!1,delete S.assetId);
  for(const S of[...h.events,...h.archive])S.assetId===g&&S.type==="asset-improve"&&(S.type="expense",delete S.assetId,S.category||="other");
  const P=S=>S&&(D.has(S.id)||S.assetId===g&&["asset-buy","asset-sell","valuation"].includes(S.type)||["relatedId","refundOf","sourceId"].some(O=>D.has(S[O])));
  let B=!0;
  for(;
  B;
  ){
    B=!1;
    for(const S of[...h.events,...h.archive])P(S)&&!D.has(S.id)&&(D.add(S.id),B=!0)
  }
  if(h.events=h.events.filter(S=>!P(S)),h.archive=h.archive.filter(S=>!P(S)),h.opening){
    h.opening.assets=h.opening.assets.filter(S=>S.id!==g);
    for(const S of h.opening.groups||[]){
      const O=S.members||[],w=O.filter(se=>se.kind==="asset"&&se.id===g);
      if(!w.length)continue;
      const V=O.reduce((se,ve)=>se.add(ve.weight||"0"),b.default.rat("0")),U=V.cmp(0)>0?w.reduce((se,ve)=>se.add(ve.weight||"0"),b.default.rat("0")).div(V):b.default.rat(String(w.length)).div(String(O.length));
      S.amount=b.default.rat(S.amount).mul(b.default.rat("1").sub(U)).text(),S.members=O.filter(se=>!w.includes(se))
    }
  }
  const C=S=>Array.isArray(S)?S.filter(O=>!P(O)).map(C):S&&typeof S=="object"?Object.fromEntries(Object.entries(S).map(([O,w])=>[O,O==="assetId"&&w===g?"":C(w)])):S;
  h.audit=h.audit.filter(S=>!D.has(S.entityId)).map(C),y.audit=y.audit.filter(S=>!D.has(S.entityId)).map(C);
  const x={
    ...y,legacy:b.default.clone(d.legacy)
  },E=as(x,y.legacy,{
    catalog:k
  });
  if(!$r(E))throw Error("Silme sonrası kayıtlar doğrulanamadı.");
  return E
}