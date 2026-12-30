function V(){
  const v=d.get(),Q=v.finance.opening,ne=Q?.date||b.default.today(),ie=Q?.groupCurrency||B();
  let ae=null,le="",Be;
  const Pe=Object.fromEntries(Gr.map(([X])=>[X,Q?.groupCurrencies?.[X]||ie])),Ke=X=>rr(b.default.rat(X).text(2)),Ye=(X,ue)=>{
    X.__openingExact=ue instanceof b.default.R?ue.text():String(ue),X.value=Ke(X.__openingExact)
  },Lt=X=>X.__openingExact!==void 0&&X.value===Ke(X.__openingExact)?X.__openingExact:b.default.rat(Br(X.value,{
    zero:!0
  })).text(2),Xt=(X,ue,Ge)=>'<section class="rules-opening-block '+(X==="cash"?"tx-field-wide":"rules-opening-asset")+'" data-opening-group="'+X+'">'+(X==="cash"||X==="debts"?"<h3>"+ue+"</h3>":'<div class="rules-opening-heading"><h3>'+ue+"</h3>"+mr("unit:"+X,"",[["USD","USD"],["TRY","TL"]])+"</div>")+Ge+"</section>",be='<p class="balance-help tx-field-wide rules-opening-explanation">'+da("Takibe başlamak istediğin tarihi seç. O günün başındaki nakit tutarını ve varlıklarının o günkü piyasa değerini gir. Kalan borç tutarı Borçlar kayıtlarından otomatik gelir. Uygulama, o gün ve sonrasında kaydettiğin işlemleri bu tutarlara işleyerek bakiyeni hesaplar. Önceki kayıtlar işlem geçmişinde görünür. Yalnızca başlangıca dahil ettiğin kayıtlar başlangıç bakiyesini etkiler.")+"</p>"+Xt("cash","Nakit Hesabı",'<div class="tx-fields">'+Ca("openingDate","Başlangıç Tarihi","date",ne)+Ca("openingCash","Günün Başındaki Nakit · TL","text",Q?.cash?Ke(Q.cash):"")+"</div>")+Gr.map(([X,ue])=>Xt(X,ue,Ca("market:"+X,"Toplam Piyasa Değeri","text",""))).join("")+Xt("debts","Borçlar",Ca("openingDebtTotal","Toplam Kalan Borç · TL","text","")+'<p class="balance-help">Mevcut Borçlar kayıtlarından otomatik alınır.</p>')+'<p class="balance-help tx-field-wide">Her varlık türü için başlangıç tarihindeki toplam piyasa değerini yazın. Mevcut işlem kayıtları korunur; aynı varlıklar ikinci kez eklenmez.</p>';
  w("Başlangıç Durumu",be,async X=>{
    await Promise.all(Gr.map(([gt])=>X("unit:"+gt).__openingConversion));
    const ue=X("openingDate").value;
    if(!b.default.date(ue)||ue>b.default.today())throw Error("Geçerli başlangıç tarihi seçin.");
    le!==ue&&(le=ue,ae=Gu(d,ue));
    const Ge=await ae;
    if(X("openingDate").value!==ue)throw Error("Başlangıç tarihi değişti; tekrar kaydedin.");
    for(const[gt,Tt]of Gr)if((Ge.positions.some(ta=>xr(d.peek().finance.instruments.find(Zt=>Zt.id===ta.instrumentId))===gt)||Ge.assets.some(ta=>(ta.kind==="property"?"property":"movable")===gt))&&!X("market:"+gt).value.trim())throw Error(Tt+": toplam piyasa değerini girin. Değeri sıfırsa 0 yazın.");
    const Ae=(await d.history.fx(ue)).value,fe=Object.fromEntries(Gr.map(([gt])=>[gt,X("unit:"+gt).value])),Je=Object.fromEntries(Gr.map(([gt])=>[gt,X("market:"+gt).value.trim()?Lt(X("market:"+gt)):"0"])),Xe=Uu(d.get(),Ge,ue,Je,fe,Ae);
    await d.setOpening({
      date:ue,cash:Lt(X("openingCash")),...Ge,receivables:[],groups:Xe,groupCurrencies:fe
    })
  },{
    draft:{
      action:"opening"
    },onOpen:(X,ue)=>{
      Be=ue,Be.classList.add("rules-opening-dialog");
      for(const[Ae,fe]of Gr)X("unit:"+Ae).value=Pe[Ae],X("unit:"+Ae).setAttribute("aria-label","Para Birimi");
      X("openingDebtTotal").readOnly=!0,Q?.cash!==void 0&&Ye(X("openingCash"),Q.cash);
      for(const Ae of[X("openingCash"),...Gr.map(([fe])=>X("market:"+fe))])Ae.addEventListener("input",()=>{
        Ae.dataset.userEdited="true",delete Ae.__openingExact
      }),Ae.addEventListener("blur",()=>{
        if(!(!Ae.value.trim()||Ae.__openingExact!==void 0&&Ae.value===Ke(Ae.__openingExact)))try{
          Ye(Ae,b.default.rat(Br(Ae.value,{
            zero:!0
          })).text(2))
        }catch{}
      });
      const Ge=async()=>{
        const Ae=X("openingDate").value;
        if(!(!b.default.date(Ae)||Ae>b.default.today())){
          le=Ae,ae=Gu(d,Ae);
          try{
            const fe=await ae;
            if(!Be.isConnected||X("openingDate").value!==Ae)return;
            const Je=(await d.history.fx(Ae)).value;
            if(!Be.isConnected||X("openingDate").value!==Ae)return;
            Ye(X("openingDebtTotal"),fe.debts.reduce((gt,Tt)=>gt.add(b.default.pair(Tt.amount,Tt.currency||"TRY",Je).TRY),b.default.rat("0")));
            const Xe=Object.fromEntries(["USD","TRY"].map(gt=>[gt,ch(d.get(),fe,Ae,gt,Je)]));
            for(const[gt]of Gr){
              const Tt=X("market:"+gt);
              if(Tt.dataset.userEdited)continue;
              const na=Q?.date===Ae?Q.groups?.find(la=>la.id===gt):null;
              if(na){
                Ye(Tt,b.default.pair(na.amount,na.currency,na.rate)[X("unit:"+gt).value]),Tt.closest("label").querySelector("[data-opening-value-note]")?.remove();
                continue
              }
              const ta=fe.positions.filter(la=>xr(d.peek().finance.instruments.find(Ta=>Ta.id===la.instrumentId))===gt),Zt=ta.some(la=>!b.default.quote(d.peek().finance,la.instrumentId,Ae));
              if(Ye(Tt,Xe[X("unit:"+gt).value][gt]),Tt.placeholder="",Tt.closest("label").querySelector("[data-opening-value-note]")?.remove(),Zt){
                const la=document.createElement("small");
                la.dataset.openingValueNote="",la.textContent="Fiyatı bulunmayan varlıklarda kayıtlı maliyet kullanıldı.",Tt.closest("label").append(la)
              }
            }
          }catch(fe){
            Be.querySelector("[role=alert]").textContent=fe.message
          }
        }
      };
      X("openingDate").addEventListener("change",()=>{
        Ge()
      });
      for(const[Ae]of Gr)X("unit:"+Ae).addEventListener("change",()=>{
        const fe=X("unit:"+Ae);
        fe.__openingConversion=(async()=>{
          const Je=fe.value,Xe=Pe[Ae],gt=X("market:"+Ae);
          fe.disabled=!0;
          try{
            const Tt=(await d.history.fx(X("openingDate").value)).value;
            gt.value.trim()&&Ye(gt,b.default.pair(Lt(gt),Xe,Tt)[Je]),Pe[Ae]=Je
          }catch(Tt){
            fe.value=Xe,Be.querySelector("[role=alert]").textContent=Tt.message
          }finally{
            fe.disabled=!1
          }
        })()
      });
      Ge()
    }
  })
}
function U(){
  w("Bakiyeyi Düzelt",'<div class="rules-cash-details tx-field-wide" data-rules-cash-details></div>'+Ca("date","Düzeltme Tarihi","date",b.default.today())+Ca("actual","Güncel Nakit Bakiyesi")+Ca("description","Açıklama · İsteğe Bağlı")+'<p class="balance-help tx-field-wide" data-rules-difference></p>',async v=>{
    const Q=Br(v("actual").value,{
      zero:!0
    });
    await d.cashAdjustment(v("date").value,Q,v("description").value)
  },{
    draft:{
      action:"correction"
    },onOpen:(v,Q)=>{
      const ne=Q.querySelector("[data-rules-cash-details]"),ie=ql({
        title:"Mevcut Nakit Bakiyesi"
      });
      ie.querySelector(".stat-note").remove(),ne.append(ie);
      const ae=()=>{
        const le=Q.querySelector("[data-rules-difference]");
        try{
          const Be=d.get(),Pe=v("date").value,Ke=b.default.state(Be.finance,Pe);
          if(!Ke.available)throw Error("Önce başlangıç durumunu hazırlayın.");
          if(ie.querySelector(".stat-value").textContent=C(Ke.cash,"TRY"),le.replaceChildren(),!v("actual").value.trim()){
            le.textContent="Gerçek bakiye girildiğinde fark burada gösterilir.";
            return
          }
          const Ye=b.default.rat(Br(v("actual").value,{
            zero:!0
          }));
          for(const[Lt,Xt]of[["Yeni Bakiye",Ye],["Kaydedilecek Fark",Ye.sub(Ke.cash)]]){
            const Yt=document.createElement("span"),be=document.createElement("span"),X=document.createElement("strong");
            be.textContent=Lt,X.textContent=C(Xt,"TRY"),Yt.append(be,X),le.append(Yt)
          }
        }catch(Be){
          ie.querySelector(".stat-value").textContent="—",le.textContent=Be.message
        }
      };
      v("actual").addEventListener("input",ae),v("date").addEventListener("change",ae),ae()
    }
  })
}
function se(v){
  if(v.file!=="Finance-Income.html")return;
  const Q=v.document.getElementById("totalTry"),ne=Q.closest(".stat");
  ne.setAttribute("aria-label","Nakit Hesabı"),ne.dataset.rulesCash="";
  const ie=ne.querySelector(".stat-label");
  ie.textContent="Nakit Hesabı",ie.style.position="relative",ie.insertAdjacentHTML("beforeend",'<button type="button" class="tx-icon-button" data-rules-correction aria-label="Bakiyeyi Düzelt" title="Bakiyeyi Düzelt" style="position:absolute;right:0;top:0;width:16px;height:16px;padding:0"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 5 5 5M4 20l5-1L21 7l-5-5L4 14Z"/></svg></button>'),Q.dataset.rulesCashValue="";
  const ae=ne.querySelector(".stat-note");
  ae.textContent="Dönem sonu nakit bakiyesi",ne.querySelector("[data-rules-correction]").onclick=U
}