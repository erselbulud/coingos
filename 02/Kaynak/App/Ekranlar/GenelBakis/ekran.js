function(t){
  globalThis.addEventListener("coingos:currency-change",()=>t.events.dispatchEvent(new Event("finance:currency-change"))),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      let c=It=>e.getElementById(It),R=c("dashboardYear"),F=c("dashboardMonth"),Y=n,ce=i,te=s,T=["January","February","March","April","May","June","July","August","September","October","November","December"],me=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),ze=Number(me.slice(0,4));
      R.replaceChildren(new Option("All Time","all"));
      for(const It of globalThis.RulesMechanisms.years("dashboard"))R.add(new Option(String(It),String(It)));
      F.replaceChildren(new Option("All Months","all")),T.forEach((It,Qt)=>F.add(new Option(It,String(Qt+1))));
      let Ve=It=>Y.formatMoney(It,"USD"),Oe=(It,Qt)=>It?Y.usdCents(It,Qt):0,We=It=>String(It).replace(/[&<>"']/g,Qt=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[Qt]),tt=It=>(R.value==="all"||It.slice(0,4)===R.value)&&(F.value==="all"||Number(It.slice(5,7))===Number(F.value)),W=()=>[R.value==="all"?"All Time":R.value,F.value==="all"?"All Months":T[Number(F.value)-1]].join(" · "),L=It=>Y.formatMoney(It,"USD"),A,z,Z,ge,K,wt,Pt,ut,it=o,bt=[...e.querySelectorAll(".stats .stat")],St="income";
      a.DashboardFilters={
        matches:tt,getPeriod:()=>({
          year:R.value,month:F.value
        })
      };
      function Rt(){
        A=it.getData("income").records,z=it.getData("expenses").records,Z=it.getData("balance"),ge=it.getData("investments").trades,K=it.getData("crypto").trades,wt=it.getData("cryptoBook"),Pt=(Z.payments||[]).filter(It=>!It.voided),ut=[...A.map(It=>({
          date:It.date,value:Oe(It.amountKurus,It.rateMicros),kind:"income",name:It.description,category:"Gelir"
        })),...z.map(It=>({
          date:It.date,value:Oe(It.amountKurus,It.rateMicros),kind:"expense",name:It.description,category:Y.categories.find(Qt=>Qt.id===It.category)?.name||"Diğer",categoryId:It.category
        })),...Pt.map(It=>({
          date:It.date,value:Oe(It.total,It.rate),expense:Oe(It.interest+It.fees,It.rate),kind:"payment",name:Z.debts.find(Qt=>Qt.id===It.debtId)?.name||"Borç ödemesi",category:"Borç ödemesi",categoryId:"other"
        }))]
      }
      function $t(){
        let It=R.value==="all"?ze:Number(R.value),Qt=F.value==="all"?12:Number(F.value),Me=new Date(Date.UTC(It,Qt,0)).toISOString().slice(0,10);
        return Me<me?Me:me
      }
      function ea(It,Qt,Me){
        let Ze=It.filter(zt=>zt.date<=Me),vt=Qt.map(zt=>{
          let Ut=Ze.filter(ya=>ya.symbol===zt.symbol).map((ya,je)=>({
            ...ya,index:je
          })).sort((ya,je)=>ya.date.localeCompare(je.date)||ya.index-je.index).at(-1);
          return{
            ...zt,quote:Ut?.price||0
          }
        });
        return ce.calculate(Ze,vt).reduce((zt,Ut)=>zt+Ut.value,0)
      }
      function Ja(It,Qt){
        let Me={
          ...It
        };
        for(let Ze of Pt.filter(vt=>vt.debtId===It.id).reverse())Ze.date>Qt&&(Me.remaining=Ze.before,Me.rate=Ze.oldRate||Me.rate,Me.valued=Ze.oldValued||Me.valued);
        return Me.valued<=Qt?Me:null
      }
      function Pa(){
        Rt();
        let It=$t(),Qt=ut.filter(kt=>tt(kt.date)),Me=Qt.filter(kt=>kt.kind==="income").reduce((kt,Kt)=>kt+Kt.value,0),Ze=Qt.filter(kt=>kt.kind==="expense").reduce((kt,Kt)=>kt+Kt.value,0)+Qt.filter(kt=>kt.kind==="payment").reduce((kt,Kt)=>kt+Kt.expense,0),vt=Qt.filter(kt=>kt.kind==="payment").reduce((kt,Kt)=>kt+Kt.value,0),zt=[...ge,...K].filter(kt=>tt(kt.date)),Ut=zt.reduce((kt,Kt)=>kt+(Kt.side==="buy"?ce.valueCents(Kt.quantity,Kt.price)+Kt.fee:-(ce.valueCents(Kt.quantity,Kt.price)-Kt.fee)),0),ya=a.CryptoBook.snapshot(wt,It),je=wt.lots.filter(kt=>tt(kt.date)).reduce((kt,Kt)=>kt+Kt.totalCents,0)-(wt.sales||[]).filter(kt=>tt(kt.date)).reduce((kt,Kt)=>kt+Kt.netCents,0),st=te.activeAssets(Z,It),Et=ea(ge,u.investments,It),pe=ea(K,u.crypto,It)+ya.cost,Le=st.filter(kt=>kt.valued<=It).reduce((kt,Kt)=>kt+Oe(Kt.value,Kt.rate),0),Ie=Z.debts.map(kt=>Ja(kt,It)).filter(Boolean),ft=Ie.reduce((kt,Kt)=>kt+Oe(Kt.remaining,Kt.rate),0),dt=st.filter(kt=>kt.valued>It).length+Z.debts.length-Ie.length+ya.missing,Te=Me-Qt.filter(kt=>kt.kind==="expense").reduce((kt,Kt)=>kt+Kt.value,0)-vt-Ut-je;
        [["Net Worth",Et+pe+Le-ft,dt?dt+" kaydın geçmiş değerlemesi yok; toplam eksik olabilir.":wt.lots.length?"Kripto alımları maliyet bazında · Nakit hariç":"Nakit bakiyesi hariç · Varlıklar − borçlar"],["Monthly Income",Me,W()],["Total Dept",ft,"Kalan anapara bakiyeleri · Kayıtlı kurlarla"],["Total Investment",Et+pe,wt.lots.length?"Kripto alımları maliyet bazında · Canlı fiyat yok":"Son işlem fiyatlarına göre · Canlı fiyat yok"]].forEach(([kt,Kt,Ga],Yr)=>{
          bt[Yr].querySelector(".stat-label").textContent=kt,bt[Yr].querySelector(".stat-value").textContent=L(Kt),bt[Yr].querySelector(".stat-note").textContent=Ga
        });
        let pt=a.CryptoBook.realizedSales(wt).filter(kt=>tt(kt.date)),ia=pt.reduce((kt,Kt)=>kt+Kt.pnlCents,0),Wa=c("dashboardRealizedPnl");
        Wa.textContent=(ia>0?"+":"")+Ve(ia),Wa.classList.toggle("portfolio-positive",ia>0),Wa.classList.toggle("portfolio-negative",ia<0),c("dashboardRealizedPeriod").textContent=W()+" · "+pt.length+" satış";
        let tr=new Map;
        for(let kt of Qt){
          if(kt.kind==="income")continue;
          let Kt=kt.kind==="payment"?kt.expense:kt.value;
          Kt&&tr.set(kt.categoryId,(tr.get(kt.categoryId)||0)+Kt)
        }
        let _a=[...tr].map(([kt,Kt])=>({
          name:Y.categories.find(Ga=>Ga.id===kt)?.name||"Diğer",icon:Y.categoryIcon(Y.categories.find(Ga=>Ga.id===kt)),value:Kt,color:Y.categories.find(Ga=>Ga.id===kt)?.color||"#43C8C4"
        })).sort((kt,Kt)=>Kt.value-kt.value);
        if(_a.length>5){
          let kt=_a.slice(0,4),Kt=_a.slice(4),Ga=["#FF686B","#987CFA","#FFD23F","#68CC76","#42B5F5","#FF9F55","#E979B5","#43C8C4"].find(Yr=>!kt.some(xn=>xn.color===Yr));
          _a=[...kt,{
            name:"Diğer",icon:Y.categoryIcon(Y.categories.find(Yr=>Yr.id==="other")),value:Kt.reduce((Yr,xn)=>Yr+xn.value,0),color:Ga
          }]
        }
        let Wn=e.querySelector(".spending-card .legend");
        Wn.innerHTML=_a.map(kt=>'<div class="legend-row"><span class="legend-name">'+(kt.icon||'<i class="dot" style="--dot:'+kt.color+'"></i>')+We(kt.name)+"</span><span>"+Ve(kt.value)+"</span><span>("+new Intl.NumberFormat("tr-TR",{
          maximumFractionDigits:1
        }).format(Ze?kt.value/Ze*100:0)+"%)</span></div>").join("")||'<p class="dashboard-no-results">Bu dönemde gider yok.</p>';
        let su="http://www.w3.org/2000/svg",Qn=e.querySelector(".donut svg");
        Qn.replaceChildren();
        let Ji=0,Ei=2*Math.PI*98;
        for(let kt of _a.length?_a:[{
          value:1,color:"#343c3b"
        }]){
          let Kt=e.createElementNS(su,"circle"),Ga=_a.length?kt.value/(Ze||1)*Ei:Ei;
          for(let[Yr,xn]of Object.entries({
            cx:120,cy:120,r:98,stroke:kt.color,"stroke-width":40,"stroke-linecap":"butt","stroke-dasharray":Ga+" "+Ei,"stroke-dashoffset":-Ji
          }))Kt.setAttribute(Yr,xn);
          Qn.append(Kt),Ji+=Ga
        }
        Qn.setAttribute("aria-label","Harcama dağılımı · "+W()),e.querySelector(".donut-label small").textContent="Toplam gider",e.querySelector(".donut-label strong").textContent=Ve(Ze);
        let sn=e.querySelector(".bottom .transactions");
        sn.innerHTML=Qt.map((kt,Kt)=>({
          ...kt,index:Kt
        })).sort((kt,Kt)=>Kt.date.localeCompare(kt.date)||Kt.index-kt.index).slice(0,5).map(kt=>{
          let Kt=Y.categories.find(Ga=>Ga.id===kt.categoryId)||Y.categories.find(Ga=>Ga.id==="other");
          return'<div class="transaction">'+(kt.kind==="income"?'<span class="brand salary" style="background:#87bd52;color:#d8f0c0;font-size:18px">↙</span>':'<span class="brand recent-category-icon" style="background:color-mix(in srgb,'+Kt.color+' 16%,#1b2024)">'+Y.categoryIcon(Kt)+"</span>")+'<div style="min-width:0"><div class="transaction-title" style="overflow:hidden;text-overflow:ellipsis" title="'+We(kt.name)+'">'+We(kt.name)+'</div><div class="transaction-sub">'+We(kt.category)+'</div></div><span class="transaction-date">'+Y.formatDate(kt.date)+'</span><span class="transaction-amount">'+(kt.kind==="income"?"+":"")+Ve(kt.value)+"</span></div>"
        }).join("")||'<p class="dashboard-no-results">Bu dönemde işlem yok.</p>';
        let $n=e.querySelector(".goals");
        $n.innerHTML='<div><h2>Taşınır / Taşınmaz</h2><p style="font-size:27px;margin:16px 0">'+Ve(Le)+'</p><span class="dashboard-period-note">'+Y.formatDate(It)+' tarihine uygun değerlemeler</span></div><div><h2>Kalan borçlar</h2><p style="font-size:27px;margin:16px 0">'+Ve(ft)+'</p><span class="dashboard-period-note">Anapara bakiyeleri · Kayıtlı kurlarla</span></div>';
        let lu=[["Toplam gider",Ze,"expense"],["Borç ödemeleri",vt,"debt"],["Yatırımlar",Et,"trend"],["Kripto",pe,"crypto"]];
        e.querySelector(".accounts").innerHTML=lu.map(([kt,Kt,Ga])=>'<article class="card account"><div class="account-head"><span class="account-icon"><svg><use href="#'+Ga+'"/></svg></span><span>'+kt+'</span></div><div class="account-bottom"><span class="account-value">'+Ve(Kt)+"</span></div></article>").join(""),Ma(Qt)
      }
      function Ma(It){
        let Qt=c("cashPeriod").value,Me=new Map;
        It.forEach(je=>{
          let st=je.date;
          if(Qt==="Year")st=st.slice(0,4);
          else if(Qt==="Month")st=st.slice(0,7);
          else{
            let pe=new Date(st+"T12:00:00Z");
            pe.setUTCDate(pe.getUTCDate()-(pe.getUTCDay()+6)%7),st=pe.toISOString().slice(0,10)
          }
          let Et=St==="income"?je.kind==="income"?je.value:0:je.kind==="expense"?je.value:je.kind==="payment"?je.expense:0;
          Me.set(st,(Me.get(st)||0)+Et)
        });
        let Ze=[...Me].sort(([je],[st])=>je.localeCompare(st)),vt=Math.max(100,...Ze.map(([,je])=>je)),zt=548,Ut=zt/(Ze.length||1),ya='<defs><linearGradient id="cloudBars" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b4ff5b" stop-opacity=".45"/><stop offset="1" stop-color="#b4ff5b" stop-opacity="0"/></linearGradient></defs>';
        for(let je=0;
        je<=5;
        je++){
          let st=vt*(5-je)/5;
          ya+='<text x="28" y="'+(25+je*35)+'" fill="#a4aaae" stroke="none" text-anchor="end" font-size="9">'+Ve(st)+"</text>"
        }
        Ze.forEach(([je,st],Et)=>{
          let pe=st/vt*175,Le=35+Et*Ut;
          ya+='<rect x="'+Le+'" y="'+(196-pe)+'" width="'+Math.max(1,Ut-2)+'" height="'+pe+'" fill="url(#cloudBars)" stroke="none"><title>'+Y.formatPeriod(je)+" · "+Ve(st)+'</title></rect><path d="M'+Le+" "+(196-pe)+"h"+Math.max(1,Ut-2)+'" stroke="#b4ff5b"/>',Et%Math.max(1,Math.ceil(Ze.length/8))===0&&(ya+='<text x="'+(Le+Ut/2)+'" y="220" fill="#a4aaae" stroke="none" text-anchor="middle" font-size="9">'+Y.formatPeriod(je)+"</text>")
        }),Ze.length||(ya+='<text x="310" y="110" fill="#a4aaae" stroke="none" text-anchor="middle" font-size="12">Bu dönemde kayıt yok.</text>'),c("cashChart").innerHTML=ya,c("cashChart").setAttribute("aria-label",(St==="income"?"gelir":"gider")+" grafiği · "+W())
      }
      for(let It of[R,F,c("cashPeriod")])It.addEventListener("change",Pa);
      e.querySelectorAll(".tab").forEach(It=>It.addEventListener("click",()=>{
        St=It.dataset.type,e.querySelectorAll(".tab").forEach(Qt=>{
          Qt.classList.toggle("active",Qt===It),Qt.setAttribute("aria-selected",String(Qt===It))
        }),Pa()
      })),Pa(),a.addEventListener("finance:currency-change",Pa),a.addEventListener("finance:store-update",Pa)
    })()
  })
}