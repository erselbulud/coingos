var rd=d=>Number(d instanceof b.default.R?d.text():d||0);
function nd(d,{
  format:g,pair:k
}){
  const I=()=>globalThis.CoingosCurrency.state().currency,y=(B,C,x)=>{
    const E=B.document.getElementById(C);
    E&&(E.textContent=x)
  },h=(B,C)=>{
    if(!B)return;
    let x=[...B.childNodes].find(E=>E.nodeType===3);
    x||(x=document.createTextNode(""),B.prepend(x)),x.textContent=C
  },m=(B,C,x)=>{
    const E=b.default.fxAt(d.peek().finance,x);
    return C===I()?g(B):E?k(b.default.pair(B,C,E.value)):"—"
  };
  function D(B){
    const C=d.peek(),x=globalThis.PortfolioCore.calculate(C.legacy.investments.trades,B.portfolioConfig.assets),E=new Map(x.map(ye=>[ye.symbol,ye])),S=d.valued(),O=b.default.fxAt(C.finance,b.default.today()),w=ye=>m(Dt(ye),"USD",b.default.today()),V=ye=>x.reduce((Ce,q)=>Ce.add(Dt(q[ye])),b.default.rat("0")),U=x.some(ye=>ye.quantity>0&&ye.provisional),se=new Map((S.available&&!S.missingFx?S.positions:[]).filter(ye=>C.finance.instruments.find(Ce=>Ce.id===ye.id)?.kind==="investment").map(ye=>[C.finance.instruments.find(Ce=>Ce.id===ye.id).symbol,ye])),ve=ye=>[...se.values()].reduce((Ce,q)=>Ce.add(q[ye][I()]),b.default.rat("0")),$=Object.entries(S.groupValues||{}).filter(([ye])=>!["crypto","property","movable"].includes(ye)).reduce((ye,[,Ce])=>ye.add(Ce[I()]),b.default.rat("0")),re=$.cmp(0)>0;
    y(B,"portfolioValue",S.available&&!S.missingFx?g(ve("value").add($)):m(V("value"),"USD",b.default.today())),y(B,"portfolioCost",re?"—":se.size?g(ve("cost")):m(V("cost"),"USD",b.default.today())),y(B,"portfolioPnl",U||re||[...se.values()].some(ye=>ye.groupAllocated)?"—":se.size?g(ve("value").sub(ve("cost"))):m(V("value").sub(V("cost")),"USD",b.default.today()));
    const Ee=B.stage.querySelector(".portfolio-overview .portfolio-chip");
    Ee&&(Ee.textContent=(I()==="TRY"?"TL":"USD")+" bazında"),y(B,"quoteHeading","KAYITLI BİRİM FİYAT"),y(B,"quoteCaption","Son geçerli fiyat; bulunamazsa maliyet yedeği.");
    const Se=B.document.getElementById("portfolioValue")?.parentElement.querySelector(".stat-note");
    Se&&(Se.textContent=S.manualGroupValue?"Başlangıç toplamlarıyla değerleme.":U?"Fiyatı olmayan varlıklarda maliyet yedeği kullanılıyor.":"Son geçerli fiyatlarla değerleme");
    for(const ye of B.document.getElementById("holdingsRows").rows){
      const Ce=E.get(ye.dataset.rulesSymbol);
      if(!Ce)continue;
      ye.cells[1].textContent=new Intl.NumberFormat("tr-TR",{
        maximumFractionDigits:8
      }).format(Ce.quantity/1e8);
      const q=se.get(Ce.symbol),_=q?.quantity;
      for(const[H,oe]of[[2,"average"],[3,"quote"],[4,"value"]])h(ye.cells[H],q?.groupAllocated&&oe!=="average"?"—":q?g(oe==="value"?q.value[I()]:_.cmp(0)>0?(oe==="average"?q.cost[I()]:q.value[I()]).div(_):"0"):w(Ce[oe]));
      const j=q?q.value[I()].sub(q.cost[I()]):b.default.rat(Dt(Ce.value-Ce.cost));
      h(ye.cells[5],Ce.provisional||q?.groupAllocated?"—":q?g(j):w(Ce.value-Ce.cost)),ye.cells[5].classList.toggle("portfolio-positive",!Ce.provisional&&j.cmp(0)>0),ye.cells[5].classList.toggle("portfolio-negative",!Ce.provisional&&j.cmp(0)<0),Ce.provisional&&(ye.cells[3].title="Piyasa fiyatı bulunamadı; geçici maliyet yedeği.")
    }
    for(const ye of B.document.getElementById("tradeRows").rows){
      const Ce=C.legacy.investments.trades.find(oe=>oe.id===ye.dataset.rulesTrade);
      if(!Ce)continue;
      const q=b.default.rat(Ce.nativePrice||Dt(Ce.price)),_=b.default.rat(Ce.nativeFee||Dt(Ce.fee)),j=Ce.nativeCurrency||"USD",H=q.mul(Dt(Ce.quantity,1e8)).add(Ce.side==="sell"?b.default.rat("0").sub(_):_);
      h(ye.cells[4],m(q,j,Ce.date)),h(ye.cells[5],m(_,j,Ce.date)),h(ye.cells[6],m(H,j,Ce.date))
    }
    for(const ye of B.document.getElementById("watchList").children){
      const Ce=ye.querySelector(".portfolio-asset>div")?.childNodes[0]?.textContent,q=E.get(Ce?.trim()),_=ye.querySelector(".watch-price");
      q&&_&&(h(_,w(q.quote)),_.querySelector("small").textContent=q.provisional?"Maliyet Yedeği":"Kayıtlı Fiyat")
    }
    if(S.available&&!S.missingFx){
      const ye=[...new Set([C.finance.opening.date,...C.finance.events.filter(_=>_.type==="buy"||_.type==="sell").map(_=>_.date),...C.finance.observations.filter(_=>_.kind==="price").map(_=>_.date),b.default.today()])].filter(_=>_>=C.finance.opening.date&&_<=b.default.today()).sort(),Ce=ye.map(_=>{
        const j=d.valued(_);
        return{
          at:_,value:j.available&&!j.missingFx?rd(j.positions.filter(H=>C.finance.instruments.find(oe=>oe.id===H.id)?.kind==="investment").reduce((H,oe)=>H.add(oe.value[I()]),b.default.rat("0")).add(Object.entries(j.groupValues||{}).filter(([H])=>!["crypto","property","movable"].includes(H)).reduce((H,[,oe])=>H.add(oe[I()]),b.default.rat("0")))):null
        }
      }).filter(_=>_.value!==null),q=Math.max(1,...Ce.map(_=>_.value));
      if(Ce.length){
        const _=Ce.map((j,H)=>(H?"L":"M")+(Ce.length===1?400:800*H/(Ce.length-1))+" "+(145-j.value/q*135)).join(" ");
        B.document.getElementById("portfolioChart").innerHTML='<svg class="portfolio-chart" viewBox="0 0 800 155" preserveAspectRatio="none" role="img" aria-label="Kayıtlı fiyatlarla yatırım değeri"><path d="'+_+'" fill="none" stroke="#b4ff5b" stroke-width="2.3"/></svg>',y(B,"chartCaption","Kayıtlı tarihlerde yatırım değeri · Eksik fiyatlarda maliyet yedeği")
      }
    }
  }
  function P(B){
    const C=d.peek(),x=C.finance,E=d.valued(),S=b.default.today(),O=b.default.fxAt(x,S);
    if(!E.available||E.missingFx)return;
    const w=_=>m(_,"TRY",S),V=C.legacy.balance.assets,U=C.legacy.balance.debts,se=_=>b.default.pair(E.debts[_.id]||"0",E.debtCurrencies[_.id]||"TRY",O.value).TRY,ve=U.filter(_=>_.assetId&&E.assets[_.assetId]&&!E.assets[_.assetId].sold).reduce((_,j)=>_.add(se(j)),b.default.rat("0"));
    for(const[_,j]of Object.entries({
      assetGross:E.assetsTotal,assetLinked:ve,assetEquity:E.assetsTotal.sub(ve),debtTotal:E.debtTotal,aGross:E.assetsTotal,dGross:E.assetsTotal,aDebt:E.debtTotal,dDebt:E.debtTotal,aNet:E.assetsTotal.sub(E.debtTotal),dNet:E.assetsTotal.sub(E.debtTotal)
    }))y(B,_,w(j));
    const $=Object.values(E.cardDebt||{}).reduce((_,j)=>_.add(j),b.default.rat("0"));
    y(B,"debtCardTotal",w($)),y(B,"debtOtherTotal",w(E.debtTotal.sub($)));
    for(const _ of B.document.getElementById("assetRows").rows){
      const j=_.querySelector("[data-edit-asset]")?.dataset.editAsset,H=V.find(G=>G.id===j),oe=E.assets[j];
      if(!H)continue;
      const Fe=U.filter(G=>G.assetId===j).reduce((G,ke)=>G.add(E.debts[ke.id]||"0"),b.default.rat("0"));
      h(_.cells[2],m(Dt(H.purchase),"TRY",H.date)),_.cells[2].querySelector(".balance-sub")?.remove(),h(_.cells[3],oe&&!oe.sold?w(oe.value):"—");
      const J=_.cells[3].querySelector(".balance-sub");
      J&&oe&&(J.textContent="Değerleme: "+(oe.valued||H.valued).split("-").reverse().join(".")),h(_.cells[4],oe&&!oe.sold?w(oe.value):"—"),h(_.cells[5],w(Fe)),h(_.cells[6],oe&&!oe.sold?w(oe.value.sub(Fe)):"—")
    }
    const re=B.document.getElementById("assetSplit");
    if(re)for(const[_,j]of["property","movable"].entries()){
      const H=V.filter(Fe=>Fe.kind===j&&E.assets[Fe.id]&&!E.assets[Fe.id].sold).reduce((Fe,J)=>Fe.add(E.assets[J.id].value),b.default.rat("0")),oe=re.children[_];
      oe&&(oe.querySelector(".balance-split-line>span:last-child").textContent=w(H),oe.querySelector(".balance-small-progress>span").style.setProperty("--width",(E.assetsTotal.cmp(0)>0?rd(H.div(E.assetsTotal).mul(100)):0)+"%"))
    }
    let Ee=b.default.rat("0");
    for(const _ of B.document.getElementById("debtRows").rows){
      const j=_.querySelector("[data-edit-debt]")?.dataset.editDebt,H=U.find(ke=>ke.id===j);
      if(!H)continue;
      if(E.debts[j]===void 0&&E.cardDebt[H.cardId||j]===void 0){
        for(const ke of[3,4,5])h(_.cells[ke],"—");
        _.title="Bu borcun başlangıç bakiyesi doğrulanamadı. Başlangıç Durumu kayıtlarını kontrol edin.";
        continue
      }
      const oe=E.debts[j]||E.cardDebt[H.cardId||j]||b.default.rat("0"),Fe=E.loanPlans[j],J=Fe?.rows.find(ke=>!Fe.paid.includes(ke.id)),G=J?b.default.rat(J.total):oe.cmp(0)>0?b.default.rat(Dt(H.monthly)):b.default.rat("0");
      Ee=Ee.add(b.default.pair(G,H.nativeCurrency||"TRY",O.value).TRY);
      for(const[ke,Ne,_e]of[[2,b.default.rat(H.nativeInitial||Dt(H.initial)),H.date||H.valued],[3,b.default.rat(H.nativeInitial||Dt(H.initial)).sub(oe),S],[4,oe,S],[5,oe,S],[6,G,S]])h(_.cells[ke],m(Ne,H.nativeCurrency||"TRY",_e));
      for(const ke of[3,4,5])_.cells[ke].title=Fe?.estimated&&oe.cmp(0)>0?"Tahmini Anapara":""
    }
    y(B,"debtMonthly",w(Ee));
    for(const _ of B.document.getElementById("debtTimeline")?.children||[]){
      const j=_.querySelector("strong")?.textContent,H=U.find(G=>G.name===j);
      if(!H)continue;
      const oe=E.loanPlans[H.id],Fe=oe?.rows.find(G=>!oe.paid.includes(G.id)),J=_.querySelector("span");
      J&&(J.textContent=m(Fe?b.default.rat(Fe.total):b.default.rat(Dt(H.monthly)),H.nativeCurrency||"TRY",S))
    }
    const Se=B.document.getElementById("paymentMonth").value,ye=B.document.getElementById("paymentDebtFilter").value,Ce=C.legacy.balance.payments.filter(_=>d.periods.matches(_.date)&&(ye==="all"||_.debtId===ye)).map((_,j)=>({
      ..._,index:j
    })).sort((_,j)=>j.date.localeCompare(_.date)||j.index-_.index),q={
      paymentCash:b.default.nil(),paymentCashUsd:b.default.nil(),paymentPrincipalTotal:b.default.nil(),paymentExpense:b.default.nil()
    };
    for(const[_,j]of[...B.document.getElementById("paymentRows").rows].entries()){
      const H=Ce[_];
      if(!H)continue;
      const oe=H.historicalRate||Dt(H.rate,1e6),Fe=G=>b.default.pair(G==="total"?H.nativeAmount||Dt(H.total):G==="principal"?H.nativePrincipal||Dt(H.principal):Dt(H[G]),G==="principal"?H.principalCurrency||"TRY":H.allocationCurrency||H.nativeCurrency||"TRY",oe),J=b.default.plus(b.default.plus(Fe("interest"),Fe("fees")),b.default.pair(H.lateInterest||"0",H.allocationCurrency||H.nativeCurrency||"TRY",oe));
      for(const[G,ke]of[[1,Fe("total")],[2,Fe("principal")],[3,J],[4,Fe("total")]])h(j.cells[G],k(ke));
      H.voided||(q.paymentCash=b.default.plus(q.paymentCash,Fe("total")),q.paymentCashUsd=q.paymentCash,q.paymentPrincipalTotal=b.default.plus(q.paymentPrincipalTotal,Fe("principal")),q.paymentExpense=b.default.plus(q.paymentExpense,J))
    }
    for(const[_,j]of Object.entries(q))y(B,_,k(j))
  }
  return{
    refresh(B){
      B.file==="Finance-Investments.html"&&D(B),B.file==="Finance-Assets.html"&&P(B)
    }
  }
}