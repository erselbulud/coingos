function(t){
  globalThis.addEventListener("coingos:currency-change",()=>t.events.dispatchEvent(new Event("finance:currency-change"))),t.run(function(e,a,r,n,i,s,o,u,p){
    a.FinanceLedgerConfig={
      storageKey:"finance.income.v1",addLabel:"Gelir ekle",editLabel:"Gelir düzenle",categories:[{
        id:"salary",name:"Maaş",color:"#68CC76"
      },{
        id:"freelance",name:"Serbest çalışma",color:"#987CFA"
      },{
        id:"rent",name:"Kira geliri",color:"#FF686B"
      },{
        id:"business",name:"İşletme geliri",color:"#42B5F5"
      },{
        id:"interest",name:"Faiz",color:"#FFD23F"
      },{
        id:"dividend",name:"Temettü",color:"#43C8C4"
      },{
        id:"bonus",name:"Prim & İkramiye",color:"#FF9F55"
      },{
        id:"other",name:"Diğer",color:"#E979B5"
      }],demoRows:[{
        date:"2026-12-05",category:"freelance",description:"Tasarım projesi · ikinci ödeme",amountKurus:125e4,rateMicros:4e7
      },{
        date:"2026-12-04",category:"dividend",description:"Temettü ödemesi",amountKurus:185e3,rateMicros:4e7
      },{
        date:"2026-12-03",category:"interest",description:"Vadeli hesap getirisi",amountKurus:325e3,rateMicros:4e7
      },{
        date:"2026-12-02",category:"rent",description:"Aralık ayı kira geliri",amountKurus:15e5,rateMicros:4e7
      },{
        date:"2026-12-01",category:"salary",description:"Aralık maaşı",amountKurus:65e5,rateMicros:4e7
      },{
        date:"2026-12-01",category:"bonus",description:"Proje tamamlama primi",amountKurus:75e4,rateMicros:4e7
      }]
    }
  }),t.run(function(e,a,r,n,i,s,o,u,p){
    (function(){
      "use strict";
      let c=a.FinanceLedgerConfig||{},{
        parseDecimal:R,usdCents:F,validDate:Y
      }
      =n,ce=c.categories||n.categories,te=pe=>n.validRecord(pe,ce),T=pe=>e.getElementById(pe),me=(pe,Le)=>n.formatMoney(pe,Le),ze=pe=>new Intl.NumberFormat("tr-TR",{
        minimumFractionDigits:2,maximumFractionDigits:6
      }).format(pe/1e6),Ve=pe=>n.formatDate(pe),Oe=(pe,Le)=>new Intl.NumberFormat("tr-TR",{
        useGrouping:!1,maximumFractionDigits:Le
      }).format(pe/10**Le),We=pe=>String(pe).replace(/[&<>"']/g,Le=>({
        "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
      })[Le]),tt=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date),W=c.storageKey||"finance.transactions.v1",L=T("incomeYear")||T("expenseYear"),A=T("incomeMonth")||T("expenseMonth"),z=!!(L&&A),Z=["January","February","March","April","May","June","July","August","September","October","November","December"];
      function ge(pe){
        return z?(L.value==="all"||pe.slice(0,4)===L.value)&&(A.value==="all"||Number(pe.slice(5,7))===Number(A.value)):pe.slice(0,7)===T("monthFilter").value
      }
      function K(){
        if(!z)return;
        let pe=L.value||"all",Le=Number(new Intl.DateTimeFormat("en",{
          timeZone:"Europe/Istanbul",year:"numeric"
        }).format(new Date));
        L.replaceChildren(new Option("All Time","all"));
        for(const Ie of globalThis.RulesMechanisms.years(c.storageKey?"income":"expenses"))L.add(new Option(String(Ie),String(Ie)));
        L.value=[...L.options].some(Ie=>Ie.value===pe)?pe:"all"
      }
      function wt(){
        if(!z)return T("monthFilter").value===tt.slice(0,7)?tt:T("monthFilter").value+"-01";
        if(L.value==="all"&&A.value==="all")return tt;
        let pe=L.value==="all"?tt.slice(0,4):L.value,Le=A.value==="all"?"01":A.value.padStart(2,"0"),Ie=pe+"-"+Le+"-01";
        return Ie.slice(0,7)===tt.slice(0,7)?tt:Ie
      }
      function Pt(pe){
        if(!z){
          T("monthFilter").value=pe.slice(0,7);
          return
        }
        ge(pe)||(L.value=[...L.options].some(Le=>Le.value===pe.slice(0,4))?pe.slice(0,4):"all",A.value=String(Number(pe.slice(5,7))))
      }
      let ut=[],it=!1,bt=[],St=!0,Rt=null,$t=null,ea=!1;
      function Ja(pe){
        T("storageWarning").hidden=!1,T("storageWarning").textContent=pe
      }
      function Pa(){
        return c.demoRows?c.demoRows.map((pe,Le)=>({
          ...pe,id:"demo-"+Le
        })):[["2026-12-05","food","Market alışverişi",185050,4e7],["2026-12-04","transport","Akaryakıt",15e4,405e5],["2026-12-04","shopping","Kışlık alışveriş",249990,4e7],["2026-12-03","entertainment","Dijital platform aboneliği",22990,4e7],["2026-12-03","health","Eczane",48575,4e7],["2026-12-02","bills","Elektrik faturası",92e3,4e7],["2026-12-02","other","Evcil hayvan maması",67500,4e7],["2026-12-01","housing","Aralık ayı kira ödemesi",18e5,4e7],["2026-12-01","food","Akşam yemeği",86e3,4e7]].map(([pe,Le,Ie,ft,dt],Te)=>({
          id:"demo-"+Te,date:pe,category:Le,description:Ie,amountKurus:ft,rateMicros:dt
        }))
      }
      function Ma(){
        try{
          let pe=a.FinanceStore.getItem(W);
          if(pe!==null){
            let Le=JSON.parse(pe);
            if(Le.version!==1||!Array.isArray(Le.records)||!Le.records.every(te)||new Set(Le.records.map(Ie=>Ie.id)).size!==Le.records.length)throw Error("invalid");
            bt=Le.records,St=!1;
            return
          }
        }catch{
          ea=!0,Ja("Yerel kayıtlar okunamadı. Mevcut kayıtların üzerine yazmamak için kayıt işlemi durduruldu. Görüntülenen kayıtlar yalnızca örnektir."),T("saveTransaction").disabled=!0
        }
        bt=Pa()
      }
      async function It(pe){
        if(ea)return!1;
        try{
          return await a.FinanceStore.setItem(W,JSON.stringify({
            version:1,records:pe
          })),!0
        }catch{
          return Ja("İşlem kaydedilemedi. Cihazdaki depolama alanı kullanılamıyor veya dolu. Formdaki bilgileri koruduk; kaydedildi olarak işaretlemedik."),!1
        }
      }
      function Qt(){
        return[...St&&it?[]:bt,...ut].filter(pe=>ge(pe.date))
      }
      function Me(){
        let pe=T("searchFilter").value.trim().toLocaleLowerCase("tr-TR");
        return Qt().filter(Le=>(T("categoryFilter").value==="all"||Le.category===T("categoryFilter").value)&&Le.description.toLocaleLowerCase("tr-TR").includes(pe)).sort((Le,Ie)=>Ie.date.localeCompare(Le.date)||Ie.id.localeCompare(Le.id))
      }
      let Ze=pe=>pe.reduce((Le,Ie)=>Le+(Ie.expenseKurus??Ie.amountKurus),0),vt=pe=>pe.reduce((Le,Ie)=>Le+(Ie.expenseKurus??Ie.amountKurus?F(Ie.expenseKurus??Ie.amountKurus,Ie.rateMicros):0),0);
      function zt(){
        for(let pe of["categoryFilter","inputCategory"]){
          let Le=T(pe),Ie=ce.find(dt=>dt.id===Le.value),ft=n.categoryIcon(Ie);
          Le.classList.toggle("expense-category-select",!!ft),ft?Le.style.setProperty("--category-icon",'url("data:image/svg+xml,'+encodeURIComponent(ft)+'")'):Le.style.removeProperty("--category-icon")
        }
      }
      a.addEventListener("finance:currency-change",Ut);
      function Ut(){
        zt();
        let pe=Qt(),Le=Me(),Ie=ce.map(Te=>({
          ...Te,try:Ze(pe.filter(pt=>pt.category===Te.id)),usd:vt(pe.filter(pt=>pt.category===Te.id))
        })),ft=Ie.reduce((Te,pt)=>pt.try>Te.try?pt:Te,{
          try:0,name:"—"
        });
        T("totalTry").textContent=me(vt(pe),"USD"),T("totalUsd").textContent=me(vt(pe),"USD"),T("transactionCount").textContent=String(pe.length),T("topCategory").textContent=ft.name,T("topCategory").style.fontSize="21px",T("resultCount").textContent=Le.length+" işlem listeleniyor",T("demoBadge").hidden=!St||it,T("transactionRows").innerHTML=Le.map(Te=>{
          let pt=ce.find(ia=>ia.id===Te.category);
          return Te.source==="debt-payment"?"<tr><td>"+Ve(Te.date)+'</td><td class="tx-description" title="'+We(Te.description)+'">'+We(Te.description)+'<div class="balance-sub">Borçlar’dan bağlantılı · Tek kayıt</div></td><td><span class="tx-category">'+(n.categoryIcon(pt)||'<i class="dot" style="--dot:'+pt.color+'"></i>')+'Faiz / Masraf</span></td><td class="tx-num">'+me(Te.amountKurus?F(Te.amountKurus,Te.rateMicros):0,"USD")+'<div class="balance-sub">Gider: '+me(Te.expenseKurus?F(Te.expenseKurus,Te.rateMicros):0,"USD")+" · Anapara: "+me(Te.principalKurus?F(Te.principalKurus,Te.rateMicros):0,"USD")+'</div></td><td class="tx-num tx-muted">'+ze(Te.rateMicros)+'</td><td class="tx-num tx-usd">'+me(F(Te.amountKurus,Te.rateMicros),"USD")+'</td><td><a class="payment-text-button" href="Finance-Assets.html#debts">Borç kaydı ↗</a></td></tr>':"<tr><td>"+Ve(Te.date)+'</td><td class="tx-description" title="'+We(Te.description)+'">'+We(Te.description)+'</td><td><span class="tx-category">'+(n.categoryIcon(pt)||'<i class="dot" style="--dot:'+pt.color+'"></i>')+pt.name+'</span></td><td class="tx-num">'+me(Te.amountKurus?F(Te.amountKurus,Te.rateMicros):0,"USD")+'</td><td class="tx-num tx-muted">'+ze(Te.rateMicros)+'</td><td class="tx-num tx-usd">'+me(F(Te.amountKurus,Te.rateMicros),"USD")+'</td><td><div class="tx-row-actions"><button class="tx-icon-button" data-edit="'+We(Te.id)+'" aria-label="'+We(Te.description)+' işlemini düzenle"><svg viewBox="0 0 24 24"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z"/></svg></button><button class="tx-icon-button danger" data-delete="'+We(Te.id)+'" aria-label="'+We(Te.description)+' işlemini sil"><svg viewBox="0 0 24 24"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></button></div></td></tr>'
        }).join(""),T("emptyState").hidden=Le.length>0,T("filteredTotal").textContent=(ut.length?"Listelenen gider: ":"Listelenen toplam: ")+me(vt(Le),"USD")+" / "+me(vt(Le),"USD")+(ut.length?" · Nakit çıkışı: "+me(Le.reduce((Te,pt)=>Te+F(pt.amountKurus,pt.rateMicros),0),"USD"):"");
        let dt=vt(pe);
        T("categoryBreakdown").innerHTML=Ie.map(Te=>'<div><div class="tx-category-line"><span class="tx-category">'+(n.categoryIcon(Te)||'<i class="dot" style="--dot:'+Te.color+'"></i>')+Te.name+'</span><span class="tx-category-total">'+me(Te.usd,"USD")+'</span></div><div class="tx-category-track"><div class="tx-category-fill" style="--category:'+Te.color+";--share:"+(dt?Te.usd/dt*100:0)+'%"></div></div></div>').join("")
      }
      function ya(){
        try{
          T("conversionPreview").textContent=me(F(R(T("inputAmount").value,2),R(T("inputRate").value,6)),"USD")
        }catch{
          T("conversionPreview").textContent="—"
        }
      }
      function je(){
        let pe=T("categorySuggestions");
        if(!pe||!a.ExpenseSuggestions)return;
        let Le=T("inputDescription").value.trim(),Ie=a.ExpenseSuggestions.suggest(Le);
        pe.hidden=!Le,T("categorySuggestionOptions").innerHTML=Ie.map(ft=>{
          let dt=ce.find(Te=>Te.id===ft.categoryId);
          return'<button type="button" class="expense-suggestion" data-suggest-category="'+dt.id+'" aria-pressed="'+(T("inputCategory").value===dt.id)+'" title="Eşleşme: '+We(ft.term)+'">'+n.categoryIcon(dt)+"<span>"+We(dt.name)+"</span></button>"
        }).join(""),T("categorySuggestionHint").textContent=Ie.length?"Öneriyi seçebilir veya kategoriyi listeden değiştirebilirsiniz.":"Öneri bulunamadı. Kategoriyi listeden seçebilirsiniz."
      }
      a.RulesOpenTransaction=st;
      function st(pe){
        tt=globalThis.RulesMechanisms.P.today(),T("inputDate").max=tt,Rt=pe||null,T("transactionForm").reset(),T("formError").textContent="",T("dialogTitle").textContent=pe?c.editLabel||"Harcama düzenle":c.addLabel||"Harcama ekle";
        let Le=pe?bt.find(Ie=>Ie.id===pe):null;
        T("inputDate").value=Le?Le.date:globalThis.RulesMechanisms.P.today(),Le&&(T("inputCategory").value=Le.category,T("inputDescription").value=Le.description,T("inputAmount").value=Oe(Le.amountKurus,2),T("inputRate").value=Oe(Le.rateMicros,6)),zt(),je(),ya(),T("transactionDialog").showModal(),T("inputDescription").focus()
      }
      async function Et(pe){
        if(pe.preventDefault(),T("formError").textContent="",ea){
          T("formError").textContent="Mevcut yerel kayıtlar okunamadığı için yeni kayıt eklenemiyor.";
          return
        }
        let Le,Ie;
        try{
          if(!Y(T("inputDate").value))throw T("inputDate").focus(),Error("Geçerli bir işlem tarihi seçin.");
          try{
            Le=R(T("inputAmount").value,2)
          }catch(pt){
            throw T("inputAmount").focus(),Error("TL tutarı: "+pt.message)
          }
          try{
            Ie=R(T("inputRate").value,6)
          }catch(pt){
            throw T("inputRate").focus(),Error("Dolar kuru: "+pt.message)
          }
          let ft={
            id:Rt||globalThis.RulesMechanisms.entityId("ledger"),date:T("inputDate").value,category:T("inputCategory").value,description:T("inputDescription").value.trim(),amountKurus:Le,rateMicros:Ie
          };
          if(!te(ft))throw Error("İşlem bilgilerini kontrol edin.");
          let dt=St?[]:bt,Te=Rt&&!St?dt.map(pt=>pt.id===Rt?ft:pt):[...dt,{
            ...ft,id:ft.id
          }];
          if(!await It(Te)){
            T("formError").textContent="Kaydedilemedi; bilgilerinizi kaybetmemek için bu pencereyi açık bıraktık.";
            return
          }
          bt=Te,St=!1,Pt(ft.date),T("categoryFilter").value="all",T("searchFilter").value="",T("transactionDialog").close(),Ut()
        }catch(ft){
          T("formError").textContent=ft.message
        }
      }
      if(T("bulkExpenseAdd")){
        let pe=function(){
          if(T("bulkExpenseError").textContent="",T("bulkExpensePreview").hidden=!0,T("bulkExpenseSave").disabled=!0,!Le)return null;
          try{
            let dt=a.ExpenseImport.prepare(Le,St?[]:bt,{
              includeDuplicates:T("bulkExpenseDuplicates").checked
            });
            return T("bulkExpenseSummary").textContent=dt.records.length+" yeni harcama · "+dt.duplicates+" tekrar atlandı · "+me(dt.usdCents,"USD")+" / "+me(dt.usdCents,"USD"),T("bulkExpenseRows").innerHTML=dt.records.slice(0,50).map(Te=>{
              let pt=ce.find(ia=>ia.id===Te.category);
              return"<tr><td>"+Ve(Te.date)+'</td><td class="expense-import-description">'+We(Te.description)+'</td><td><span class="tx-category">'+n.categoryIcon(pt)+We(pt.name)+"</span></td><td>"+me(Te.amountKurus?F(Te.amountKurus,Te.rateMicros):0,"USD")+"</td><td>"+ze(Te.rateMicros)+"</td><td>"+me(F(Te.amountKurus,Te.rateMicros),"USD")+"</td></tr>"
            }).join(""),T("bulkExpensePreviewNote").textContent=dt.records.length>50?"Önizlemede ilk 50 kayıt gösteriliyor; tüm yeni kayıtlar eklenecek.":"Mevcut kayıtlar korunur. Tekrarlar varsayılan olarak atlanır.",T("bulkExpensePreview").hidden=!1,T("bulkExpenseSave").disabled=!dt.records.length,dt
          }catch(dt){
            return T("bulkExpenseError").textContent=dt.message,null
          }
        },Le="",Ie=!1,ft=0;
        T("bulkExpenseAdd").addEventListener("click",()=>{
          ea||(Le="",ft++,T("bulkExpenseFile").value="",T("bulkExpenseDuplicates").checked=!1,T("bulkExpenseError").textContent="",T("bulkExpensePreview").hidden=!0,T("bulkExpenseSave").disabled=!0,T("bulkExpenseDialog").showModal())
        }),T("bulkExpenseFile").addEventListener("change",async()=>{
          let dt=++ft,Te=T("bulkExpenseFile").files[0];
          if(Le="",pe(),!!Te)try{
            if(Te.size>2e6)throw Error("JSON dosyası en fazla 2 MB olabilir.");
            let pt=await Te.text();
            if(dt!==ft)return;
            Le=pt,pe()
          }catch(pt){
            dt===ft&&(T("bulkExpenseError").textContent=pt.message)
          }
        }),T("bulkExpenseDuplicates").addEventListener("change",pe),T("bulkExpenseSave").addEventListener("click",async()=>{
          if(Ie||ea)return;
          let dt=pe();
          if(dt?.records.length){
            Ie=!0,T("bulkExpenseSave").disabled=!0,T("bulkExpenseFile").disabled=!0,T("bulkExpenseDuplicates").disabled=!0;
            try{
              let Te=[...St?[]:bt,...dt.records];
              if(!await It(Te))throw Error("Harcamalar kaydedilemedi. Önizleme korunuyor; tekrar deneyebilirsiniz.");
              bt=Te,St=!1,Pt(dt.records.map(ia=>ia.date).sort().at(-1)),T("categoryFilter").value="all",T("searchFilter").value="",T("bulkExpenseDialog").close(),Ut();
              let pt=dt.records.length+" harcama eklendi.";
              a.FinanceNotify&&a.FinanceNotify(pt)
            }catch(Te){
              T("bulkExpenseError").textContent=Te.message,T("bulkExpenseSave").disabled=!1
            }finally{
              Ie=!1,T("bulkExpenseFile").disabled=!1,T("bulkExpenseDuplicates").disabled=!1
            }
          }
        });
        for(let dt of["bulkExpenseClose","bulkExpenseCancel"])T(dt).addEventListener("click",()=>{
          Ie||(ft++,T("bulkExpenseDialog").close())
        });
        T("bulkExpenseDialog").addEventListener("cancel",dt=>{
          Ie?dt.preventDefault():ft++
        })
      }
      ce.forEach(pe=>{
        for(let Le of["categoryFilter","inputCategory"]){
          let Ie=e.createElement("option");
          Ie.value=pe.id,Ie.textContent=pe.name,T(Le).append(Ie)
        }
      }),Ma(),z?(K(),A.replaceChildren(new Option("All Months","all")),Z.forEach((pe,Le)=>A.add(new Option(pe,String(Le+1)))),L.addEventListener("change",Ut),A.addEventListener("change",Ut),a.addEventListener("focus",()=>{
        K(),Ut()
      })):(T("monthFilter").value=St?"2026-12":tt.slice(0,7),T("monthFilter").addEventListener("change",Ut)),T("categoryFilter").addEventListener("change",Ut),T("inputCategory").addEventListener("change",()=>{
        zt(),je()
      }),T("categorySuggestions")&&(T("inputDescription").addEventListener("input",je),T("categorySuggestionOptions").addEventListener("click",pe=>{
        let Le=pe.target.closest("[data-suggest-category]");
        Le&&(T("inputCategory").value=Le.dataset.suggestCategory,zt(),je())
      })),T("searchFilter").addEventListener("input",Ut),T("addTransaction").addEventListener("click",()=>st()),T("closeDialog").addEventListener("click",()=>T("transactionDialog").close()),T("cancelDialog").addEventListener("click",()=>T("transactionDialog").close()),T("transactionForm").addEventListener("submit",Et);
      for(let pe of["inputAmount","inputRate"])T(pe).addEventListener("input",ya);
      T("transactionRows").addEventListener("click",pe=>{
        let Le=pe.target.closest("[data-edit]");
        if(Le){
          st(Le.dataset.edit);
          return
        }
        let Ie=pe.target.closest("[data-delete]");
        if(Ie){
          $t=Ie.dataset.delete;
          let ft=bt.find(dt=>dt.id===$t);
          T("deleteDescription").innerHTML=globalThis.RulesMechanisms.ledgerDeletionSummary("income",ft.id),T("deleteDialog").showModal(),T("cancelDelete").focus()
        }
      }),T("cancelDelete").addEventListener("click",()=>T("deleteDialog").close()),T("confirmDelete").addEventListener("click",async()=>{
        let pe=bt.filter(Le=>Le.id!==$t);
        !St&&!await It(pe)||(bt=pe,T("deleteDialog").close(),Ut())
      }),c.storageKey||(a.addEventListener("finance:loan-payments",pe=>{
        ut=Array.isArray(pe.detail)?pe.detail:pe.detail.items,it=it||ut.length>0||pe.detail.hasHistory===!0,Ut()
      }),a.addEventListener("finance:loan-payments-error",()=>Ja("Borç ödemeleri okunamadı; bu ödemeler gider ve nakit çıkışı toplamlarına dahil edilemedi."))),Ut(),a.addEventListener("finance:store-update",pe=>{
        let Le=c.storageKey?"income":"expenses";
        pe.detail.ids.includes(Le)&&(Ma(),Ut())
      })
    })()
  })
}