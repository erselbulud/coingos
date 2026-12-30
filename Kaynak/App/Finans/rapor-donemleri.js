function coingosExpenseCategory(event){return ["loan-open","loan-pay","loan-manual-pay","loan-early","card-manual-pay"].includes(event.type)?"financing-cost":event.category||"other"}
function Ps(d){
  const g=new Map(d.archive.map(y=>[y.id,y]));
  for(const y of d.events)g.set(y.id,y);
  const k=b.default.sorted([...g.values()].filter(y=>!y.voided&&!y.openingReference)),I=[];
  for(const y of k){
    if(!y.rate)continue;
    let h=null,m="",D=coingosExpenseCategory(y);
    if(y.type==="income"&&(m="income",h=b.default.pair(y.amount,y.currency,y.rate)),y.type==="expense"&&(m="expense",h=b.default.pair(y.amount,y.currency,y.rate)),y.type==="refund"){
      const P=g.get(y.relatedId);
      P&&(m="expense",D=coingosExpenseCategory(P),h=b.default.times(b.default.pair(y.amount,y.currency,y.rate),"-1"))
    }
    ["loan-pay","loan-manual-pay","loan-early","card-manual-pay"].includes(y.type)&&(m="expense",D=coingosExpenseCategory(y),h=b.default.pair(b.default.rat(y.interest||"0").add(y.fee||"0"),y.allocationCurrency||y.currency,y.rate),b.default.rat(y.lateInterest||"0").cmp(0)>0&&I.push({
      id:y.id+":late",date:y.date,category:D,kind:"expense",value:b.default.pair(y.lateInterest,y.allocationCurrency||y.currency,y.rate),description:"Gecikme Faizi",event:y
    })),y.type==="loan-open"&&(m="expense",D=coingosExpenseCategory(y),h=b.default.pair(b.default.rat(y.deductions||"0").add(y.insurance||"0"),y.currency,y.rate)),h&&I.push({
      id:y.id,date:y.date,category:D,kind:m,value:h,description:y.combinedCost?"Tahmini Finansman Maliyeti":y.description,statementId:y.statementId,event:y
    })
  }
  return I
}
var Si=(d,g)=>new Date(Date.UTC(Number(d),Number(g),0)).toISOString().slice(0,10);
function uh(d,{
  year:g="all",month:k="all"
}
={}){
  const I=b.default.today(),y=[...d.archive,...d.events].filter(B=>!B.voided&&!B.openingReference&&B.date<=I),h=[...new Set(y.map(B=>B.date.slice(0,4)).concat(d.opening?[d.opening.date.slice(0,4)]:[]))].sort();
  let m=I,D=y.map(B=>B.date).sort()[0]||d.opening?.date||I;
  if(g!=="all"&&(D=g+"-01-01",m=Math.min(Number(g),Number(I.slice(0,4)))===Number(g)&&g<I.slice(0,4)?g+"-12-31":I),k!=="all"){
    const B=String(k).padStart(2,"0");
    if(g!=="all")D=g+"-"+B+"-01",m=Si(g,k);
    else{
      const C=h.filter(x=>x+"-"+B+"-01"<=I);
      C.length&&(D=C[0]+"-"+B+"-01",m=Si(C.at(-1),k))
    }
  }
  return m>I&&(m=I),{
    year:g,month:k,start:D,end:m,years:h,matches:B=>(g==="all"||B.slice(0,4)===String(g))&&(k==="all"||Number(B.slice(5,7))===Number(k))&&B<=I,caption:[g==="all"?"All Time":g,k==="all"?"All Months":["January","February","March","April","May","June","July","August","September","October","November","December"][Number(k)-1]].join(" · ")
  }
}
function dh(d){
  let g=-1;
  const k=new Map;
  return function(y){
    const h=d();
    h.revision!==g&&(k.clear(),g=h.revision);
    const m=uh(h.finance,y),D=JSON.stringify([m.year,m.month]);
    if(k.has(D))return k.get(D);
    const P=b.default.report(h.finance,m.start,m.end),B=Ps(h.finance).filter(O=>m.matches(O.date)),C=O=>B.filter(w=>w.kind===O).reduce((w,V)=>b.default.plus(w,V.value),b.default.nil()),x={};
    for(const O of B.filter(w=>w.kind==="expense"))x[O.category]=b.default.plus(x[O.category]||b.default.nil(),O.value);
    const E=[...(P.state.sales||[]).filter(O=>O.instrumentId),...P.archiveSales||[]].filter(O=>m.matches(O.date)).reduce((O,w)=>b.default.plus(O,w.realized),b.default.nil());
    if(m.year==="all"&&m.month!=="all"){
      const O=m.years.filter(w=>w+"-"+String(m.month).padStart(2,"0")+"-01"<=b.default.today()).map(w=>b.default.report(h.finance,w+"-"+String(m.month).padStart(2,"0")+"-01",Si(w,m.month)>b.default.today()?b.default.today():Si(w,m.month)));
      P.investmentResult=O.length&&O.every(w=>w.investmentResult)?O.reduce((w,V)=>b.default.plus(w,V.investmentResult),b.default.nil()):null,P.bridge=O.length&&O.every(w=>w.bridge)?Object.fromEntries(Object.keys(O[0].bridge).map(w=>[w,O.reduce((V,U)=>b.default.plus(V,U.bridge[w]),b.default.nil())])):null
    }
    const S={
      ...P,...m,flows:B,income:C("income"),expense:C("expense"),categories:x,realized:E
    };
    return k.set(D,S),S
  }
}