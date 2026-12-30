function ve(v){
  const Q=d.get(),ne=Q.finance.cards.find(Pe=>Pe.id===v),ie=b.default.sorted(Q.finance.events.filter(Pe=>Pe.type==="card-balance"&&Pe.cardId===v&&!Pe.voided)).at(-1),ae=d.stateAt(),le=ne?ae.available?ae.cardDebt[v]||b.default.rat("0"):b.default.rat(ie?.amount||"0"):null,Be=Ca("date","Borç Bildirim Tarihi","date",b.default.today()).replace("Borç Bildirim Tarihi<input",'<span class="rules-card-date-heading">Borç Bildirim Tarihi <span class="rules-debt-tooltip"><span class="rules-debt-info" tabindex="0" aria-describedby="rules-card-date-tip">i</span><span id="rules-card-date-tip" role="tooltip" data-i18n-tr="Bu tarihte kartında görünen toplam borcu kaydedersin." data-i18n-en="Record the total card balance shown on this date.">Bu tarihte kartında görünen toplam borcu kaydedersin.</span></span></span><input');
  w(ne?"Kartı Düzenle":"Kredi Kartı Ekle",Ca("name","Kart Adı","text",ne?.name||"")+Ca("limit","Kart Limiti · TL","text",ne?.limit||"")+Ca("balance","Güncel Borç · TL","text",le?rr(le.text()):"")+Ca("cutDate","Hesap Kesim Tarihi","date",ne?.cutDay?Ms(b.default.today(),ne.cutDay):"")+Ca("due","Son Ödeme Tarihi","date",ne?.due||"")+Be,async Pe=>{
    const Ke=Pe("name").value.trim();
    if(!Ke)throw Error("Kart adı girin.");
    const Ye=Pe("date").value,Lt=Pe("cutDate").value,Xt=Pe("due").value||ph(Lt);
    if(!b.default.date(Lt))throw Error("Geçerli hesap kesim tarihi girin.");
    if(!b.default.date(Ye)||Ye>b.default.today())throw Error("Geçerli bildirim tarihi girin.");
    if(!b.default.date(Xt))throw Error("Geçerli son ödeme tarihi girin.");
    const Yt=Br(Pe("limit").value,{
      zero:!0
    }),be=Br(Pe("balance").value,{
      zero:!0
    }),X=await d.history.fx(Ye),ue=v||crypto.randomUUID(),Ge=[{
      collection:"cards",entity:{
        ...ne,id:ue,name:Ke,limit:Yt,due:Xt,cutDay:Number(Lt.slice(-2)),duePeriod:os(Xt,Number(Lt.slice(-2)))
      }
    }];
    (!ne||!le||b.default.rat(be).cmp(le)!==0)&&Ge.push({
      entity:{
        id:"card-balance:"+crypto.randomUUID(),type:"card-balance",cardId:ue,date:Ye,amount:be,cardPeriod:os(Xt,Number(Lt.slice(-2))),currency:"TRY",rate:X.value,description:"Toplam Kart Borcu Bildirimi"
      }
    }),await d.financeChanges(Ge)
  },{
    draft:{
      action:"card",context:{
        id:v
      }
    }
  })
}
function $(v,Q){
  const ne=d.get().finance,ie=ne.statements.find(ae=>ae.id===Q);
  w(ie?"Ekstreyi Düzenle":"Ekstre Ekle",mr("cardId","Kart",ne.cards.map(ae=>[ae.id,ae.name]))+Ca("period","Ekstre Dönemi","month",ie?.period||b.default.today().slice(0,7))+Ca("amount","Ekstre Borcu · TL","text",ie?.amount||"")+Ca("due","Son Ödeme Tarihi","date",ie?.due||b.default.today())+Ur("covered","Bu Ekstre Bildirdiğim Toplam Kart Borcuna Dahil"),async ae=>{
    if(!ae("cardId").value)throw Error("Önce bir kart ekleyin.");
    const le={
      ...ie,id:Q||crypto.randomUUID(),cardId:ae("cardId").value,period:ae("period").value,amount:Br(ae("amount").value,{
        zero:!0
      }),due:ae("due").value,coveredByBalance:ae("covered").checked
    };
    await d.financeChanges([{
      collection:"statements",entity:le
    }])
  },{
    draft:{
      action:"statement",context:{
        cardId:v,id:Q
      }
    },onOpen:ae=>{
      ae("cardId").value=ie?.cardId||v||ne.cards[0]?.id||"",ae("covered").checked=ie?!!ie.coveredByBalance:!0
    }
  })
}
function re(v,Q){
  if(!Q&&!P){
    const Be=I.get("Finance-Assets.html"),Pe=d.peek().finance.statements.find(Ye=>Ye.id===v),Ke=d.peek().finance.cards.find(Ye=>Ye.id===Pe?.cardId);
    if(Be&&Ke){
      Be.window.RulesOpenPayment();
      const Ye=Be.document.getElementById("paymentDebt");
      Ye.value=d.facade.getData("balance").debts.find(Lt=>Lt.cardId===Ke.id)?.id||Ke.id,Ye.dispatchEvent(new Event("change",{
        bubbles:!0
      }));
      return
    }
  }
  const ne=d.get().finance,ie=ne.events.find(Be=>Be.id===Q),ae=b.default.statement(ne,v),le=ne.cards.find(Be=>Be.id===ae.cardId);
  w("Ekstre Ödemesi Kaydet",Ca("date","Ödeme Tarihi","date",ie?.date||b.default.today())+Ca("amount","Ödenen Tutar · TL","text",ie?.amount||ae.remaining.text())+'<p class="balance-help tx-field-wide">'+da(le.name)+" · "+da(ae.period.split("-").reverse().join("."))+" · Kalan Ekstre: "+da(C(ae.remaining,"TRY"))+"</p>",async Be=>{
    const Pe=Be("date").value,Ke=await d.history.fx(Pe);
    await d.financeChanges([{
      entity:{
        ...ie,id:Q||"card-pay:"+crypto.randomUUID(),type:"card-pay",statementId:v,date:Pe,amount:Br(Be("amount").value),currency:"TRY",rate:Ke.value,description:le.name+" Ekstre Ödemesi"
      }
    }])
  },{
    draft:{
      action:"statement-payment",context:{
        id:v,eventId:Q
      }
    }
  })
}
function Ee(v,Q){
  return I.get("Finance-Assets.html").window.BalanceCore.undoPayment(v,Q)
}
function Se(v){
  const Q=d.get().finance,ne=Q.cards.find(le=>le.id===v),ie=Q.events.filter(le=>!le.voided&&(le.type==="card-manual-pay"&&le.cardId===v||le.type==="card-pay"&&Q.statements.find(Be=>Be.id===le.statementId)?.cardId===v)),ae=w(ne.name+" · Ödeme Geçmişi",'<div class="tx-field-wide">'+ie.map(le=>'<div class="balance-timeline-row"><span>'+da(le.date.split("-").reverse().join("."))+" · "+da(C(le.amount,"TRY"))+(le.cardPeriod?" · "+da(le.cardPeriod.split("-").reverse().join(".")):"")+'</span><span><button class="crypto-text-button" type="button" data-card-edit-payment="'+da(le.id)+'">Düzenle</button><button class="crypto-text-button" type="button" data-card-void-payment="'+da(le.id)+'">Geri Al</button></span></div>').join("")+"</div>",async()=>{},{
    label:"Kapat"
  });
  for(const le of ae.querySelectorAll("[data-card-edit-payment]"))le.onclick=()=>{
    const Be=ie.find(Pe=>Pe.id===le.dataset.cardEditPayment);
    ae.close(),Be.type==="card-manual-pay"?S.editPayment(I.get("Finance-Assets.html"),Be.id.slice(8)):re(Be.statementId,Be.id)
  };
  for(const le of ae.querySelectorAll("[data-card-void-payment]"))le.onclick=async()=>{
    try{
      const Be=ie.find(Pe=>Pe.id===le.dataset.cardVoidPayment);
      if(Be.type==="card-manual-pay"){
        const Pe=d.facade.getData("balance");
        await d.commitLegacy({
          balance:Ee(Pe,Be.id.slice(8))
        },{
          metadata:!1
        })
      }else await d.financeChanges([{
        action:"void",entity:Be
      }]);
      ae.close()
    }catch(Be){
      ae.querySelector("[role=alert]").textContent=Be.message
    }
  }
}