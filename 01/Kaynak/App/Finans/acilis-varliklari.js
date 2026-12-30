var Qa=ba(Ua(),1),ri=d=>d.provider?.baseId==="XAU"||["XAU","XAU-GRAM","GRAM","GAU"].includes(d.symbol)||/altın|gold/i.test(d.name||"")?"gold":d.provider?.kind==="frankfurter"||["USD","EUR","GBP","CHF"].includes(d.symbol)?"currency":["yahoo","tefas"].includes(d.provider?.kind)||["THYAO","SPY","FON"].includes(d.symbol)?"securities":"other";
function on(d){
  const g=d.finance,k=g.opening;
  if(!k)return!1;
  const I=JSON.stringify(k),y=Qa.default.sorted([...new Map([...g.archive,...g.events].map(h=>[h.id,h])).values()]);
  for(const h of g.instruments.filter(m=>m.kind==="investment")){
    const m=k.positions.filter(se=>se.instrumentId===h.id),D=se=>se.ledgerSource==="investments"||se.lotId==="opening:"+h.id;
    if(m.some(se=>!D(se)))continue;
    const P=y.filter(se=>!se.voided&&se.instrumentId===h.id&&se.date<k.date&&["buy","sell"].includes(se.type));
    let B=Qa.default.rat("0"),C=Qa.default.nil(),x="",E=null,S=!0;
    for(const se of P){
      if(!se.rate){
        S=!1;
        break
      }
      const ve=Qa.default.rat(se.quantity);
      if(x||=se.date,E=se.rate,se.type==="buy")B=B.add(ve),C=Qa.default.plus(C,Qa.default.pair(ve.mul(se.price).add(se.fee||"0"),se.currency,se.rate));
      else{
        if(ve.cmp(B)>0){
          S=!1;
          break
        }
        C=Qa.default.minus(C,Qa.default.times(C,ve.div(B))),B=B.sub(ve)
      }
    }
    if(!S||m.length===1&&B.cmp(m[0].quantity)===0&&m[0].currency==="USD"&&C.USD.cmp(m[0].cost)===0||!P.length&&!(y.some(ve=>ve.instrumentId===h.id&&ve.date<k.date&&["buy","sell"].includes(ve.type))||g.audit.some(ve=>ve.old?.instrumentId===h.id&&ve.old.date<k.date&&ve.new?.date>=k.date)))continue;
    const O=new Set([...m.map(se=>se.lotId),"opening:"+h.id]);
    k.positions=k.positions.filter(se=>se.instrumentId!==h.id);
    for(const se of k.groups||[])se.members=(se.members||[]).filter(ve=>!(ve.kind==="position"&&ve.instrumentId===h.id&&O.has(ve.lotId)));
    if(B.cmp(0)<=0)continue;
    const w="opening:"+h.id,V={
      instrumentId:h.id,lotId:w,ledgerSource:"investments",quantity:B.text(),cost:C.USD.text(),fee:"0",currency:"USD",rate:C.USD.cmp(0)>0?C.TRY.div(C.USD).text():E,date:x
    };
    k.positions.push(V);
    const U=k.groups?.find(se=>se.id===ri(h));
    U&&U.members.push({
      kind:"position",instrumentId:h.id,lotId:w,quantity:B.text(),nativeCurrency:U.currency,weight:C[U.currency].text()
    })
  }
  return JSON.stringify(k)!==I
}