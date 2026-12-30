var vh=new Set(["mortgage","vehicle","consumer"]);
function kh(d,g){
  const k=d.document,I=k.getElementById("paymentForm"),y=I.closest("dialog"),h=H=>k.getElementById(H),m=H=>I.querySelector('[data-rules-field="'+H+'"]');
  y.classList.add("rules-payment-dialog");
  const D=(H,oe)=>{
    const Fe=[...H.closest("label").childNodes].find(J=>J.nodeType===3);
    Fe&&(Fe.nodeValue=oe)
  };
  h("paymentRate").closest("label").hidden=!0,h("paymentPreview").closest(".tx-conversion").hidden=!0,h("paymentEffects").hidden=!0,I.querySelector(".balance-banner")?.setAttribute("hidden","");
  for(const H of["installmentId","replacementPlan"])m(H).closest("label").hidden=!0;
  m("paymentMode").replaceChildren(new Option("Aylık Taksit Ödeme","normal"),new Option("Kredi Kapatma","early")),D(m("paymentMode"),"Ödeme Türü"),D(h("paymentTotal"),"Ödenecek Tutar"),D(h("paymentNextDue"),"Sonraki Ödeme Tarihi · İsteğe Bağlı"),h("paymentSave").textContent="Ödemeyi Kaydet",h("paymentDate").closest("label").classList.remove("tx-field-wide");
  const P=I.querySelector(".tx-fields");
  P.insertAdjacentHTML("beforeend",'<label class="tx-field" data-installment-info>Taksit<input class="tx-input" data-rules-field="paymentInstallment" readonly></label><label class="tx-field" data-card-period-choice>Ekstre Dönemi<select class="dropdown-control" data-rules-field="cardPeriod"></select></label><label class="balance-help rules-payment-check"><input type="checkbox" data-rules-field="paymentLate"> Gecikmeli Ödendi</label><label class="tx-field">Gecikme Faizi<input class="tx-input" data-rules-field="paymentLateInterest" inputmode="decimal" value="0"></label><label class="balance-help rules-payment-check"><input type="checkbox" data-rules-field="paymentDifferent"> Erken Ödeme Tutarı Farklı</label>');
  const B=document.createElement("div");
  B.className="rules-dialog-body",I.insertBefore(B,P),B.append(P);
  const C=h("paymentDebt").closest("label");
  B.prepend(C),C.classList.add("rules-payment-debt-choice");
  const x=m("paymentCurrency").closest("label"),E=m("paymentMode").closest("label");
  P.prepend(x,E,h("paymentDate").closest("label"),m("cardPeriod").closest("label"),m("paymentInstallment").closest("label"),h("paymentTotal").closest("label")),P.append(m("paymentLate").closest("label"),m("paymentLateInterest").closest("label"),m("paymentDifferent").closest("label"));
  const S=document.createElement("div");
  S.className="rules-opening-debt-choice rules-payment-opening-choice",S.hidden=!0;
  const O=I.id+"-opening-payment-help";
  S.innerHTML='<label class="balance-help"><input type="checkbox" data-rules-field="includeInOpeningDebt"> Başlangıç borç ödemesine dahil et</label><span class="rules-debt-tooltip"><button type="button" class="rules-debt-info" aria-label="Başlangıç ödemesi hakkında bilgi" aria-expanded="false" aria-describedby="'+O+'">i</button><span role="tooltip" id="'+O+'">Seçersen bu ödeme başlangıçtaki borcundan düşülür. Mevcut nakit bakiyenden tekrar para düşmez. Seçmezsen ödeme yalnızca geçmişe kaydedilir; kalan borcun değişmez.</span></span>',B.append(S);
  const w=S.querySelector("button");
  w.onclick=()=>{
    const H=w.getAttribute("aria-expanded")!=="true";
    w.setAttribute("aria-expanded",String(H)),w.parentElement.classList.toggle("is-open",H)
  },w.onblur=()=>{
    w.setAttribute("aria-expanded","false"),w.parentElement.classList.remove("is-open")
  },y.addEventListener("close",()=>w.onblur());
  const V=()=>!!g.peek().finance.opening&&b.default.date(h("paymentDate").value)&&h("paymentDate").value<g.peek().finance.opening.date,U=H=>{
    if(!H||!V())return!1;
    if(typeof H.includeInOpeningDebt=="boolean")return H.includeInOpeningDebt;
    const oe=g.peek().finance.opening,Fe=g.peek().legacy.balance.debts.find(G=>G.id===H.debtId)?.cardId,J=oe.debts.find(G=>G.id===(Fe||H.debtId));
    return J?.paymentBasis?J.paymentBasis.implicitPaymentIds.includes(H.id):!!J?.derivedFromDebtHistory
  };
  let se=null,ve=null,$=null,re=null;
  const Ee=()=>m("paymentCurrency").value,Se=()=>g.debtCurrency(h("paymentDebt").value),ye=H=>!!H?.loan||vh.has(H?.type)||!!H?.cardId||H?.type==="card",Ce=H=>b.default.rat(H).text().replace(".",",");
  function q(){
    const H=g.peek(),oe=h("paymentDebt").value,Fe=g.facade.getData("balance").debts.find(v=>v.id===oe),J=H.legacy.balance.payments?.find(v=>v.id===d.editingPayment),G=h("paymentDate").value||b.default.today(),ke=H.finance;
    let Ne=g.stateAt();
    if(ke.opening&&G<ke.opening.date&&Fe)Ne={
      available:!0,debts:{
        [oe]:Wr(H,Fe,G,J?.id)
      },loanPlans:{
        [oe]:{
          rows:Fe.loan?.plan.rows||[],paid:(H.legacy.balance.payments||[]).filter(v=>!v.voided&&v.debtId===oe&&v.id!==J?.id&&v.date<=G&&v.installmentId).map(v=>v.installmentId)
        }
      }
    };
    else if(ke.opening&&G>=ke.opening.date){
      const v=J&&ke.events.find(ne=>ne.id==="payment:"+J.id),Q={
        ...ke,events:ke.events.filter(ne=>ne.id!==v?.id&&(ne.date<G||ne.date===G&&(ne.order||0)<(v?.order??Number.MAX_SAFE_INTEGER)))
      };
      Ne=b.default.state(Q,G)
    }
    ke.opening&&G<ke.opening.date&&Fe?.cardId&&(Ne.cardDebt={
      [Fe.cardId]:Ne.debts[oe]
    });
    const _e=Fe?.cardId,we=_e?ke.statements.filter(v=>v.cardId===_e&&v.period+"-01"<=G).map(v=>b.default.statement({
      ...ke,events:ke.events.filter(Q=>Q.id!=="payment:"+J?.id)
    },v.id,G)).filter(v=>v.remaining.cmp(0)>0).sort((v,Q)=>(v.due||v.period).localeCompare(Q.due||Q.period)):[],et=Ne.available?Ne.loanPlans[oe]:null,yt=et?et.rows:Fe?.loan?.plan.rows||[],ct=J?.installmentId,Bt=new Set((et?.paid||[]).filter(v=>v!==ct)),M=ct?yt.find(v=>v.id===ct):yt.find(v=>!Bt.has(v.id)),ht=_e?qu(ke,_e,G,J?"payment:"+J.id:""):[],Re=m("cardPeriod").value,He=ht.find(v=>v.id===(Re||J?.cardPeriod))||ht.filter(v=>v.id<=G&&v.remaining.cmp(0)>0).at(-1)||ht.find(v=>v.id<=G)||ht[0],ot=we.find(v=>v.id===J?.statementId)||(ke.cards.find(v=>v.id===_e)?.cutDay?void 0:we[0]),Ft=Ne.cardDebt?.[_e]||b.default.rat("0"),De=He?.remaining.cmp(0)>0?He.remaining:Ft,rt=ot?.remaining||(De.cmp(Ft)>0?Ft:De),Nt=_e?{
      id:"",principal:rt.text(),interest:"0",fee:"0",total:rt.text()
    }:null;
    return{
      debt:Fe,old:J,snapshot:Ne,rows:yt,row:M||Nt,statement:ot,statements:we,autoPeriods:ht,auto:He,remaining:Ne.available&&(Ne.debts[oe]||Ne.cardDebt?.[_e||oe])||b.default.rat(Dt(Fe?.remaining||0))
    }
  }
  function _({
    reset:H=!1
  }
  ={}){
    S.hidden=!V()||!h("paymentDebt").value,m("replacementPlan").closest("label").hidden=!0;
    let oe;
    try{
      oe=q()
    }catch(ct){
      h("paymentError").textContent=ct.message,h("paymentSave").disabled=!0;
      return
    }
    if(!oe.debt)return;
    h("paymentSave").disabled=!1,h("paymentDebtName").textContent=oe.debt.name+" · Başlangıç: "+g.nativeMoney(oe.debt.initial,Se())+" · Ödenen Anapara: "+g.nativeMoney(b.default.rat(Dt(oe.debt.initial)).sub(oe.remaining).mul(100).round(),Se())+" · Kalan: "+g.nativeMoney(oe.remaining.mul(100).round(),Se());
    const Fe=$!==Ee();
    $=Ee();
    const J=ye(oe.debt),G=Ee()!==Se(),ke=J&&m("paymentMode").value==="early";
    se!==oe.debt.id&&(se=oe.debt.id,H=!0,m("includeInOpeningDebt").checked=U(oe.old),m("paymentMode").value="normal",m("paymentLate").checked=!1,m("paymentLateInterest").value="0",m("paymentDifferent").checked=!1),H&&!d.editingPayment&&(m("paymentLate").checked=!1,m("paymentLateInterest").value="0",m("paymentDifferent").checked=!1);
    const Ne=J&&m("paymentMode").value==="early",_e=!Ne&&!!oe.row?.combinedCost;
    D(h("paymentInterest"),_e?"Tahmini Finansman Maliyeti":"Faiz"),E.hidden=!J,m("paymentInstallment").closest("label").hidden=!J||Ne,m("paymentLate").closest("label").hidden=!J||Ne,m("paymentLateInterest").closest("label").hidden=!J||Ne||!m("paymentLate").checked,m("paymentDifferent").closest("label").hidden=!Ne,m("paymentInstallment").closest("label").childNodes[0].nodeValue=oe.debt.cardId?"Ekstre":"Taksit";
    const we=m("cardPeriod").closest("label");
    if(we.hidden=!oe.debt.cardId||Ne||!g.peek().finance.cards.find(ct=>ct.id===oe.debt.cardId)?.cutDay,!we.hidden){
      const ct=m("cardPeriod").value||oe.old?.cardPeriod||oe.auto?.id||"";
      m("cardPeriod").replaceChildren(...oe.autoPeriods.map(Bt=>new Option(Bt.id.split("-").reverse().join(".")+" · "+g.nativeMoney(Bt.remaining.mul(100).round(),"TRY"),Bt.id))),m("cardPeriod").value=oe.autoPeriods.some(Bt=>Bt.id===ct)?ct:oe.auto?.id||""
    }
    for(const ct of["paymentPrincipal","paymentInterest","paymentFees"])h(ct).closest("label").hidden=!J&&(ct!=="paymentPrincipal"||!G);
    if(h("paymentNextDue").closest("label").hidden=!J||Ne,_e&&(h("paymentFees").closest("label").hidden=!0),h("paymentPrincipal").readOnly=J,h("paymentInterest").readOnly=J&&!Ne,h("paymentFees").readOnly=J&&!Ne,!J){
      G&&Fe&&!d.editingPayment&&(h("paymentPrincipal").value=""),h("paymentTotal").readOnly=!1,h("paymentInterest").value="0",h("paymentFees").value="0",G||(h("paymentPrincipal").value=h("paymentTotal").value||"0"),m("installmentId").value="",m("paymentMode").value="normal";
      return
    }
    const et=b.default.fxAt(g.peek().finance,h("paymentDate").value||b.default.today())?.value,yt=ct=>Ee()===Se()?b.default.rat(ct):et?b.default.pair(ct,Se(),et)[Ee()]:null;
    if(Ne){
      if(m("installmentId").value="",h("paymentPrincipal").value=Ce(oe.remaining),!d.editingPayment&&ve!=="early"&&(h("paymentInterest").value="0",h("paymentFees").value="0"),!m("paymentDifferent").checked)try{
        const ct=oe.remaining.add(g.decimal(h("paymentInterest").value||"0",!0)).add(g.decimal(h("paymentFees").value||"0",!0)),Bt=yt(ct);
        h("paymentTotal").value=Bt?Bt.text(2).replace(".",","):""
      }catch{}
      h("paymentTotal").readOnly=!m("paymentDifferent").checked
    }else if(oe.row){
      const ct=oe.row;
      m("installmentId").replaceChildren(new Option(ct.id,ct.id)),m("installmentId").value=ct.id,m("paymentInstallment").value=oe.debt.cardId?oe.statement?oe.statement.period.split("-").reverse().join("."):oe.auto?.id?.split("-").reverse().join(".")||"Güncel Kart Borcu":String(oe.rows.findIndex(Bt=>Bt.id===ct.id)+1)+" / "+String(oe.rows.length),h("paymentPrincipal").value=Ce(ct.principal),h("paymentInterest").value=Ce(ct.interest),h("paymentFees").value=Ce(ct.fee||"0");
      try{
        const Bt=m("paymentLate").checked?g.decimal(m("paymentLateInterest").value||"0",!0):"0",M=yt(b.default.rat(ct.total).add(Bt));
        (!G||H||Fe||!h("paymentTotal").value.trim()||h("paymentTotal").value===re)&&(h("paymentTotal").value=M?M.text(2).replace(".",","):"",re=h("paymentTotal").value)
      }catch{}
      h("paymentTotal").readOnly=!G
    }else m("paymentInstallment").value="—",m("installmentId").value="",h("paymentTotal").value="",h("paymentTotal").readOnly=!0,h("paymentError").textContent="Bu kredi için ödenecek taksit planı bulunamadı. Borcu Düzenle üzerinden ödeme planını ekleyin.";
    ve=Ne?"early":"normal"
  }
  I.addEventListener("input",()=>_()),I.addEventListener("change",H=>{
    H.target!==h("paymentDebt")&&_()
  }),h("paymentDebt").addEventListener("change",()=>setTimeout(()=>_({
    reset:!0
  }),0));
  function j(){
    const H=q(),oe=ye(H.debt),Fe=oe&&m("paymentMode").value==="early";
    let J=H.remaining,G=[];
    if(H.debt.cardId&&Fe)for(const ke of H.statements){
      const Ne=ke.remaining.cmp(J)>0?J:ke.remaining;
      Ne.cmp(0)>0&&G.push({
        id:ke.id,principal:Ne.text()
      }),J=J.sub(Ne)
    }
    return{
      allocationEstimated:!Fe&&!!H.row?.estimated,combinedCost:!Fe&&!!H.row?.combinedCost,...H.debt.cardId?{
        cardId:H.debt.cardId,statementId:Fe?void 0:H.statement?.id,cardPeriod:!Fe&&!H.statement?m("cardPeriod").value||H.auto?.id:void 0,statementAllocations:Fe?G:[]
      }:{},early:Fe,nativeCurrency:Ee(),allocationCurrency:Se(),latePaid:oe&&!Fe&&m("paymentLate").checked,lateInterest:oe&&!Fe&&m("paymentLate").checked?g.decimal(m("paymentLateInterest").value||"0",!0):"0",manualSettlement:Fe&&m("paymentDifferent").checked,includeInOpeningDebt:V()?m("includeInOpeningDebt").checked:void 0
    }
  }
  return{
    reset(){
      se=null,ve=null,$=null,re=null,m("cardPeriod").value="",_({
        reset:!0
      })
    },sync:_,meta:j,hydrate(H){
      se=H.debtId,m("includeInOpeningDebt").checked=U(H),ve=H.early?"early":"normal",m("paymentMode").value=H.early?"early":"normal",m("cardPeriod").value=H.cardPeriod||"",m("paymentLate").checked=!!H.latePaid,m("paymentLateInterest").value=String(H.lateInterest||"0").replace(".",","),m("paymentDifferent").checked=!!H.manualSettlement,_(),h("paymentTotal").value=Ce(H.nativeAmount||Dt(H.total))
    },prepare(){
      _();
      const H=q();
      if(!H.debt.legacyOpeningOnly&&H.debt.date&&h("paymentDate").value<H.debt.date)throw Error("Ödeme tarihi borç tarihinden önce olamaz.");
      if(H.debt.unresolvedBalance)throw Error("Bu borcun başlangıç bakiyesi doğrulanamadı. Başlangıç Durumu kayıtlarını kontrol edin.");
      if(H.remaining.cmp(0)<=0)throw Error("Bu borç tamamen ödenmiş.");
      if(ye(H.debt)&&m("paymentMode").value==="normal"&&!H.row)throw Error("Bu kredi için ödenecek taksit planı bulunamadı. Borcu Düzenle üzerinden ödeme planını ekleyin.");
      if(m("paymentLate").checked&&b.default.rat(j().lateInterest).cmp(0)<=0)throw Error("Gecikme faizi tutarını girin.")
    }
  }
}