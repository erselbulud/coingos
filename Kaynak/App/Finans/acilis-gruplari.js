var Gr=[["crypto","Kripto"],["gold","Altın"],["property","Gayrimenkul"],["movable","Taşınır Varlıklar"],["securities","Hisse ve Fon"],["currency","Döviz Yatırımları"],["other","Diğer Yatırımlar"]];
function xr(d){
  return d?.kind==="crypto"?"crypto":d?.provider?.baseId==="XAU"||["XAU","XAU-GRAM","GRAM","GAU"].includes(d?.symbol)||/altın|gold/i.test(d?.name||"")?"gold":d?.provider?.kind==="frankfurter"||["USD","EUR","GBP","CHF"].includes(d?.symbol)?"currency":["yahoo","tefas"].includes(d?.provider?.kind)||["THYAO","SPY","FON"].includes(d?.symbol)?"securities":"other"
}
var zl=d=>{
  const g=new Date(d+"T12:00:00Z");
  return g.setUTCDate(g.getUTCDate()-1),g.toISOString().slice(0,10)
};
async function Gu(d,g){
  const k=d.get(),I=k.finance.opening;
  if(I?.date===g)return{
    positions:b.default.clone(I.positions),assets:b.default.clone(I.assets),debts:b.default.clone(I.debts)
  };
  const y=zl(g),h=I&&y>=I.date?d.stateAt(y):null,m=[],D=[],P=[],B=async w=>(b.default.fxAt(k.finance,w)?.date===w?b.default.fxAt(k.finance,w):await d.history.fx(w)).value;
  if(h?.available){
    for(const[w,V]of Object.entries(h.positions))for(const U of Object.values(V.lots||{})){
      if(U.quantity.cmp(0)<=0)continue;
      const se=U.quantity.div(V.quantity),ve=b.default.times(V.cost,se);
      m.push({
        instrumentId:w,lotId:U.id,quantity:U.quantity.text(),cost:ve.USD.text(),fee:"0",currency:"USD",rate:ve.USD.cmp(0)>0?ve.TRY.div(ve.USD).text():await B(g),date:U.date,basketId:U.basketId||"",code:U.code||"",estimated:!!h.estimated
      })
    }
    for(const w of Object.values(h.assets).filter(V=>!V.sold)){
      const V=k.legacy.balance.assets.find(U=>U.id===w.id);
      D.push({
        ...w,kind:V?.kind||w.kind,type:V?.type||w.type,cost:w.cost.TRY.text(),value:w.value.text(),currency:"TRY",rate:"1",valued:w.valued||y
      })
    }
    for(const[w,V]of Object.entries({
      ...h.debts,...h.cardDebt
    })){
      const U=k.legacy.balance.debts.find(ve=>(ve.cardId||ve.id)===w),se=k.finance.cards.find(ve=>ve.id===w);
      P.push({
        id:w,name:se?.name||U?.name||w,amount:V.text(),currency:h.debtCurrencies[w]||"TRY"
      })
    }
    return{
      positions:m,assets:D,debts:P
    }
  }
  const C=k.legacy.cryptoBook,x=Ar(C,y),E=new Map;
  for(const w of b.default.sorted([...new Map([...k.finance.archive,...k.finance.events].map(V=>[V.id,V])).values()].filter(V=>!V.voided&&!V.legacyClosureMissing&&V.date<g&&["buy","sell"].includes(V.type)&&k.finance.instruments.find(U=>U.id===V.instrumentId)?.kind==="crypto"))){
    const V=E.get(w.instrumentId)||{
      quantity:b.default.rat("0"),cost:b.default.nil()
    },U=b.default.rat(w.quantity);
    if(w.type==="buy"){
      const se=w.rate||await B(w.date);
      V.quantity=V.quantity.add(U),V.cost=b.default.plus(V.cost,b.default.pair(b.default.rat(w.price).mul(U).add(w.fee||"0"),w.currency,se))
    }else{
      if(U.cmp(V.quantity)>0)throw Error("Başlangıç öncesi kripto miktar geçmişi eksik.");
      V.cost=b.default.minus(V.cost,b.default.times(V.cost,U.div(V.quantity))),V.quantity=V.quantity.sub(U)
    }
    E.set(w.instrumentId,V)
  }
  for(const[w,V]of Object.entries(x.positions))for(const U of Object.values(V.lots)){
    if(U.quantity.cmp(0)<=0)continue;
    const se=C.lots.find(Ee=>Ee.id===U.id),ve=E.get(w),$=ve&&ve.quantity.cmp(0)>0?ve.cost.USD.mul(U.quantity).div(ve.quantity):x.lots[U.id].cost,re=ve&&ve.cost.USD.cmp(0)>0?ve.cost.TRY.div(ve.cost.USD).text():se.historicalRate||await B(se.date);
    m.push({
      instrumentId:w,lotId:U.id,quantity:U.quantity.text(),cost:$.text(),fee:"0",currency:"USD",rate:re,date:se.date,basketId:se.basketId,code:se.code,estimated:!!se.estimated
    })
  }
  const S=new Map,O=b.default.sorted([...new Map([...k.finance.archive,...k.finance.events].map(w=>[w.id,w])).values()].filter(w=>!w.voided&&w.date<g&&["buy","sell"].includes(w.type)&&k.finance.instruments.find(V=>V.id===w.instrumentId)?.kind==="investment"));
  for(const w of O){
    let V=S.get(w.instrumentId)||{
      quantity:b.default.rat("0"),cost:b.default.nil(),date:w.date,estimated:!1
    };
    const U=b.default.rat(w.quantity),se=w.rate||await B(w.date),ve=b.default.rat(w.price).mul(U),$=b.default.rat(w.fee||"0");
    if(w.type==="buy")V.quantity=V.quantity.add(U),V.cost=b.default.plus(V.cost,b.default.pair(ve.add($),w.currency,se));
    else{
      if(U.cmp(V.quantity)>0)throw Error("Başlangıç öncesindeki yatırım satışına ait miktar bilgisi eksik.");
      const re=b.default.times(V.cost,U.div(V.quantity));
      V.quantity=V.quantity.sub(U),V.cost=b.default.minus(V.cost,re)
    }
    V.estimated||=!!w.estimated,S.set(w.instrumentId,V)
  }
  for(const[w,V]of S)V.quantity.cmp(0)>0&&m.push({
    instrumentId:w,lotId:"opening:"+w,quantity:V.quantity.text(),cost:V.cost.USD.text(),fee:"0",currency:"USD",rate:V.cost.TRY.div(V.cost.USD).text(),date:V.date,estimated:V.estimated
  });
  for(const w of k.legacy.balance.assets.filter(V=>V.date<g&&!(k.legacy.balance.assetSales||[]).some(U=>U.assetId===V.id&&U.date<g))){
    const V=w.valued<g?w.value:w.purchase;
    D.push({
      id:w.id,name:w.name,kind:w.kind,type:w.type,date:w.date,cost:Dt(w.purchase+(w.acquisitionFees||0)),value:Dt(V),currency:"TRY",rate:w.purchaseHistoricalRate||Dt(w.purchaseRate,1e6),valued:w.valued<g?w.valued:w.date,estimated:!!w.estimated
    })
  }
  for(const w of k.legacy.balance.debts){
    let V=b.default.rat(Dt(w.remaining));
    if(w.valued>=g){
      const U=(k.legacy.balance.payments||[]).filter(se=>se.debtId===w.id&&!se.voided&&se.date>=g&&se.date<=w.valued).reduce((se,ve)=>se.add(Dt(ve.principal)),b.default.rat("0"));
      V=V.add(U)
    }
    P.push({
      id:w.cardId||w.id,name:w.name,amount:V.text(),currency:w.nativeCurrency||"TRY"
    })
  }
  for(const w of k.finance.cards)if(!P.some(V=>V.id===w.id)){
    const V=b.default.sorted([...k.finance.events,...k.finance.archive].filter(U=>U.type==="card-balance"&&!U.voided&&U.cardId===w.id&&U.date<g)).at(-1);
    V&&P.push({
      id:w.id,name:w.name,amount:b.default.pair(V.amount,V.currency,V.rate).TRY.text()
    })
  }
  return{
    positions:m,assets:D,debts:P
  }
}
function ch(d,g,k,I,y){
  const h=Object.fromEntries(Gr.map(([m])=>[m,b.default.rat("0")]));
  for(const m of g.positions){
    const D=xr(d.finance.instruments.find(C=>C.id===m.instrumentId)),P=b.default.quote(d.finance,m.instrumentId,k),B=P?b.default.pair(b.default.rat(m.quantity).mul(P.value),P.currency,y):b.default.pair(b.default.rat(m.cost).add(m.fee||"0"),m.currency,y);
    h[D]=h[D].add(B[I])
  }
  for(const m of g.assets)h[m.kind==="property"?"property":"movable"]=h[m.kind==="property"?"property":"movable"].add(b.default.pair(m.value,m.currency||"TRY",y)[I]);
  return h
}
function Uu(d,g,k,I,y,h){
  const m=Gr.map(([P])=>{
    const B=typeof y=="string"?y:y[P],C=["property","movable"].includes(P)?"TRY":["crypto","gold","currency"].includes(P)?"USD":B;
    return{
      id:P,amount:b.default.pair(I[P],B,h)[C].text(),currency:C,rate:h,recordedAt:Date.now(),members:[]
    }
  }),D=new Map;
  for(const P of g.positions){
    const B=D.get(P.instrumentId)||{
      quantity:b.default.rat("0"),cost:b.default.nil()
    };
    B.quantity=B.quantity.add(P.quantity),B.cost=b.default.plus(B.cost,b.default.pair(b.default.rat(P.cost).add(P.fee||"0"),P.currency,P.rate)),D.set(P.instrumentId,B)
  }
  for(const P of g.positions){
    const B=m.find(E=>E.id===xr(d.finance.instruments.find(S=>S.id===P.instrumentId))),C=b.default.quote(d.finance,P.instrumentId,k),x=C?b.default.pair(b.default.rat(P.quantity).mul(C.value),C.currency,h)[B.currency]:D.get(P.instrumentId).cost[B.currency].mul(P.quantity).div(D.get(P.instrumentId).quantity);
    B.members.push({
      kind:"position",instrumentId:P.instrumentId,lotId:P.lotId,quantity:P.quantity,nativeCurrency:xr(d.finance.instruments.find(E=>E.id===P.instrumentId))==="crypto"||xr(d.finance.instruments.find(E=>E.id===P.instrumentId))==="gold"?"USD":C?.currency||d.finance.instruments.find(E=>E.id===P.instrumentId)?.provider?.currency||B.currency,weight:x.text()
    })
  }
  for(const P of g.assets){
    const B=m.find(C=>C.id===(P.kind==="property"?"property":"movable"));
    B.members.push({
      kind:"asset",id:P.id,valuationBaseline:[...d.finance.events,...d.finance.archive].filter(C=>C.type==="valuation"&&C.assetId===P.id&&C.date<=k&&!C.voided).map(C=>({
        id:C.id,amount:C.amount,rate:C.rate
      })),weight:b.default.pair(P.value,P.currency||"TRY",h)[B.currency].text()
    })
  }
  return m
}