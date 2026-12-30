function(t){
  globalThis.addEventListener("coingos:currency-change",()=>t.events.dispatchEvent(new Event("finance:currency-change"))),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      let c=Me=>e.getElementById(Me),R="finance.balance.v1",{
        usd:F,totals:Y,valid:ce
      }
      =s,te=(Me,Ze="USD")=>n.formatMoney(Me,Ze),T=Me=>String(Me).replace(/[&<>"']/g,Ze=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[Ze]),me=Me=>n.formatDate(Me),ze=(Me,Ze)=>new Intl.NumberFormat("tr-TR",{
        useGrouping:!1,maximumFractionDigits:Ze
      }).format(Me/10**Ze),Ve=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),Oe={
        mortgage:"Konut kredisi",vehicle:"Taşıt kredisi",consumer:"İhtiyaç kredisi",personal:"Kişisel borç",card:"Kredi kartı",other:"Diğer borç"
      },We=structuredClone(s.demo),tt=!0,W=!1,L=null,A="all",z=null,Z=null;
      function ge(Me){
        c("balanceWarning").hidden=!1,c("balanceWarning").textContent=Me
      }
      try{
        let Me=a.FinanceStore.getItem(R);
        if(z=Me,Me!==null){
          let Ze=JSON.parse(Me);
          if(!ce(Ze))throw Error("invalid");
          We=Ze,tt=!1
        }
      }catch{
        W=!0,ge("Yerel kayıtlar okunamadı. Mevcut verileri korumak için kayıt ekleme durduruldu. Gösterilen kayıtlar örnektir."),c("assetSave").disabled=!0,c("debtSave").disabled=!0
      }
      if(r.hash==="#payment-bridge"){
        a.addEventListener("message",Me=>{
          if(!(Me.source!==parent||Me.origin!==r.origin||Me.data?.type!=="finance:request-payments"||typeof Me.data.token!="string"||Me.data.token.length>100))try{
            let Ze=a.FinanceStore.getItem(R),vt=Ze?JSON.parse(Ze):{
              version:1,assets:[],debts:[]
            };
            if(!ce(vt))throw Error("invalid");
            let zt=(vt.payments||[]).filter(Ut=>!Ut.voided).map(Ut=>({
              ...Ut,debtName:vt.debts.find(ya=>ya.id===Ut.debtId).name
            }));
            parent.postMessage({
              type:"finance:payments",token:Me.data.token,items:zt,hasHistory:(vt.payments||[]).length>0
            },"*")
          }catch{
            parent.postMessage({
              type:"finance:payments",token:Me.data.token,error:!0
            },"*")
          }
        });
        return
      }
      let K=()=>r.hash==="#debts"?"debts":"assets";
      function wt(){
        let Me=K()==="debts";
        c("assetsView").hidden=Me,c("debtsView").hidden=!Me,c("balanceTitle").textContent=Me?"Borçlar":"Varlıklar",c("balanceAddLabel").textContent=Me?"Borç ekle":"İşlem Ekle",c("makeDebtPayment").hidden=!Me,e.title="Coingos",e.querySelectorAll(".nav a").forEach(Ze=>{
          let vt=Ze.getAttribute("href")==="Finance-Assets.html#"+(Me?"debts":"assets");
          Ze.classList.toggle("active",vt),vt?Ze.setAttribute("aria-current","page"):Ze.removeAttribute("aria-current")
        }),bt()
      }
      async function Pt(Me,Ze){
        if(W)return!1;
        if(!ce(Me))throw Error("Tarihleri, tutarları ve bağlı varlık seçimini kontrol edin.");
        try{
          if(a.FinanceStore.getItem(R)!==z)throw Error("conflict");
          let vt=JSON.stringify(Me);
          await a.FinanceStore.setItem(R,vt),z=a.FinanceStore.getItem(R)
        }catch(vt){
          throw vt.message==="conflict"?Error("Kayıtlar başka bir sekmede değişti. Bu sayfayı yenileyip tekrar deneyin; mevcut kayıtların üzerine yazılmadı."):vt.name==="QuotaExceededError"||vt.name==="SecurityError"?Error("Cihaza kaydedilemedi. Formdaki bilgileri koruduk; depolama alanını kontrol edin."):vt
        }
        return We=JSON.parse(z),tt=!1,c(Ze).close(),bt(),!0
      }
      function ut(){
        return tt?{
          version:1,assets:[],debts:[]
        }:structuredClone(We)
      }
      let it=(Me,Ze)=>'<button class="tx-icon-button" data-edit-'+Ze+'="'+T(Me)+'" aria-label="Kaydı düzenle"><svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z"/></svg></button>';
      a.addEventListener("finance:currency-change",bt);
      function bt(){
        let Me=s.activeAssets(We),Ze=new Set(Me.map(Ie=>Ie.id)),vt=Y(We),zt=We.debts.filter(Ie=>Ie.remaining>0);
        c("assetGross").textContent=te(vt.gross),c("assetLinked").textContent=te(vt.linked),c("assetEquity").textContent=te(vt.assetEquity),c("assetCount").textContent=String(Me.length),c("debtTotal").textContent=te(vt.debts),c("debtMonthly").textContent=te(zt.reduce((Ie,ft)=>Ie+ft.monthly,0),"TRY"),c("debtCount").textContent=String(zt.length);
        let Ut=zt.filter(Ie=>Ie.due).sort((Ie,ft)=>Ie.due.localeCompare(ft.due)),ya=Ut.find(Ie=>Ie.due>=Ve)||Ut.at(-1);
        c("debtNext").textContent=ya?me(ya.due,!1):"—",c("debtNext").style.fontSize="24px";
        for(let Ie of["a"])c(Ie+"Gross").textContent=te(vt.gross),c(Ie+"Debt").textContent=te(vt.debts),c(Ie+"Net").textContent=te(vt.net);
        let je=c("assetSearch").value.trim().toLocaleLowerCase("tr-TR"),st=We.assets.filter(Ie=>(c("assetStatus").value==="all"||(c("assetStatus").value==="active"?Ze.has(Ie.id):!Ze.has(Ie.id)))&&(A==="all"||Ie.kind===A)&&(Ie.name+" "+Ie.type).toLocaleLowerCase("tr-TR").includes(je));
        c("assetRows").innerHTML=st.map(Ie=>{
          let ft=(We.assetSales||[]).find(pt=>pt.assetId===Ie.id),dt=We.debts.filter(pt=>pt.assetId===Ie.id).reduce((pt,ia)=>pt+F(ia.remaining,ia.rate),0),Te=ft?'<div class="balance-sub"><span class="portfolio-chip sell">Satıldı</span> '+me(ft.date)+" · "+te(ft.amount,"TRY")+" / "+te(F(ft.amount,ft.rate))+"</div>":"";
          return'<tr><td><div class="balance-row-name"><span class="balance-symbol" style="--tint:'+(Ie.kind==="property"?"#987CFA":"#42B5F5")+'"><svg><use href="#'+(Ie.kind==="property"?"property":"tag")+'"/></svg></span><div><div class="balance-title">'+T(Ie.name)+'</div><span class="balance-sub">'+T(Ie.type)+" · "+(Ie.kind==="property"?"Taşınmaz":"Taşınır")+"</span>"+Te+"</div></div></td><td>"+me(Ie.date)+'</td><td class="tx-num">'+te(Ie.purchase,"TRY")+'<div class="balance-sub">'+te(F(Ie.purchase,Ie.purchaseRate))+'</div></td><td class="tx-num">'+(ft?"—":te(Ie.value,"TRY")+'<div class="balance-sub">Değerleme: '+me(Ie.valued)+"</div>")+'</td><td class="tx-num">'+(ft?"—":te(F(Ie.value,Ie.rate)))+'</td><td class="tx-num tx-muted">'+te(dt)+'</td><td class="tx-num tx-usd">'+(ft?"—":te(F(Ie.value,Ie.rate)-dt))+"</td><td>"+it(Ie.id,"asset")+(ft?'<button type="button" class="crypto-text-button" data-edit-asset-sale="'+T(ft.id)+'">Satışı Düzenle</button>':"")+"</td></tr>"
        }).join(""),c("assetResult").textContent=st.length+" varlık listeleniyor",c("assetEmpty").hidden=st.length>0,c("assetSplit").innerHTML=[["property","Taşınmazlar","#987CFA"],["movable","Taşınırlar","#42B5F5"]].map(([Ie,ft,dt])=>{
          let Te=Me.filter(pt=>pt.kind===Ie).reduce((pt,ia)=>pt+F(ia.value,ia.rate),0);
          return'<div><div class="balance-split-line"><span><i class="dot" style="--dot:'+dt+'"></i>'+ft+"</span><span>"+te(Te)+'</span></div><div class="balance-small-progress"><span style="--segment:'+dt+";--width:"+(vt.gross?Te/vt.gross*100:0)+'%"></span></div></div>'
        }).join("");
        let Et=c("debtSearch").value.trim().toLocaleLowerCase("tr-TR"),pe=c("debtFilter").value,Le=We.debts.filter(Ie=>!Ie.virtualCard&&(Ie.name+" "+Ie.creditor).toLocaleLowerCase("tr-TR").includes(Et)&&(pe==="all"||pe==="linked"&&Ie.assetId||pe==="personal"&&Ie.type==="personal"||pe==="active"&&Ie.remaining>0||pe==="closed"&&Ie.remaining===0));
        c("debtRows").innerHTML=Le.map(Ie=>{
          let ft=We.assets.find(pt=>pt.id===Ie.assetId),dt=Ie.due?Math.round((new Date(Ie.due+"T12:00:00Z")-new Date(Ve+"T12:00:00Z"))/864e5):null,Te=Ie.remaining===0?["closed","Kapandı"]:dt!==null&&dt<0?["late","Tarihi geçti"]:dt!==null&&dt<=7?["soon","Yaklaşıyor"]:["","Planlandı"];
          return'<tr><td><div class="balance-row-name"><span class="balance-symbol" style="--tint:#FF9F55"><svg><use href="#debt"/></svg></span><div><div class="balance-title">'+T(Ie.name)+'</div><span class="balance-sub">'+(Ie.creditor?T(Ie.creditor)+" · ":"")+Oe[Ie.type]+"</span></div></div></td><td>"+(ft?T(ft.name):'<span class="tx-muted">Bağımsız borç</span>')+'</td><td class="tx-num tx-muted">'+te(Ie.initial,"TRY")+'</td><td class="tx-num portfolio-positive">'+te(Ie.initial-Ie.remaining,"TRY")+'</td><td class="tx-num">'+te(Ie.remaining,"TRY")+'</td><td class="tx-num">'+te(F(Ie.remaining,Ie.rate))+'<div class="balance-sub">'+me(Ie.valued)+'</div></td><td class="tx-num">'+te(Ie.remaining?Ie.monthly:0,"TRY")+"</td><td>"+me(Ie.due)+'<div style="margin-top:7px"><span class="balance-due '+Te[0]+'">'+Te[1]+'</span></div></td><td><div class="debt-row-actions">'+it(Ie.id,"debt")+"</div></td></tr>"
        }).join(""),c("debtResult").textContent=Le.length+" borç listeleniyor",c("debtEmpty").hidden=Le.length>0,e.dispatchEvent(new CustomEvent("balance:render"))
      }
      function St(Me){
        let Ze=c("assetKind").value==="property"?["Konut","Arsa","Dükkân","Ofis","Diğer taşınmaz"]:["Otomobil","Motosiklet","Koleksiyon","Diğer taşınır"];
        c("assetType").replaceChildren();
        for(let vt of Ze){
          let zt=e.createElement("option");
          zt.value=vt,zt.textContent=vt,c("assetType").append(zt)
        }
        Me&&Ze.includes(Me)&&(c("assetType").value=Me)
      }
      a.RulesOpenAsset=Rt;
      function Rt(Me){
        Ve=globalThis.RulesMechanisms.P.today(),Z=null,L=Me||null,c("assetForm").reset(),c("assetError").textContent="",c("assetDialogTitle").textContent=Me?"Varlığı Güncelle":"İşlem Ekle",c("assetSide").value="buy",c("assetSide").disabled=!!Me;
        let Ze=We.assets.find(vt=>vt.id===Me);
        if(c("assetDate").value=Ve,c("assetValued").value=Ve,Ze){
          c("assetName").value=Ze.name,c("assetKind").value=Ze.kind,c("assetDate").value=Ze.date,c("assetValued").value=Ze.valued;
          for(let[vt,zt,Ut]of[["assetPurchase",Ze.purchase,2],["assetPurchaseRate",Ze.purchaseRate,6],["assetValue",Ze.value,2],["assetRate",Ze.rate,6]])c(vt).value=ze(zt,Ut)
        }
        St(Ze?.type),Ma(),Ja(),c("assetDialog").showModal(),c("assetName").focus()
      }
      a.RulesOpenDebt=$t;
      function $t(Me){
        if(Ve=globalThis.RulesMechanisms.P.today(),c("debtRemaining").readOnly=!tt&&(We.payments||[]).some(vt=>vt.debtId===Me&&!vt.voided),c("debtRemaining").title=c("debtRemaining").readOnly?"Bu bakiyeyi Ödeme Yap ile azaltın; düzeltme için son ödemeyi geri alın.":"",L=Me||null,c("debtForm").reset(),c("debtError").textContent="",c("debtDialogTitle").textContent=Me?"Borcu Düzenle":"Borç ekle",c("debtValued").value=Ve,c("debtAsset").innerHTML='<option value="">Varlığa bağlı değil</option>',!tt)for(let vt of We.assets){
          let zt=e.createElement("option");
          zt.value=vt.id,zt.textContent=vt.name,c("debtAsset").append(zt)
        }
        let Ze=We.debts.find(vt=>vt.id===Me);
        if(Ze){
          c("debtName").value=Ze.name,c("debtCreditor").value=Ze.creditor,c("debtType").value=Ze.type,c("debtValued").value=Ze.valued,c("debtDue").value=Ze.due,c("debtAsset").value=tt?"":Ze.assetId;
          for(let[vt,zt,Ut]of[["debtInitial",Ze.initial,2],["debtRemaining",Ze.remaining,2],["debtPayment",Ze.monthly,2],["debtRate",Ze.rate,6]])c(vt).value=ze(zt,Ut)
        }
        Pa(),c("debtDialog").showModal(),c("debtName").focus()
      }
      function ea(Me,Ze,vt=!1){
        try{
          let zt=c(Me).value.trim();
          return vt&&/^0(?:[.,]0+)?$/.test(zt)?0:n.parseDecimal(zt,Ze)
        }catch(zt){
          throw c(Me).focus(),Error(c(Me).parentElement.childNodes[0].textContent.trim()+": "+zt.message)
        }
      }
      function Ja(){
        try{
          c("assetPreview").textContent=te(F(n.parseDecimal(c("assetValue").value,2),n.parseDecimal(c("assetRate").value,6)))
        }catch{
          c("assetPreview").textContent="—"
        }
      }
      function Pa(){
        try{
          let Me=c("debtRemaining").value.trim(),Ze=/^0(?:[.,]0+)?$/.test(Me)?0:n.parseDecimal(Me,2);
          c("debtPreview").textContent=te(F(Ze,n.parseDecimal(c("debtRate").value,6)))
        }catch{
          c("debtPreview").textContent="—"
        }
      }
      function Ma(){
        let Me=c("assetSide").value==="sell";
        if(c("assetBuyFields").hidden=Me,c("assetSellFields").hidden=!Me,Me){
          let Ze=c("assetSaleSource").value,vt=(We.assetSales||[]).find(Ut=>Ut.id===Z),zt=We.assets.filter(Ut=>!(We.assetSales||[]).some(ya=>ya.assetId===Ut.id)||Ut.id===vt?.assetId);
          c("assetSaleSource").innerHTML='<option value="">Varlık seçin</option>'+zt.map(Ut=>'<option value="'+T(Ut.id)+'">'+T(Ut.name)+"</option>").join(""),c("assetSaleSource").value=vt?.assetId||Ze,c("assetSaleSource").disabled=!!Z,c("assetSaleDate").value||=Ve,It()
        }
      }
      function It(){
        try{
          let Me=c("assetSaleAmount").value.trim(),Ze=/^0(?:[.,]0+)?$/.test(Me)?0:n.parseDecimal(Me,2);
          c("assetSalePreview").textContent=te(F(Ze,n.parseDecimal(c("assetSaleRate").value,6)))
        }catch{
          c("assetSalePreview").textContent="—"
        }
      }
      function Qt(Me){
        Rt();
        let Ze=We.assetSales.find(vt=>vt.id===Me);
        Z=Me,c("assetSide").value="sell",c("assetSide").disabled=!0,c("assetDialogTitle").textContent="Satışı Düzenle",Ma(),c("assetSaleDate").value=Ze.date,c("assetSaleAmount").value=ze(Ze.amount,2),c("assetSaleRate").value=ze(Ze.rate,6),It()
      }
      c("assetSide").addEventListener("change",Ma),c("assetSaleSource").addEventListener("change",()=>{
        let Me=We.assets.find(Ze=>Ze.id===c("assetSaleSource").value);
        It()
      });
      for(let Me of["assetSaleAmount","assetSaleRate"])c(Me).addEventListener("input",It);
      c("assetForm").addEventListener("submit",async Me=>{
        Me.preventDefault(),c("assetError").textContent="";
        try{
          if(c("assetSide").value==="sell"){
            let zt={
              id:Z||globalThis.RulesMechanisms.entityId("asset-sale"),assetId:c("assetSaleSource").value,date:c("assetSaleDate").value,amount:ea("assetSaleAmount",2,!0),rate:ea("assetSaleRate",6)
            },Ut=s.applyAssetSale(ut(),zt);
            await Pt(Ut,"assetDialog");
            return
          }
          let Ze={
            ...We.assets.find(zt=>zt.id===L)||{},id:L||globalThis.RulesMechanisms.entityId("balance"),name:c("assetName").value.trim(),kind:c("assetKind").value,type:c("assetType").value,date:c("assetDate").value,purchase:ea("assetPurchase",2),purchaseRate:ea("assetPurchaseRate",6),value:ea("assetValue",2),rate:ea("assetRate",6),valued:c("assetValued").value
          },vt=ut();
          L&&!tt?vt.assets=vt.assets.map(zt=>zt.id===L?Ze:zt):vt.assets.push(Ze),await Pt(vt,"assetDialog")
        }catch(Ze){
          c("assetError").textContent=Ze.message
        }
      }),c("debtForm").addEventListener("submit",async Me=>{
        Me.preventDefault(),c("debtError").textContent="";
        try{
          let Ze={
            id:L||globalThis.RulesMechanisms.entityId("balance"),name:c("debtName").value.trim(),creditor:c("debtCreditor").value.trim(),type:c("debtType").value,assetId:c("debtAsset").value,initial:ea("debtInitial",2),remaining:ea("debtRemaining",2,!0),monthly:ea("debtPayment",2,!0),rate:ea("debtRate",6),valued:c("debtValued").value,due:c("debtDue").value
          };
          if(Ze.remaining>Ze.initial)throw Error("Kalan borç başlangıç tutarını aşamaz. Başlangıç tutarını da güncelleyebilirsiniz.");
          if(!tt&&(We.payments||[]).some(zt=>zt.debtId===L&&!zt.voided)&&Ze.remaining!==We.debts.find(zt=>zt.id===L).remaining)throw Error("Ödeme geçmişi olan borcun bakiyesini Ödeme Yap ile güncelleyin.");
          let vt=ut();
          L&&!tt?vt.debts=vt.debts.map(zt=>zt.id===L?Ze:zt):vt.debts.push(Ze),await Pt(vt,"debtDialog")
        }catch(Ze){
          c("debtError").textContent=Ze.message
        }
      }),c("balanceAdd").addEventListener("click",()=>K()==="debts"?$t():Rt());
      for(let Me of e.querySelectorAll("[data-close]"))Me.addEventListener("click",()=>c(Me.dataset.close).close());
      c("assetKind").addEventListener("change",()=>St());
      for(let Me of["assetValue","assetRate"])c(Me).addEventListener("input",Ja);
      for(let Me of["debtRemaining","debtRate"])c(Me).addEventListener("input",Pa);
      for(let Me of e.querySelectorAll("[data-kind]"))Me.addEventListener("click",()=>{
        A=Me.dataset.kind,e.querySelectorAll("[data-kind]").forEach(Ze=>Ze.setAttribute("aria-pressed",String(Ze===Me))),bt()
      });
      for(let Me of["assetSearch","debtSearch"])c(Me).addEventListener("input",bt);
      c("debtFilter").addEventListener("change",bt),c("assetRows").addEventListener("click",Me=>{
        let Ze=Me.target.closest("[data-edit-asset-sale]");
        if(Ze){
          Qt(Ze.dataset.editAssetSale);
          return
        }
        let vt=Me.target.closest("[data-edit-asset]");
        vt&&Rt(vt.dataset.editAsset)
      }),c("assetStatus").addEventListener("change",bt),c("debtRows").addEventListener("click",Me=>{
        let Ze=Me.target.closest("[data-edit-debt]");
        Ze&&$t(Ze.dataset.editDebt)
      }),a.addEventListener("hashchange",wt),a.BalanceApp={
        getData:()=>structuredClone(We),isDemo:()=>tt,isBlocked:()=>W,save:Pt
      },wt(),a.addEventListener("finance:store-update",Me=>{
        if(Me.detail.ids.includes("balance")){
          let Ze=a.FinanceStore.getItem(R),vt=JSON.parse(Ze);
          if(!ce(vt))return;
          We=vt,z=Ze,tt=!1,bt()
        }
      })
    })()
  }),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      if(!a.BalanceApp)return;
      let c=p,R=A=>e.getElementById(A),F=(A,z="TRY")=>globalThis.RulesMechanisms.nativeMoney(A,z),Y=A=>String(A).replace(/[&<>"']/g,z=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[z]),ce=A=>n.formatDate(A),te=(A,z)=>new Intl.NumberFormat("tr-TR",{
        useGrouping:!1,maximumFractionDigits:z
      }).format(A/10**z),T=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),me=null,ze=null,Ve=null;
      R("paymentMonth").value=T.slice(0,7);
      function Oe(A,z=2,Z=!0){
        let ge=R(A).value.trim();
        if(Z&&/^0(?:[.,]0+)?$/.test(ge))return 0;
        try{
          return n.parseDecimal(ge,z)
        }catch(K){
          throw Error(R(A).parentElement.childNodes[0].textContent.trim()+": "+K.message)
        }
      }
      function We(){
        let A=c.getData(),z=A.payments||[],Z=R("paymentDebtFilter").value,ge=R("paymentDebt").value,K=A.debts.filter(it=>it.remaining>0&&!it.unresolvedBalance);
        R("paymentDebt").innerHTML='<option value="">Borç seçin</option>'+K.map(it=>'<option value="'+Y(it.id)+'">'+Y(it.name)+" · Kalan: "+F(it.remaining,globalThis.RulesMechanisms.debtCurrency(it.id))+"</option>").join(""),R("paymentDebt").value=K.some(it=>it.id===ge)?ge:"",R("paymentDebtFilter").innerHTML='<option value="all">Tüm borçlar</option>'+A.debts.map(it=>'<option value="'+Y(it.id)+'">'+Y(it.name)+"</option>").join(""),R("paymentDebtFilter").value=A.debts.some(it=>it.id===Z)?Z:"all";
        let wt=z.filter(it=>globalThis.RulesMechanisms.periods.matches(it.date)&&(R("paymentDebtFilter").value==="all"||it.debtId===R("paymentDebtFilter").value)).map((it,bt)=>({
          ...it,index:bt
        })).sort((it,bt)=>bt.date.localeCompare(it.date)||bt.index-it.index),Pt=wt.filter(it=>!it.voided),ut=it=>Pt.reduce((bt,St)=>bt+St[it],0);
        R("paymentCash").textContent=F(ut("total")),R("paymentPrincipalTotal").textContent=F(ut("principal")),R("paymentExpense").textContent=F(ut("interest")+ut("fees")),R("paymentCashUsd").textContent=F(Pt.reduce((it,bt)=>it+s.usd(bt.total,bt.rate),0),"USD"),R("paymentRows").innerHTML=wt.map(it=>{
          let bt=A.debts.find(Rt=>Rt.id===it.debtId),St=z.filter(Rt=>Rt.debtId===it.debtId&&!Rt.voided).at(-1);
          return"<tr"+(it.voided?' class="payment-void"':"")+"><td>"+ce(it.date)+'<div class="balance-sub">'+Y(bt.name)+'</div></td><td class="tx-num">'+F(it.total)+'</td><td class="tx-num">'+F(it.principal)+'</td><td class="tx-num">'+F(it.interest+it.fees)+'</td><td class="tx-num">'+F(s.usd(it.total,it.rate),"USD")+'<div class="balance-sub">1 USD = '+te(it.rate,6)+' TL</div></td><td><span class="balance-due '+(it.voided?"":"closed")+'">'+(it.voided?"Silindi":"Kaydedildi")+"</span></td><td>"+(it.voided?"":'<button class="payment-text-button" data-undo-payment="'+Y(it.id)+'">Sil</button>')+"</td></tr>"
        }).join(""),R("paymentEmpty").hidden=wt.length>0
      }
      function tt(){
        me=R("paymentDebt").value||null,ze=globalThis.RulesMechanisms.entityId("payment");
        let A=c.getData().debts.find(z=>z.id===me&&(z.remaining>0||globalThis.RulesMechanisms.paymentEdit()));
        R("paymentDetails").hidden=!A,R("paymentSave").disabled=!A||c.isDemo()||c.isBlocked(),R("paymentDebtName").textContent=A?A.name+" · Başlangıç: "+F(A.initial,globalThis.RulesMechanisms.debtCurrency(A.id))+" · Ödenen anapara: "+F(A.initial-A.remaining,globalThis.RulesMechanisms.debtCurrency(A.id))+" · Kalan: "+F(A.remaining,globalThis.RulesMechanisms.debtCurrency(A.id)):"Önce ödeme yapacağınız borcu seçin.";
        for(let z of["paymentTotal","paymentPrincipal","paymentNextDue"])R(z).value="";
        R("paymentInterest").value="0",R("paymentFees").value="0",R("paymentRate").value=A?te(A.rate,6):"",R("paymentError").textContent=c.isDemo()?"Bu kayıtlar örnektir. Gerçek ödeme için önce kendi borcunuzu ekleyin.":"",L()
      }
      a.RulesOpenPayment=W;
      function W(){
        T=globalThis.RulesMechanisms.P.today(),R("paymentForm").reset(),R("paymentDate").value=T,R("paymentDate").max=T,We(),R("paymentDebt").value="",tt(),c.getData().debts.some(A=>A.remaining>0)||(R("paymentError").textContent="Ödeme yapılabilecek aktif borç bulunmuyor. Önce borç ekleyin."),R("paymentDialog").showModal(),R("paymentDebt").focus()
      }
      function L(){
        try{
          let A=Oe("paymentTotal",2,!1),z=Oe("paymentPrincipal"),Z=Oe("paymentInterest"),ge=Oe("paymentFees"),K=Oe("paymentRate",6,!1);
          R("paymentPreview").textContent=F(s.usd(A,K),"USD");
          let wt=c.getData().debts.find(Pt=>Pt.id===me);
          R("paymentEffects").textContent="Toplam ödeme: "+F(A)+" · Borç azalması: "+F(z)+" · Gider: "+F(Z+ge)+(wt?" · Ödeme sonrası borç: "+F(wt.remaining-z):"")+(A!==z+Z+ge?" · Tutarların toplamı eşleşmiyor.":"")
        }catch{
          R("paymentPreview").textContent="—",R("paymentEffects").textContent="Toplam ödeme = anapara + faiz + masraf."
        }
      }
      R("makeDebtPayment").addEventListener("click",W),R("paymentDebt").addEventListener("change",tt),R("paymentForm").addEventListener("submit",async A=>{
        A.preventDefault(),R("paymentError").textContent="";
        try{
          if(c.isDemo()||c.isBlocked())throw Error("Önce kendi borç kaydınızı ekleyin.");
          if(!me||R("paymentDebt").value!==me)throw Error("Ödeme yapılacak borcu seçin.");
          if(!n.validDate(R("paymentDate").value)||R("paymentDate").value>T)throw Error("Geçerli bir ödeme tarihi girin; gelecek tarihli ödeme kaydedilemez.");
          if(R("paymentNextDue").value&&R("paymentNextDue").value<=R("paymentDate").value)throw Error("Sonraki ödeme tarihi ödeme tarihinden sonra olmalı.");
          let z={
            id:ze,debtId:me,date:R("paymentDate").value,total:Oe("paymentTotal",2,!1),principal:Oe("paymentPrincipal"),interest:Oe("paymentInterest"),fees:Oe("paymentFees"),rate:Oe("paymentRate",6,!1),nextDue:R("paymentNextDue").value
          },Z=s.applyPayment(c.getData(),z);
          await c.save(Z,"paymentDialog")&&We()
        }catch(z){
          R("paymentError").textContent=z.message
        }
      });
      for(let A of e.querySelectorAll("[data-payment-close]"))A.addEventListener("click",()=>R(A.dataset.paymentClose).close());
      for(let A of["paymentTotal","paymentPrincipal","paymentInterest","paymentFees","paymentRate"])R(A).addEventListener("input",L);
      for(let A of["paymentMonth","paymentDebtFilter"])R(A).addEventListener("change",We);
      R("paymentRows").addEventListener("click",A=>{
        let z=A.target.closest("[data-undo-payment]");
        if(!z)return;
        Ve=z.dataset.undoPayment;
        let Z=c.getData().payments.find(ge=>ge.id===Ve);
        R("undoPaymentText").innerHTML=globalThis.RulesMechanisms.deletionSummary({
          description:c.getData().debts.find(ge=>ge.id===Z.debtId)?.name||Z.description||"—",amount:globalThis.RulesMechanisms.nativeMoney(Z.total,Z.nativeCurrency||"TRY"),label:"Ödeme Tutarı",note:"Borç, nakit ve bağlı gider etkileri kaldırılacak. Kayıt geçmişte Silindi olarak korunacak."
        }),R("undoPaymentError").textContent="",R("undoPaymentDialog").showModal(),R("cancelUndoPayment").focus()
      }),R("cancelUndoPayment").addEventListener("click",()=>R("undoPaymentDialog").close()),R("confirmUndoPayment").addEventListener("click",async()=>{
        try{
          await c.save(s.deletePayment(c.getData(),Ve),"undoPaymentDialog")
        }catch(A){
          R("undoPaymentError").textContent=A.message
        }
      }),e.addEventListener("balance:render",We),We()
    })()
  })
}