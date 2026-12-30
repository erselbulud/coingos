function qu(d,g,k,I=""){
  const y=d.cards.find(x=>x.id===g);
  if(!y?.cutDay)return[];
  const h=new Map,m=[...d.archive,...d.events].filter(x=>!x.voided&&x.date<=k),D=x=>Ms(x,y.cutDay),P=(x,E,S)=>{
    if(!x)return;
    const O=h.get(x)||{
      id:x,total:b.default.rat("0"),paid:b.default.rat("0")
    };
    O[E]=O[E].add(S),h.set(x,O)
  };
  for(const x of m){
    if(x.type==="expense"&&x.cardId===g&&P(x.cardPeriod||D(x.date),"total",b.default.pair(x.amount,x.currency,x.rate).TRY),x.type==="refund"){
      const O=m.find(w=>w.id===x.relatedId);
      O?.cardId===g&&P(O.cardPeriod||D(O.date),"total",b.default.pair(x.amount,x.currency,x.rate).TRY.mul(-1))
    }
    const E=d.statements.find(O=>O.id===x.statementId&&O.cardId===g),S=E?Ai(Number(E.period.slice(0,4)),Number(E.period.slice(5)),Number(y.cutDay)):"";
    x.type==="card-manual-pay"&&x.cardId===g&&x.id!==I&&P(x.cardPeriod||S||os(x.date,y.cutDay),"paid",b.default.pair(x.principal,x.principalCurrency||x.currency,x.rate).TRY),x.type==="card-pay"&&E&&P(S,"paid",b.default.pair(x.amount,x.currency,x.rate).TRY)
  }
  const B=b.default.sorted(m.filter(x=>x.type==="card-balance"&&x.cardId===g)).at(-1);
  if(B){
    const x=B.cardPeriod||os(y.due,y.cutDay),E=h.get(x)||{
      id:x,total:b.default.rat("0"),paid:b.default.rat("0")
    },S=m.filter(w=>w.type==="expense"&&w.cardId===g&&(w.cardPeriod||D(w.date))===x&&w.date<=B.date).reduce((w,V)=>w.add(b.default.pair(V.amount,V.currency,V.rate).TRY),b.default.rat("0")),O=b.default.pair(B.amount,B.currency,B.rate).TRY;
    O.cmp(S)>0&&(E.total=E.total.add(O.sub(S))),h.set(x,E)
  }
  const C=D(k);
  if(C){
    let[x,E]=C.split("-").map(Number);
    for(let S=0;
    S<2;
    S++){
      const O=Ai(x,E,Number(y.cutDay));
      h.has(O)||h.set(O,{
        id:O,total:b.default.rat("0"),paid:b.default.rat("0")
      }),E--,E<1&&(x--,E=12)
    }
  }
  return[...h.values()].map(x=>({
    ...x,remaining:x.total.sub(x.paid)
  })).sort((x,E)=>x.id.localeCompare(E.id))
}
function Ku(d,g=""){
  const k=[new Option("Nakit","")];
  for(const I of d.cards){
    const y=new Option(I.name,"card:"+I.id);
    y.dataset.i18nUser="",k.push(y)
  }
  if(g){
    const I=d.statements.find(h=>h.id===g),y=d.cards.find(h=>h.id===I?.cardId);
    if(I){
      const h=globalThis.CoingosI18n?.t("eski ekstre")||"eski ekstre",m=new Option((y?.name||"Kart")+" · "+I.period.split("-").reverse().join(".")+" ("+h+")",I.id);
      m.dataset.i18nUser="",k.push(m)
    }
  }
  return k
}
function Yu(d,g,k,I){
  if(g?.startsWith("card:")){
    d.cardId=g.slice(5),delete d.statementId;
    const y=k?.cards.find(h=>h.id===d.cardId);
    d.cardPeriod=I?.cardId===d.cardId&&I?.date===d.date&&I?.cardPeriod?I.cardPeriod:Ms(d.date,y?.cutDay)||""
  }else g?(d.statementId=g,delete d.cardId,delete d.cardPeriod):(delete d.cardId,delete d.statementId,delete d.cardPeriod);
  return d
}