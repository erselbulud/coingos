var Ti=()=>b.default.rat("0");
function Ar(d,g="9999-12-31"){
  const k={},I={},y=[],h=[...(d.lots||[]).map((m,D)=>({
    date:m.date,order:m.stableOrder??D*2,type:"buy",lot:m
  })),...(d.sales||[]).map((m,D)=>({
    date:m.date,order:m.stableOrder??d.lots.length*2+D,type:"sell",sale:m
  }))].sort((m,D)=>m.date.localeCompare(D.date)||m.order-D.order||(m.lot?.id||m.sale.id).localeCompare(D.lot?.id||D.sale.id));
  for(const m of h){
    if(m.date>g)continue;
    if(m.type==="buy"){
      const V=m.lot;
      if(V.status==="closed"&&!(d.sales||[]).some($=>$.lotId===V.id)){
        I[V.id]={
          quantity:Ti(),cost:Ti(),legacyClosed:!0
        };
        continue
      }
      const U=V.instrumentId||"crypto:"+V.symbol,se=k[U]||(k[U]={
        quantity:Ti(),cost:Ti(),lots:{}
      }),ve=b.default.rat(V.quantity);
      se.quantity=se.quantity.add(ve),se.cost=se.cost.add(ve.mul(V.price)).add(V.fee||"0"),se.lots[V.id]={
        id:V.id,quantity:ve,date:V.date,basketId:V.basketId
      },I[V.id]={
        quantity:ve,cost:Ti()
      };
      continue
    }
    const D=m.sale,P=d.lots.find(V=>V.id===D.lotId);
    if(!P)throw Error("Satışın alım kaydı bulunamadı.");
    const B=P.instrumentId||"crypto:"+P.symbol,C=k[B],x=b.default.rat(D.quantity);
    if(!C||x.cmp(C.quantity)>0||x.cmp(0)<=0)throw Error(D.date+": işlem tarihinde elde bulunandan fazla satış.");
    const E=x.cmp(C.quantity)===0?C.cost:C.cost.mul(x).div(C.quantity),S=x.mul(D.price).sub(D.fee||"0");
    if(S.cmp(0)<0)throw Error("Satış komisyonu net tutarı negatif yapamaz.");
    let O=x;
    const w=[];
    for(const V of Object.values(C.lots).filter(U=>U.date<=D.date&&U.quantity.cmp(0)>0).sort((U,se)=>(U.id===P.id?-1:se.id===P.id?1:0)||U.date.localeCompare(se.date)||U.id.localeCompare(se.id))){
      const U=V.quantity.cmp(O)>0?O:V.quantity;
      if(V.quantity=V.quantity.sub(U),O=O.sub(U),w.push({
        lotId:V.id,quantity:U.text()
      }),O.cmp(0)===0)break
    }
    if(O.cmp(0)>0)throw Error("Satış miktarı alımlarla eşleşmiyor.");
    C.quantity=C.quantity.sub(x),C.cost=C.cost.sub(E),y.push({
      ...D,costCents:E.mul(100).round(),pnlCents:S.sub(E).mul(100).round(),allocations:w
    })
  }
  for(const m of Object.values(k))for(const D of Object.values(m.lots))I[D.id]={
    ...I[D.id],quantity:D.quantity,cost:m.quantity.cmp(0)>0?m.cost.mul(D.quantity).div(m.quantity):Ti()
  };
  return{
    positions:k,lots:I,sales:y
  }
}
function rs(d,{
  get:g,lotState:k,priceFor:I,saleEdit:y=()=>null
}
={}){
  const h={
    ...d
  },m=O=>BigInt(b.default.rat(O).mul(1000000000000000000n).text(0));
  function D(O,w,V="9999-12-31"){
    if(!w)return{
      quantity:"0",costCents:0
    };
    const U=k?.(w,V);
    if(U)return U;
    const se=Ar(O,V).lots[w.id];
    return{
      quantity:se?.quantity.text()||"0",costCents:se?.cost.mul(100).round()||0
    }
  }
  function P(O,w,V){
    return m(D(O,w,V).quantity)
  }
  function B(O){
    try{
      if(!h.valid({
        ...O,sales:[]
      })||!Array.isArray(O.sales||[])||new Set((O.sales||[]).map(w=>w.id)).size!==(O.sales||[]).length)return!1;
      for(const w of O.sales||[]){
        const V=O.lots.find(U=>U.id===w.lotId);
        if(!V||!b.default.date(w.date)||w.date<V.date||w.netCents!==h.saleTotal(w.price,w.quantity,w.fee))return!1
      }
      return Ar(O),!0
    }catch{
      return!1
    }
  }
  function C(O,w){
    for(const U of O.lots)(U.autoClosed||(w.sales||[]).some(se=>se.lotId===U.id))&&(U.status="open",delete U.closedDate,delete U.autoClosed);
    const V=Ar(O);
    for(const U of O.lots){
      const se=V.lots[U.id];
      se&&!se.legacyClosed&&se.quantity.cmp(0)===0&&(U.status="closed",U.autoClosed=!0,U.closedDate=(O.sales||[]).filter(ve=>ve.lotId===U.id).map(ve=>ve.date).sort().at(-1)||b.default.today())
    }
    if(!B(O))throw Error("Satış tarihini, miktarını ve komisyonunu kontrol edin.");
    return O
  }
  function x(O,w){
    if(!B(O))throw Error("Kripto kayıtları doğrulanamadı.");
    const V=y();
    if((O.sales||[]).some(se=>se.id===w.id)&&V!==w.id)throw Error("Bu satış zaten kayıtlı.");
    const U=b.default.clone(O);
    return U.sales=[...(U.sales||[]).filter(se=>se.id!==V),{
      ...w,netCents:h.saleTotal(w.price,w.quantity,w.fee)
    }],C(U,O)
  }
  function E(O,w){
    if(!(O.sales||[]).some(U=>U.id===w))throw Error("Satış bulunamadı.");
    const V=b.default.clone(O);
    return V.sales=V.sales.filter(U=>U.id!==w),C(V,O)
  }
  function S(O,w){
    let V=0,U=0;
    const se=[],ve=O.lots.filter(re=>re.status==="open");
    let $=!1;
    for(const re of ve){
      const Ee=D(O,re);
      if(V+=Ee.costCents,b.default.rat(Ee.quantity).cmp(0)===0)continue;
      const Se=I?.(re)||w.get(re.symbol);
      Se?(U+=b.default.rat(Ee.quantity).mul(Se.price).mul(100).round(),$||=Se.kind==="cost"):(U+=Ee.costCents,$=!0,se.push(re.symbol))
    }
    return{
      cost:V,value:U,knownValue:U,count:ve.length,missing:[...new Set(se)],provisional:$,pnlPercent:V>0&&!$?(U-V)/V*100:null
    }
  }
  return Object.assign(d,{
    valid:B,normalizePositions:C,applySale:x,removeSale:E,position:D,remaining:P,marketValue:S,effectivePrices:(O,w)=>{
      const V=new Map(w.prices);
      for(const[U,se]of Object.entries(O.priceOverrides||{}))se.source==="manual"&&(!V.has(U)||se.updatedAt>w.updatedAt)&&V.set(U,{
        price:se.price,pair:U+"_USD",quote:"USD",source:"manual"
      });
      return V
    },realizedSales:O=>Ar(O).sales,snapshot:(O,w)=>{
      const V=O.lots.filter(U=>U.date<=w);
      return{
        cost:V.filter(U=>U.status==="open"||U.closedDate&&U.closedDate>w).reduce((U,se)=>U+D(O,se,w).costCents,0),purchases:V.reduce((U,se)=>U+se.totalCents,0),proceeds:(O.sales||[]).filter(U=>U.date<=w).reduce((U,se)=>U+se.netCents,0),missing:V.filter(U=>U.status==="closed"&&!U.closedDate).length
      }
    }
  }),d
}
function $c(d,g,k,{
  catalog:I
}
={}){
  const y=d.legacy.cryptoBook.lots.find(w=>w.id===g);
  if(!y)throw Error("Silinecek kripto işlemi bulunamadı.");
  if(k!==void 0&&JSON.stringify(y)!==JSON.stringify(k))throw Error("Kripto kaydı değişti. Silmeden önce yeniden kontrol edin.");
  const h=b.default.clone(d),m=h.finance,D=h.legacy.cryptoBook,P=new Set([g,"crypto-buy:"+g]);
  for(const w of D.sales||[])w.lotId===g&&(P.add(w.id),P.add("crypto-sell:"+w.id));
  const B=w=>w&&(P.has(w.id)||w.lotId===g||["relatedId","refundOf","sourceId"].some(V=>P.has(w[V])));
  let C=!0;
  for(;
  C;
  ){
    C=!1;
    for(const w of[...m.events,...m.archive])B(w)&&!P.has(w.id)&&(P.add(w.id),C=!0)
  }
  D.lots=D.lots.filter(w=>w.id!==g),D.sales=(D.sales||[]).filter(w=>!B(w));
  for(const w of D.lots)w.autoClosed&&(w.status="open",delete w.autoClosed,delete w.closedDate);
  const x=Ar(D);
  for(const w of D.lots)x.lots[w.id]?.quantity.cmp(0)===0&&!x.lots[w.id]?.legacyClosed&&(w.status="closed",w.autoClosed=!0,w.closedDate=x.sales.filter(V=>V.allocations.some(U=>U.lotId===w.id)).at(-1)?.date||w.date);
  if(m.events=m.events.filter(w=>!B(w)),m.archive=m.archive.filter(w=>!B(w)),m.opening){
    m.opening.positions=m.opening.positions.filter(w=>w.lotId!==g);
    for(const w of m.opening.groups||[]){
      const V=w.members||[],U=V.filter($=>$.kind==="position"&&$.lotId===g);
      if(!U.length)continue;
      const se=V.reduce(($,re)=>$.add(re.weight||"0"),b.default.rat("0")),ve=se.cmp(0)>0?U.reduce(($,re)=>$.add(re.weight||"0"),b.default.rat("0")).div(se):b.default.rat(String(U.length)).div(String(V.length));
      w.amount=b.default.rat(w.amount).mul(b.default.rat("1").sub(ve)).text(),w.members=V.filter($=>!U.includes($))
    }
  }
  const E=w=>Array.isArray(w)?w.filter(V=>!B(V)).map(E):w&&typeof w=="object"?Object.fromEntries(Object.entries(w).map(([V,U])=>[V,E(U)])):w;
  m.audit=m.audit.filter(w=>!P.has(w.entityId)).map(E),h.audit=h.audit.filter(w=>!P.has(w.entityId)).map(E);
  const S={
    ...h,legacy:b.default.clone(d.legacy)
  },O=as(S,h.legacy,{
    catalog:I
  });
  if(!$r(O))throw Error("Silme sonrası kayıtlar doğrulanamadı.");
  return O
}