function mh(d){
  const g=d.document,k=g.getElementById("tradeForm"),I=g.getElementById("tradeAsset");
  if(!k||!I)return;
  const y=(ye,Ce)=>globalThis.CoingosI18n?.t(ye)||ye,h=[["bist","BIST 100"],["nasdaq","Nasdaq-100"],["sp","S&P 500"],["fund","Yatırım fonları"],["metal","Değerli madenler"],["fx","Döviz"],["other","Diğer yatırımlar"]],m=ye=>{
    const Ce=ye.symbol.toUpperCase(),q=ye.provider?.kind||"",_=(ye.type||"").toLocaleLowerCase("tr-TR");
    return Ce==="XAU"||Ce==="XAU-GRAM"||/^XAG|^XPT|^XPD/.test(Ce)||_.includes("maden")||_.includes("altın")||_.includes("gümüş")?"metal":q==="tefas"||Ce==="FON"||_.includes("fon")?"fund":Ce==="USD"||q==="frankfurter"&&ye.provider?.baseId!=="XAU"||_.includes("döviz")?"fx":Ce==="THYAO"||ye.provider?.baseId?.endsWith(".IS")||_.includes("bist")?"bist":(Ce==="SPY"||q==="yahoo"||_.includes("etf")||_.includes("yabancı"),"other")
  },D=g.createElement("label");
  D.className="tx-field rules-investment-category",D.append(g.createTextNode(y("Varlık Grubu","Asset group")));
  const P=g.createElement("select");
  P.className="dropdown-control",P.id="tradeAssetGroup";
  for(const[ye,Ce]of h)P.add(new Option(y(Ce,Ce),ye));
  D.append(P);
  const B=g.createElement("label");
  B.className="tx-field rules-investment-detail",B.append(g.createTextNode(y("Varlık","Asset")));
  const C=g.createElement("select");
  C.className="dropdown-control",C.id="tradeAssetDetail",C.dataset.rulesSearch="true",C.dataset.rulesCreateOption="true",C.dataset.rulesSearchPlaceholder="Varlık adı veya kodu ara",B.append(C),I.closest("label").replaceWith(D,B),I.hidden=!0,I.setAttribute("aria-hidden","true"),k.append(I);
  const x=k.querySelector("[data-rules-field=providerCode]"),E=k.querySelector("[data-rules-field=providerKind]"),S=new Map;
  for(const[ye,Ce]of Object.entries(hh))S.set(ye,Ce.map(([q,_])=>({
    symbol:q,name:_,provider:{
      kind:"yahoo",baseId:ye==="bist"?q+".IS":q.replace(".","-")
    }
  })));
  S.set("fx",[{
    symbol:"EUR",name:"Euro",provider:{
      kind:"frankfurter",baseId:"EUR"
    }
  }]),S.set("fund",[["TCD","Tacirler Portföy Değişken Fon"],["MAC","Marmara Capital Portföy Hisse Senedi Fonu"],["AFT","Ak Portföy Yeni Teknolojiler Yabancı Hisse Senedi Fonu"]].map(([ye,Ce])=>({
    symbol:ye,name:Ce,provider:{
      kind:"tefas",baseId:ye
    }
  })));
  function O(){
    return d.portfolioConfig.assets.filter(ye=>ye.symbol!=="__new")
  }
  function w(ye){
    const Ce=[...S].filter(([,_])=>_.some(j=>j.symbol===ye.symbol)).map(([_])=>_);
    if(Ce.length)return Ce;
    const q=m(ye);
    return[q==="bist"?"other":q]
  }
  let V=[];
  function U(ye=I.value){
    const Ce=O().filter(_=>w(_).includes(P.value)&&(_.symbol!=="FON"||_.instrumentId)),q=new Map((S.get(P.value)||[]).map(_=>[_.symbol,_]));
    for(const _ of Ce)q.has(_.symbol)||q.set(_.symbol,_);
    V=[...q.values()].sort((_,j)=>_.symbol.localeCompare(j.symbol)),C.replaceChildren(new Option(y("Varlık seç","Select asset"),""),...V.map(_=>new Option(_.symbol+" · "+(_.symbol==="XAU"?y("Altın · Ons","Gold · Troy ounce"):_.name),_.symbol)),new Option(y("Yeni varlık ekle","Add new asset"),"__new")),C.value=V.some(_=>_.symbol===ye)?ye:"",ve()
  }
  function se(){
    const ye=V.find(q=>q.symbol===C.value);
    if(!ye)return;
    const Ce=O().find(q=>q.symbol===ye.symbol);
    Ce?!Ce.provider&&ye.provider&&(Ce.provider=ye.provider):d.portfolioConfig.assets.push({
      ...ye,type:"Finansal Yatırım",color:"#987CFA",avatar:ye.symbol.slice(0,2),quote:0
    }),[...I.options].some(q=>q.value===ye.symbol)||I.add(new Option(ye.name,ye.symbol))
  }
  function ve(){
    se();
    const ye=C.value==="__new",Ce=C.dataset.rulesNewQuery||"";
    delete C.dataset.rulesNewQuery,x.closest("label").hidden=!ye,E.value=ye?{
      bist:"yahoo",nasdaq:"yahoo",sp:"yahoo",fund:"tefas",metal:"gold-ons",fx:"currency",other:"manual"
    }
    [P.value]:"auto",I.value=C.value,I.dispatchEvent(new Event("change",{
      bubbles:!0
    })),ye&&Ce&&(x.value=Ce)
  }
  for(const ye of["tradeDate","tradeSide"])g.getElementById(ye).closest("label").classList.add("rules-trade-first");
  g.getElementById("tradePreview").classList.add("rules-trade-output");
  const $=k.querySelector("[data-rules-field=nativeCurrency]").closest("label");
  B.after($);
  const re=g.getElementById("tradeFee").closest("label");
  re.classList.remove("tx-field-wide"),re.querySelector("small")?.remove();
  const Ee=g.getElementById("tradePreview").parentElement;
  Ee.classList.add("rules-trade-total"),Ee.setAttribute("aria-live","polite"),P.onchange=()=>U(""),C.onchange=ve;
  function Se(){
    const ye=O().find(Ce=>Ce.symbol===I.value);
    P.value=ye?w(ye)[0]:"bist",U(I.value)
  }
  return g.getElementById("addTrade")?.addEventListener("click",()=>queueMicrotask(Se)),k.addEventListener("reset",()=>queueMicrotask(Se)),Se(),{
    sync:Se,group:P,detail:C
  }
}