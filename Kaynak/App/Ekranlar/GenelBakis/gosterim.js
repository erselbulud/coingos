var Rr=d=>String(d??"").replace(/[&<>"']/g,g=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
})[g]),$a=d=>Number(d instanceof b.default.R?d.text():d||0);
function Ql(d,{
  format:g,pair:k
}){
  const I=nd(d,{
    format:g,pair:k
  }),y=dh(d.peek),h=()=>globalThis.CoingosCurrency?.state().currency||"USD",m=$=>k($),D=$=>$.split("-").reverse().join("."),P=$=>$===null?"—":"%"+Math.trunc(Math.abs($)),B=$=>{
    if($===null)return"—";
    const[re,Ee]=$.text().split(".");
    return(h()==="TRY"?"₺":"$")+re.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(Ee?","+Ee:"")
  },C=($,re)=>{
    if(!$)return;
    const Ee=[...$.childNodes].find(Se=>Se.nodeType===3);
    Ee?Ee.nodeValue=re:$.prepend(document.createTextNode(re))
  },x=($,re,Ee)=>{
    const Se=$.document.getElementById(re);
    Se&&(Se.textContent=Ee)
  },E=($,re)=>{
    $&&($.classList.toggle("portfolio-positive",re!==null&&re>0),$.classList.toggle("portfolio-negative",re!==null&&re<0))
  };
  function S($){
    return{
      year:($.document.getElementById("dashboardYear")||$.document.getElementById("incomeYear")||$.document.getElementById("expenseYear"))?.value||"all",month:($.document.getElementById("dashboardMonth")||$.document.getElementById("incomeMonth")||$.document.getElementById("expenseMonth"))?.value||"all"
    }
  }
  function O($){
    const re=$.document.getElementById("dashboardYear")||$.document.getElementById("incomeYear")||$.document.getElementById("expenseYear");
    if(!re)return;
    const Ee=d.peek().finance,Se=$.file,ye=Se==="Finance-Income.html"?"income":Se==="Finance-Transactions.html"?"expense":null,Ce=[...new Set([...d.years("dashboard"),...re.value&&re.value!=="all"?[re.value]:[],b.default.today().slice(0,4)])].sort(),q=Ce.join(",");
    if(re.dataset.rulesYears===q)return;
    const _=re.value;
    re.replaceChildren(new Option("All Time","all"));
    for(const j of Ce)re.add(new Option(j,j));
    re.value=Ce.includes(_)?_:"all",re.dataset.rulesYears=q
  }
  function w($){
    const re=$.document.getElementById("cashChart");
    if(!re)return;
    const Ee=$.document.getElementById("cashPeriod").value,Se=$.stage.querySelector(".tab.active")?.dataset.type==="income"?"income":"expense",ye=S($).year,Ce=Ps(d.peek().finance).filter(we=>we.date<=b.default.today()&&(ye==="all"||we.date.slice(0,4)===ye)),q=new Map;
    if(ye!=="all")if(Ee==="Month")for(let we=1;
    we<=12;
    we++)q.set(ye+"-"+String(we).padStart(2,"0"),0);
    else if(Ee==="Year")q.set(ye,0);
    else{
      const we=new Date(ye+"-01-01T12:00:00Z");
      for(we.setUTCDate(we.getUTCDate()-(we.getUTCDay()+6)%7);
      we.toISOString().slice(0,4)<=ye;
      )q.set(we.toISOString().slice(0,10),0),we.setUTCDate(we.getUTCDate()+7)
    }
    re.setAttribute("aria-label","Cash Flow Overview · "+(ye==="all"?"All Time":ye)+" · "+Ee);
    for(const we of Ce){
      if(we.kind!==Se)continue;
      let et=we.date;
      if(Ee==="Year")et=et.slice(0,4);
      else if(Ee==="Month")et=et.slice(0,7);
      else{
        const yt=new Date(et+"T12:00:00Z");
        yt.setUTCDate(yt.getUTCDate()-(yt.getUTCDay()+6)%7),et=yt.toISOString().slice(0,10)
      }
      q.set(et,(q.get(et)||0)+$a(we.value[h()]))
    }
    const _=[...q].sort(([we],[et])=>we.localeCompare(et)),j=Oh(_.map(([,we])=>we)),H=j.top-j.bottom,oe=j.ticks.map(we=>g(b.default.rat(we))),Fe=Math.max(48,Math.min(130,Math.ceil(Math.max(...oe.map(we=>we.length*5.3))+8))),J=Fe+8,G=(582-J)/(_.length||1),ke=we=>21+(j.top-we)/H*175,Ne=ke(0);
    let _e='<defs><linearGradient id="rulesBars" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4ff5b" stop-opacity=".45"/><stop offset="1" stop-color="#b4ff5b" stop-opacity="0"/></linearGradient></defs>';
    for(let we=j.ticks.length-1;
    we>=0;
    we--)_e+='<text x="'+Fe+'" y="'+(ke(j.ticks[we])+4)+'" fill="#a4aaae" stroke="none" text-anchor="end" font-size="9">'+Rr(oe[we])+"</text>";
    _.forEach(([we,et],yt)=>{
      const ct=Math.abs(ke(et)-Ne),Bt=J+yt*G,M=Math.min(ke(et),Ne),ht=Math.max(1,G-2),Re=et<0?"#ff686b":"#b4ff5b";
      _e+='<rect x="'+Bt+'" y="'+M+'" width="'+ht+'" height="'+ct+'" fill="'+(et<0?Re:"url(#rulesBars)")+'" stroke="none"><title>'+Rr(we.split("-").reverse().join("."))+" · "+Rr(g(b.default.rat(et.toFixed(12))))+'</title></rect><path d="M'+Bt+" "+ke(et)+"h"+ht+'" stroke="'+Re+'"/>',yt%Math.max(1,Math.ceil(_.length/8))===0&&(_e+='<text x="'+(Bt+G/2)+'" y="220" fill="#a4aaae" stroke="none" text-anchor="middle" font-size="9">'+Rr(we.split("-").reverse().join("."))+"</text>")
    }),_.length||(_e+='<text x="310" y="110" fill="#a4aaae" stroke="none" text-anchor="middle" font-size="12">Bu dönemde kayıt yok.</text>'),re.innerHTML=_e
  }
  function V($){
    O($),Wu($,d.peek().finance,h());
    const re=y(S($)),Ee=re.state,Se=Ee.available&&!Ee.missingFx,ye=Fh(d.peek(),re.matches),Ce=$.stage.querySelectorAll("main>.stats:first-of-type .stat"),q=["Net Worth",re.year!=="all"&&re.month!=="all"?"Monthly Income":re.year!=="all"?"Annual Income":"Income","Total Dept","Yatırım tutarı"],_=[Se?m(Ee.net):"—",m(re.income),Se?g(h()==="TRY"?Ee.debtTotal:Ee.debtTotal.div(Ee.fx.value)):"—",ye.missingRate?"—":m(ye.total)];
    for(let De=0;
    De<4;
    De++)Ce[De]&&(Ce[De].querySelector(".stat-label").textContent=q[De],Ce[De].querySelector(".stat-value").textContent=_[De],Ce[De].querySelector(".stat-note").textContent=De===1?re.caption:De===3?ye.missingRate?"Alış tarihindeki kur bekleniyor.":re.caption+" · Alış tarihine göre":Ee.available?Ee.missingFx?"Rapor kuru bekleniyor.":De===0?"Nakit + yatırımlar + varlıklar − borçlar":"Dönem sonu kalan borç":"Başlangıç durumu henüz hazırlanmadı.");
    const j=re.year==="all"?b.default.today().slice(0,4):re.year,H=y({
      year:j,month:"all"
    }),oe=new Set(ju.filter(([,,De])=>De).map(([De])=>De)),Fe=re.flows.filter(De=>De.kind==="income"&&oe.has(De.category)).reduce((De,rt)=>b.default.plus(De,rt.value),b.default.nil());
    $.incomeCycleData=[{
      title:q[1],value:_[1],note:re.caption
    },{
      title:"Aylık Ortalama Gelir",value:m({
        TRY:H.income.TRY.div("12"),USD:H.income.USD.div("12")
      }),notePrefix:j,noteKey:"Yıllık toplam ÷ 12"
    },{
      title:"Pasif Gelir",value:m(Fe),note:re.caption
    }],Jl($);
    const J=d.peek().legacy.expenses?globalThis.FinanceCore.categories:[];
    let ke=Object.entries(re.categories).map(([De,rt])=>({
      ...J.find(Nt=>Nt.id===De),id:De,value:$a(rt[h()])
    })).sort((De,rt)=>rt.value-De.value);
    if(ke.length>5){
      const De=ke.slice(4);
      ke=[...ke.slice(0,4),{
        id:"other",name:"Diğer",color:"#43C8C4",value:De.reduce((rt,Nt)=>rt+Nt.value,0)
      }]
    }
    const Ne=ke.reduce((De,rt)=>De+Math.max(0,rt.value),0),_e=$.stage.querySelector(".spending-card .legend");
    _e.innerHTML=ke.map(De=>'<div class="legend-row"><span class="legend-name">'+(globalThis.FinanceCore.categoryIcon(J.find(rt=>rt.id===De.id))||'<i class="dot" style="--dot:'+De.color+'"></i>')+Rr(De.name||"Diğer")+"</span><span>"+Rr(g(b.default.rat(De.value.toFixed(12))))+"</span><span>"+(De.value<0?"İade":"("+new Intl.NumberFormat("tr-TR",{
      maximumFractionDigits:1
    }).format(Ne?De.value/Ne*100:0)+"%)")+"</span></div>").join("")||'<p class="dashboard-no-results">Bu dönemde gider yok.</p>';
    const we=$.stage.querySelector(".donut svg"),et=2*Math.PI*98;
    we.replaceChildren();
    let yt=0;
    const ct=ke.filter(De=>De.value>0);
    for(const De of ct.length?ct:[{
      value:1,color:"#343c3b"
    }]){
      const rt=document.createElementNS("http://www.w3.org/2000/svg","circle"),Nt=ct.length?De.value/Ne*et:et;
      for(const[v,Q]of Object.entries({
        cx:120,cy:120,r:98,stroke:De.color,"stroke-width":40,"stroke-linecap":"butt","stroke-dasharray":Nt+" "+et,"stroke-dashoffset":-yt
      }))rt.setAttribute(v,Q);
      we.append(rt),yt+=Nt
    }
    we.setAttribute("aria-label",ke.some(De=>De.value<0)?"Pozitif gider dağılımı; iadeler listede eksi tutarla gösterilir.":"Harcama dağılımı"),$.stage.querySelector(".donut-label strong").textContent=m(re.expense),$.stage.querySelector(".donut-label small").textContent="Toplam Gider",w($);
    const Bt=new Map;
    for(const De of re.flows)Bt.set(De.id,{
      ...De,amount:De.value
    });
    if(Ee.available)for(const De of d.peek().finance.events.filter(rt=>!rt.voided&&re.matches(rt.date)&&!["income","expense","refund","valuation"].includes(rt.type))){
      if(Bt.has(De.id+":late")&&Bt.get(De.id)?.amount.TRY.cmp(0)===0){Bt.delete(De.id);continue}
      if(Bt.has(De.id)&&(Bt.get(De.id).amount.TRY.cmp(0)!==0||!["loan-pay","loan-manual-pay","loan-early"].includes(De.type)))continue;
      const rt=Ee.flows.find(Nt=>Nt.id===De.id);
      rt&&Bt.set(De.id,{
        id:De.id,date:De.date,kind:De.type,category:"other",description:De.description||De.code||De.type,amount:rt.historical
      })
    }
    const M=$.stage.querySelector(".bottom .transactions");
    M.innerHTML=[...Bt.values()].sort((De,rt)=>rt.date.localeCompare(De.date)||rt.id.localeCompare(De.id)).slice(0,5).map(De=>{
      const rt=J.find(Nt=>Nt.id===De.category)||J.at(-1);
      return'<div class="transaction"><span class="brand recent-category-icon" style="background:color-mix(in srgb,'+rt.color+' 16%,#1b2024)">'+globalThis.FinanceCore.categoryIcon(rt)+'</span><div style="min-width:0"><div class="transaction-title" style="overflow:hidden;text-overflow:ellipsis" title="'+Rr(De.description)+'">'+Rr(De.description||rt.name)+'</div><div class="transaction-sub">'+Rr(De.kind==="income"?"Gelir":rt.name)+'</div></div><span class="transaction-date">'+Rr(D(De.date))+'</span><span class="transaction-amount">'+Rr(m(De.amount))+"</span></div>"
    }).join("")||'<p class="dashboard-no-results">Bu dönemde işlem yok.</p>';
    const ht=$.stage.querySelector(".goals");
    ht.classList.add("rules-summary-pair"),ht.replaceChildren();
    for(const[De,rt,Nt]of[["Assets",Se?g(h()==="TRY"?Ee.assetsTotal:Ee.assetsTotal.div(Ee.fx.value)):"—",D(re.end)+" tarihine uygun değerlemeler"],["Cash Balance",Se?g(h()==="TRY"?Ee.cash:Ee.cash.div(Ee.fx.value)):"—",D(re.end)+" · Hesaplanan nakit bakiyesi"]]){
      const v=ql({
        title:De
      });
      v.querySelector(".stat-value").textContent=rt,v.querySelector(".stat-note").textContent=Ee.available?Ee.missingFx?"Rapor kuru bekleniyor.":Nt:"Başlangıç durumu henüz hazırlanmadı.",ht.append(v)
    }
    const Re=new Set(d.peek().finance.instruments.filter(De=>De.kind==="crypto").map(De=>De.id)),He=[...Ee.sales||[],...re.archiveSales||[]].filter(De=>De.instrumentId&&Re.has(De.instrumentId)&&re.matches(De.date)).reduce((De,rt)=>b.default.plus(De,rt.realized),b.default.nil()),ot=[m(re.expense),g((Ee.flows||[]).filter(De=>["loan-pay","loan-manual-pay","loan-early","debt-pay","card-pay"].includes(De.type)&&re.matches(De.date)).reduce((De,rt)=>De.add(rt.historical[h()]),b.default.rat("0"))),Se?g(Ee.positions.filter(De=>d.peek().finance.instruments.find(rt=>rt.id===De.id)?.kind==="investment").reduce((De,rt)=>De.add(rt.value[h()]),b.default.rat("0")).add(Object.entries(Ee.groupValues||{}).filter(([De])=>!["crypto","property","movable"].includes(De)).reduce((De,[,rt])=>De.add(rt[h()]),b.default.rat("0")))):"—",re.archiveIncomplete?"—":m(He)],Ft=["Toplam Gider","Borç Ödemeleri","Yatırımlar","Kripto gerçekleşen kâr/zarar"];
    $.stage.querySelectorAll(".accounts .account").forEach((De,rt)=>{
      De.querySelector(".account-head>span:last-child").textContent=Ft[rt],De.querySelector(".account-icon").innerHTML=Qu[rt];
      const Nt=De.querySelector(".account-value");
      Nt.textContent=ot[rt],E(Nt,rt===3&&!re.archiveIncomplete?$a(He[h()]):null)
    })
  }
  function U($){
    O($);
    const re=y(S($)),Ee=$.file==="Finance-Income.html",Se=Ee?"income":"expense",ye=re.flows.filter(we=>we.kind===Se),Ce=Ee?re.income:re.expense;
    Ee||x($,"totalTry",m(Ce)),x($,"totalUsd",m(Ce));
    const q=$.document.getElementById(Ee?"totalUsd":"totalTry")?.parentElement.querySelector(".stat-note");
    q&&(q.textContent=re.caption+(Ee&&re.year!=="all"&&re.month==="all"?" · Aylık Ortalama: "+m(b.default.times(Ce,b.default.rat("1").div("12"))):""));
    const _=ye.filter(we=>$a(we.value[h()])!==0);
    x($,"transactionCount",String(_.length));
    const j=Ee?d.catalog.income:globalThis.FinanceCore.categories,H=j.map(we=>({
      ...we,value:ye.filter(et=>et.category===we.id).reduce((et,yt)=>b.default.plus(et,yt.value),b.default.nil())
    })),oe=[...H].sort((we,et)=>$a(et.value[h()])-$a(we.value[h()]))[0];
    x($,"topCategory",oe&&$a(oe.value[h()])>0?oe.name:"—");
    const Fe=H.reduce((we,et)=>we+Math.max(0,$a(et.value[h()])),0),J=$.document.getElementById("categoryBreakdown"),G=H.filter(we=>Ee?we.value.TRY.cmp(0)!==0||we.value.USD.cmp(0)!==0:we.value[h()].cmp(0)!==0);
    {
      const we=$.document.getElementById("categoryFilter"),et=we.value,yt=G.map(ct=>ct.id);
      if(JSON.stringify([...we.options].slice(1).map(ct=>ct.value))!==JSON.stringify(yt)){
        for(;
        we.options.length>1;
        )we.remove(1);
        for(const ct of G)we.add(new Option(globalThis.CoingosI18n?.t(ct.name)||ct.name,ct.id));
        we.value=yt.includes(et)?et:"all",et!==we.value&&we.dispatchEvent(new Event("change",{
          bubbles:!0
        }))
      }
    }
    J.innerHTML=G.map(we=>'<div><div class="tx-category-line"><span class="tx-category">'+(globalThis.FinanceCore.categoryIcon(we)||'<i class="dot" style="--dot:'+we.color+'"></i>')+Rr(we.name)+'</span><span class="tx-category-total">'+Rr(m(we.value))+'</span></div><div class="tx-category-track"><div class="tx-category-fill" style="--category:'+we.color+";--share:"+(Fe?Math.max(0,$a(we.value[h()]))/Fe*100:0)+'%"></div></div></div>').join("");
    const ke=d.peek().legacy[Ee?"income":"expenses"].records,Ne=[],_e=new Map(Ps(d.peek().finance).map(we=>[we.id,we]));
    for(const we of $.document.getElementById("transactionRows").rows){
      const et=we.querySelector("[data-edit]")?.dataset.edit,yt=ke.find(M=>M.id===et),ct=_e.get(we.dataset.rulesFlow||(Ee?"income:":"expenses:")+yt?.id),Bt=ct?.value;
      Bt&&(Ne.push(Bt),C(we.cells[3],m(Bt)),C(we.cells[5],m(Bt)))
    }
    x($,"filteredTotal","Listelenen Toplam: "+m(Ne.reduce((we,et)=>b.default.plus(we,et),b.default.nil())))
  }
  function se($){
    const re=d.peek(),Ee=d.valued(),Se=re.legacy.cryptoBook,ye=new Map((Ee.positions||[]).filter(Re=>d.peek().finance.instruments.find(He=>He.id===Re.id)?.kind==="crypto").map(Re=>[Re.id,Re]));
    let Ce=b.default.nil(),q=b.default.nil(),_=0,j=!1;
    const H=new Map;
    for(const Re of Se.lots.filter(He=>He.status==="open")){
      const He=ye.get(Re.instrumentId||"crypto:"+Re.symbol),ot=He?.lots?.[Re.id];
      if(!He||!ot||He.quantity.cmp(0)===0||ot.quantity.cmp(0)===0)continue;
      const Ft=ot.quantity.div(He.quantity),De=b.default.times(He.cost,Ft),rt=b.default.times(He.value,Ft);
      Ce=b.default.plus(Ce,De),q=b.default.plus(q,rt),_++,j||=He.kind==="cost";
      const Nt=H.get(Re.basketId)||{
        cost:b.default.nil(),value:b.default.nil(),count:0
      };
      Nt.cost=b.default.plus(Nt.cost,De),Nt.value=b.default.plus(Nt.value,rt),Nt.count++,Nt.groupAllocated||=!!He.groupAllocated,H.set(Re.basketId,Nt)
    }
    const oe=y({
      year:"all",month:"all"
    }),Fe=new Set(re.finance.instruments.filter(Re=>Re.kind==="crypto").map(Re=>Re.id)),J=[...Ee.sales||[],...oe.archiveSales||[]],G=Ee.available&&!oe.archiveIncomplete?J.filter(Re=>Fe.has(Re.instrumentId)).reduce((Re,He)=>b.default.plus(Re,He.realized),b.default.nil()):null,ke=Ee.groupValues?.crypto||b.default.nil(),Ne=ke.USD.cmp(0)>0,_e=Ee.available&&!Ee.missingFx&&!Ne&&!j?b.default.minus(q,Ce):null,we=h(),et=we==="TRY"?b.default.fxAt(re.finance,b.default.today())?.value:null,yt=[_e&&G?b.default.plus(_e,G):null,_e,G];
    function ct(Re){
      const He=Re?.cmp(0)||0;
      return{
        text:Re?g(He<0?Re.mul(-1):Re,we):"—",sign:He
      }
    }
    td($,we,yt.map(Re=>({
      historical:ct(Re?.[we]),current:ct(Re&&et?Re.USD.mul(et):null)
    })),()=>se($));
    const Bt=Re=>we==="TRY"&&$.cryptoCycle.mode==="current"?g(et?Re.USD.mul(et):null,we):m(Re);
    if(!Ee.available||Ee.missingFx)return;
    q=b.default.plus(q,ke),j||=Ne,x($,"cryptoOpenCost",Ne?"—":Bt(Ce)),x($,"cryptoPortfolioValue",m(q)),x($,"cryptoOpenCount",String(_)),$.document.getElementById("cryptoPortfolioValue").parentElement.querySelector(".stat-note").textContent=Ne?"Başlangıç toplamı · Ayrıntılı maliyet kaydı bulunmuyor.":Ee.manualGroupValue?"Başlangıçta girilen toplam piyasa değeri kullanılıyor.":j?"Fiyat bulunmayan kayıtlarda maliyet yedeği kullanılıyor.":"Dönem sonu kayıtlı / son geçerli fiyatlarla değerleme";
    const M=jl(J,new Set(Se.lots.map(Re=>Re.id)));
    for(const Re of $.document.getElementById("cryptoRows").rows){
      const He=Se.lots.find(Ye=>Ye.id===Re.dataset.priceLot);
      if(!He)continue;
      const ot=ye.get(He.instrumentId||"crypto:"+He.symbol),Ft=ot?.lots?.[He.id],De=He.historicalRate||b.default.fxAt(re.finance,He.date)?.value,rt=Ye=>h()==="USD"?b.default.rat(Ye):De?b.default.rat(Ye).mul(De):null,Nt=rt(He.price),v=rt(He.fee);
      Re.cells[5].textContent=B(Nt),Re.cells[8].textContent=B(v),Re.cells[9].textContent=h()==="USD"?g(Dt(He.totalCents)):De?g(b.default.rat(Dt(He.totalCents)).mul(De)):"—";
      const Q=He.status==="open"&&Ft?.quantity.cmp(0)>0,ne=Q?Ft.quantity.div(ot.quantity):b.default.rat("0"),ie=Q?b.default.times(ot.cost,ne):b.default.nil(),ae=Q?b.default.times(ot.value,ne):b.default.nil(),le=Q&&!ot.groupAllocated&&ot.kind!=="cost"&&$a(ie[h()])>0?$a(ae[h()].sub(ie[h()]).div(ie[h()]).mul(100)):null;
      Re.querySelector("[data-current-value]").textContent=Q&&!ot.groupAllocated?m(ae):"—";
      const Be=Re.querySelector("[data-roi]"),Pe=He.status==="closed"?M.get(He.id):null;
      Be.textContent=Pe?m(Pe):P(le),E(Be,Pe?$a(Pe[h()]):le),He.status==="closed"&&(Be.title=Pe?"Gerçekleşen Kâr/Zarar":"Satış kaydı olmadan gerçekleşen kâr/zarar hesaplanamaz."),Re.dataset.sortCost=String(h()==="USD"?He.totalCents:De?$a(b.default.rat(String(He.totalCents)).mul(De)):""),Re.dataset.sortCurrent=Q&&!ot.groupAllocated?String($a(ae[h()])):"",Re.dataset.sortRoi=Pe?String($a(Pe[h()])):le===null?"":String(le);
      const Ke=Re.querySelector("[data-price-warning]");
      if(Ke&&Q){
        const Ye=d.market?.state().prices.has(He.symbol),Lt=!!ot.quote&&ot.quote.source==="Manuel";
        Ke.hidden=!!Ye&&!ot.groupAllocated,Ke.classList.toggle("crypto-price-warning-manual",!!ot.groupAllocated||Lt||ot.kind==="last-known"),Ke.title=ot.groupAllocated?"Başlangıç için toplam piyasa değeri girildi; bu satırın bağımsız güncel değeri henüz belirlenmedi.":ot.kind==="cost"?"Fiyat bulunamadı; geçici olarak maliyet kullanılıyor.":(Lt?"Manuel":"Son geçerli")+" değerleme: "+D(ot.quote?.date||b.default.today()),Ke.setAttribute("aria-label",Ke.title)
      }
    }
    for(const Re of $.document.getElementById("cryptoSaleRows").rows){
      const He=Se.sales?.find(De=>De.id===Re.dataset.rulesSale);
      if(!He)continue;
      const ot=He.historicalRate||b.default.fxAt(re.finance,He.date)?.value,Ft=De=>h()==="USD"?b.default.rat(De):ot?b.default.rat(De).mul(ot):null;
      Re.cells[4].textContent=B(Ft(He.price)),Re.cells[5].textContent=B(Ft(He.fee)),Re.cells[6].textContent=Ft(Dt(He.netCents))===null?"—":g(Ft(Dt(He.netCents)))
    }
    const ht=$.stage.querySelector("[aria-sort=ascending],[aria-sort=descending]");
    if(ht){
      const Re=ht.querySelector("[data-crypto-sort]")?.dataset.cryptoSort,He={
        cost:"sortCost",current:"sortCurrent",roi:"sortRoi"
      }
      [Re];
      if(He){
        const ot=[...$.document.getElementById("cryptoRows").rows].map((Ft,De)=>({
          row:Ft,index:De,value:Ft.dataset[He]
        }));
        ot.sort((Ft,De)=>Ft.value===""?De.value===""?Ft.index-De.index:1:De.value===""?-1:(Number(Ft.value)-Number(De.value))*(ht.getAttribute("aria-sort")==="ascending"?1:-1)||Ft.index-De.index);
        for(const Ft of ot)$.document.getElementById("cryptoRows").append(Ft.row)
      }
    }
    for(const Re of $.document.getElementById("cryptoBasketList").children){
      const He=Re.querySelector("[data-basket-current]"),ot=He&&H.get(He.dataset.basketCurrent);
      if(!He||!ot)continue;
      He.textContent=ot.groupAllocated?"—":m(ot.value);
      const Ft=Re.querySelector(".crypto-basket-value,.crypto-basket-metric strong");
      Ft&&(Ft.textContent=Bt(ot.cost)),Re.querySelectorAll(".crypto-basket-metric strong")[2].textContent=String(ot.count);
      const De=Re.querySelector(".crypto-basket-share");
      De&&(De.textContent="%"+($a(Ce.USD)>0?Math.round($a(ot.cost.USD.div(Ce.USD).mul(100))):0),De.setAttribute("aria-label","Toplam açık yatırım maliyeti içindeki pay: "+De.textContent))
    }
  }
  function ve($){
    $.file==="Finance-Dashboard.html"?V($):["Finance-Income.html","Finance-Transactions.html"].includes($.file)?U($):$.file==="Finance-Crypto.html"?se($):I.refresh($)
  }
  return{
    refresh:ve,report:y,selection:S,syncYears:O
  }
}