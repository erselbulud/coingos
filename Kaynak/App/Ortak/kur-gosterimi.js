var Rh='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h14l3 9H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',us=[["Bitcoin","BTC","₿"],["ABD doları","USD","$"],["Gram altın","gold",Rh]],Ju=d=>globalThis.CoingosI18n?.t(d)||d;
function Yl(d,g,k){
  const I=b.default.fxAt(d,g),y=[[],[]],h=b.default.quote(d,"market:BTC-USD",g);
  h&&b.default.rat(h.value).cmp(0)>0&&y[0].push({
    ...h,value:b.default.rat(h.value)
  });
  for(const B of d.instruments){
    const C=B.kind==="crypto"&&B.symbol==="BTC",x=B.kind==="investment"&&(B.provider?.baseId==="XAU"||["XAU","XAU-GRAM"].includes(B.symbol));
    if(!C&&!x)continue;
    const E=b.default.quote(d,B.id,g);
    if(!E||C&&b.default.rat(E.value).cmp(0)<=0||!["USD","TRY"].includes(E.currency))continue;
    const S=B.provider?.unit==="gram"||!B.provider?.unit&&B.symbol==="XAU-GRAM";
    y[C?0:1].push({
      ...E,value:x&&!S?b.default.rat(E.value).div("31.1034768"):b.default.rat(E.value)
    })
  }
  const m=B=>B.sort((C,x)=>x.date.localeCompare(C.date)||(x.recordedAt||0)-(C.recordedAt||0))[0],D=B=>B?B.currency===k?B:!I||b.default.rat(I.value).cmp(0)<=0?null:{
    ...B,value:k==="TRY"?B.value.mul(I.value):B.value.div(I.value)
  }:null,P=I?{
    ...I,value:b.default.rat(I.value)
  }:null;
  return[D(m(y[0])),P,D(m(y[1]))]
}
function Wu(d,g,k){
  const I=d.document.getElementById("dashboardYear")?.closest(".dashboard-filters");
  if(!I)return;
  let y=I.querySelector(".rules-market-quotes");
  y||(y=document.createElement("div"),y.className="rules-market-quotes",us.forEach(([,B,C])=>{
    const x=document.createElement("span");
    x.className="rules-market-quote";
    const E=document.createElement("span");
    E.className="rules-market-icon rules-market-"+B,E.setAttribute("aria-hidden","true"),E.innerHTML=C;
    const S=document.createElement("span");
    x.append(E,S),y.append(x)
  }),I.prepend(y));
  const h=Yl(g,b.default.today(),k),m=globalThis.CoingosI18n?.language==="en"?"en-US":"tr-TR",D=new Intl.NumberFormat(m,k==="USD"?{
    style:"currency",currency:k,maximumFractionDigits:0,minimumFractionDigits:0
  }:{
    maximumFractionDigits:0
  }),P=new Intl.NumberFormat(m,{
    minimumFractionDigits:2,maximumFractionDigits:2
  });
  h.forEach((B,C)=>{
    const x=y.children[C],E=B?(C===1?P:D).format(Number(B.value.text())):"—";
    x.lastElementChild.textContent=E;
    const S=Ju(us[C][0])+" ("+(C===1?"USD/TRY":k)+") · "+(B?E:Ju("Kayıtlı fiyat yok"))+(B?.date?" · "+B.date.split("-").reverse().join("."):"");
    x.title=S,x.setAttribute("aria-label",S),x.setAttribute("role","img")
  })
}