var _s=d=>String(d??"").replace(/[&<>"']/g,g=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
})[g]);
function Eh(d,g){
  const k=d.document,I=k.getElementById("debtForm"),y=_=>I.querySelector('[data-rules-field="'+_+'"]'),h=I.querySelector("[data-rules-loan-fields]"),m=h.querySelector(".tx-fields");
  for(const _ of["loanModel","loanBankPlan"])y(_).closest("label").hidden=!0;
  m.insertAdjacentHTML("beforeend",'<label class="tx-field">Aylık Ödeme Tutarı<input class="tx-input" data-rules-field="loanMonthly" inputmode="decimal"></label><label class="tx-field">Toplam Borç<input class="tx-input" data-rules-field="loanTotal" readonly title="Taksitlerin Toplamı"></label>');
  const D=document.createElement("section");
  D.className="rules-loan-schedule",D.innerHTML='<div class="rules-loan-plan-actions"><button type="button" class="tx-button tx-secondary" data-plan-toggle aria-expanded="false">Ödeme Planını Göster</button><button type="button" class="tx-button tx-secondary" data-plan-import>Ödeme Planını Toplu Ekle</button><input type="file" accept=".json,application/json" hidden data-plan-file></div><p class="balance-help" data-plan-note role="status"></p><div data-plan-panel hidden><div class="rules-loan-plan-table"><table class="tx-table"><thead><tr><th>No</th><th>Taksit Tarihi</th><th>Taksit Tutarı</th><th>Anapara</th><th>Faiz</th><th>Fon / Vergi</th><th>Kalan Anapara</th><th>Durum</th><th></th></tr></thead><tbody></tbody></table></div><details class="rules-loan-json-help"><summary>JSON Formatı</summary><p>Tutarlar borcun para birimindedir. Kalan anapara ve durum otomatik hesaplanır; JSON ödeme oluşturmaz.</p><code></code></details></div>',D.querySelector("code").textContent=JSON.stringify({
    installments:[{
      no:1,date:"2027-01-15",total:"1100",principal:"1000",interest:"80",tax:"20"
    }]
  },null,2),h.append(D);
  let P=[],B=!1,C=!1,x=!1,E=null,S="",O=[],w=new Set,V=new Map,U=0,se=0;
  const ve=()=>{
    const _=g.decimal(k.getElementById("debtInitial").value),j=g.decimal(y("loanDeductions").value||"0",!0),H=g.decimal(y("loanInsurance").value||"0",!0);
    return{
      gross:_,net:b.default.rat(_).sub(j).sub(H).text(),deductions:j,insurance:H,monthlyRate:y("loanRate").value.trim()?g.decimal(y("loanRate").value,!0):void 0,months:Number(y("loanMonths").value),firstDate:y("loanFirstDate").value,borrowingDate:k.getElementById("debtValued").value,monthly:y("loanMonthly").value.trim()?_r(y("loanMonthly").value):null
    }
  },$=_=>{
    try{
      return new Intl.NumberFormat("tr-TR",{
        maximumFractionDigits:2
      }).format(Number(b.default.rat(_).text()))
    }catch{
      return"—"
    }
  },re=()=>{
    C=!0
  };
  function Ee(){
    return ns({
      ...ve(),locked:O
    }).rows
  }
  function Se(){
    try{
      const _=ve(),j=P.length?P.reduce((H,oe)=>H.add(oe.total||"0"),b.default.rat("0")):_.monthly&&_.months>0?b.default.rat(_.monthly).mul(String(_.months)):null;
      y("loanTotal").value=j?$(j.text()):""
    }catch{
      y("loanTotal").value=""
    }
  }
  function ye(){
    try{
      return P.length?(un(P,{
        ...ve(),locked:O
      }),P.some(_=>_.estimated)?"Tahmini Plan: Anapara ve toplam finansman maliyeti aylık taksitten hesaplanır. Bankanın kesin dağılımı değildir.":""):""
    }catch(_){
      return _.message
    }
  }
  function Ce(){
    D.querySelector("[data-plan-panel]").hidden=!x;
    const _=D.querySelector("[data-plan-toggle]");
    _.setAttribute("aria-expanded",String(x)),_.textContent=x?"Ödeme Planını Gizle":"Ödeme Planını Göster",D.querySelectorAll("th")[4].textContent=P.some(oe=>oe.combinedCost)?"Finansman Maliyeti":"Faiz";
    const j=D.querySelector("[data-plan-note]");
    if(j.textContent=ye(),j.classList.toggle("rules-plan-invalid",!!j.textContent&&!j.textContent.startsWith("Tahmini Plan:")),Se(),!x)return;
    let H;
    try{
      H=b.default.rat(ve().gross)
    }catch{
      H=b.default.rat("0")
    }
    D.querySelector("tbody").innerHTML=P.map((oe,Fe)=>{
      try{
        H=H.sub(oe.principal||"0")
      }catch{}
      const J=(g.peek().legacy.balance.payments||[]).some(Ne=>Ne.debtId===E&&!Ne.voided&&Ne.installmentId===oe.id),G=w.has(oe.id),ke=(Ne,_e="text")=>"<td>"+(G?'<input class="tx-input" data-plan-row="'+Fe+'" data-plan-key="'+Ne+'" type="'+_e+'" value="'+_s(_e==="date"?oe[Ne]:String(oe[Ne]??"").replace(".",","))+'" aria-label="'+_s({
        date:"Taksit Tarihi",total:"Taksit Tutarı",principal:"Anapara",interest:"Faiz",fee:"Fon / Vergi"
      }
      [Ne])+'">':_s(_e==="date"?oe[Ne]?.split("-").reverse().join(".")||"—":oe.combinedCost&&Ne==="fee"?"—":$(oe[Ne])))+"</td>";
      return"<tr><td>"+String(Fe+1)+"</td>"+ke("date","date")+ke("total")+ke("principal")+ke("interest")+ke("fee")+"<td>"+_s($(H.text()))+"</td><td>"+(J?"Ödendi":"Ödenmedi")+'</td><td><button type="button" class="crypto-text-button" data-plan-edit="'+Fe+'" '+(J?'disabled title="Ödenmiş taksiti değiştirmek için ödeme kaydını düzenleyin."':"")+">"+(G?"Tamam":"Düzenle")+"</button></td></tr>"
    }).join("")
  }
  function q(){
    if(Se(),!I.closest("dialog").open)return;
    const _=[k.getElementById("debtInitial").value,y("loanDeductions").value,y("loanInsurance").value,y("loanMonths").value,y("loanFirstDate").value,y("loanRate").value,y("loanMonthly").value].join("|");
    if(_!==S){
      if(S=_,C=!0,!B)try{
        P=Ee()
      }catch{
        P=[]
      }
      x?Ce():Se()
    }
  }
  return D.querySelector("[data-plan-toggle]").onclick=()=>{
    if(!x&&!P.length)try{
      P=Ee()
    }catch(_){
      D.querySelector("[data-plan-note]").textContent=_.message;
      return
    }
    x=!x,Ce()
  },D.addEventListener("click",_=>{
    const j=_.target.closest("[data-plan-edit]");
    if(!j)return;
    const H=P[Number(j.dataset.planEdit)];
    O.some(oe=>oe.id===H.id)||(w.has(H.id)?(w.delete(H.id),V.get(H.id)!==JSON.stringify([H.principal,H.interest,H.fee])&&(delete H.estimated,delete H.combinedCost),V.delete(H.id)):(w.add(H.id),V.set(H.id,JSON.stringify([H.principal,H.interest,H.fee]))),Ce())
  }),D.addEventListener("input",_=>{
    const j=_.target;
    if(!j.dataset.planKey)return;
    const H=P[Number(j.dataset.planRow)];
    if(H){
      if(j.dataset.planKey==="date")H.date=j.value;
      else try{
        H[j.dataset.planKey]=_r(j.value)
      }catch{
        H[j.dataset.planKey]=j.value
      }
      B=!0,re(),Se()
    }
  }),D.addEventListener("change",_=>{
    _.target.dataset.planKey&&(D.querySelector("[data-plan-note]").textContent=ye())
  }),D.querySelector("[data-plan-import]").onclick=()=>D.querySelector("[data-plan-file]").click(),D.querySelector("[data-plan-file]").onchange=async _=>{
    const j=_.target.files[0];
    if(!j)return;
    const H=U,oe=++se;
    try{
      if(j.size>2e6)throw Error("JSON dosyası en fazla 2 MB olabilir.");
      const Fe=await j.text();
      if(U!==H||oe!==se||!I.closest("dialog").open)return;
      const J=ve();
      P=xu(Fe,{
        ...J,months:J.months||void 0,firstDate:J.firstDate||void 0,locked:O
      }).rows,B=!0,C=!0,J.months||(y("loanMonths").value=String(P.length)),J.firstDate||(y("loanFirstDate").value=P[0].date),J.monthly||(y("loanMonthly").value=P[0].total.replace(".",",")),y("loanModel").value="bank",y("loanBankPlan").value=JSON.stringify(P),x=!0,Ce(),g.notify("Ödeme planı forma aktarıldı. Kalıcı olması için Kaydet düğmesine basın.")
    }catch(Fe){
      D.querySelector("[data-plan-note]").textContent=Fe.message
    }finally{
      _.target.value=""
    }
  },I.addEventListener("input",_=>{
    _.target.closest(".rules-loan-schedule")||q()
  }),I.addEventListener("change",_=>{
    _.target.closest(".rules-loan-schedule")||q()
  }),{
    refresh:q,reset(_){
      U++,E=_?.id||null,P=b.default.clone(_?.loan?.plan.rows||[]),_?.loan?.plan.model==="equal-estimate"&&!P.some(H=>(g.peek().legacy.balance.payments||[]).some(oe=>oe.debtId===_.id&&!oe.voided&&oe.installmentId===H.id))&&(P=[]),B=_?.loan?.plan.model==="bank",C=!1,x=!1,w.clear(),V.clear(),y("loanMonthly").value=String(_?.loan?.monthlyPayment||P[0]?.total||_?.loan?.plan.rows[0]?.total||"").replace(".",",");
      const j=new Set((g.peek().legacy.balance.payments||[]).filter(H=>H.debtId===E&&!H.voided&&H.installmentId).map(H=>H.installmentId));
      O=b.default.clone(P.filter((H,oe)=>j.has(H.id)||oe<(_?.loan?.openingPaidThrough||0)).map(H=>({
        ...H,allocationEstimated:!!(g.peek().legacy.balance.payments||[]).find(oe=>oe.debtId===E&&!oe.voided&&oe.installmentId===H.id&&oe.allocationEstimated&&oe.date>=(g.peek().finance.opening?.date||"0000-01-01"))
      }))),S=[k.getElementById("debtInitial").value,y("loanDeductions").value,y("loanInsurance").value,y("loanMonths").value,y("loanFirstDate").value,y("loanRate").value,y("loanMonthly").value].join("|"),_?.loan&&!P.length&&(C=!0),Ce()
    },unchanged:()=>!C,settings:ve,plan(){
      P.length||(P=Ee());
      const _=ve();
      if(!_.monthly)throw Error("Aylık ödeme tutarını girin.");
      if(!Number.isInteger(_.months)||_.months<1||_.months>600)throw Error("Vade ve ilk ödeme tarihini girin.");
      const j=un(P,{
        ..._,locked:O
      });
      return P.some(H=>H.estimated)&&(j.model="payment-estimate",j.estimated=!0,j.combinedCost=!0,j.method="level-payment-implied-cost",j.rows=j.rows.map((H,oe)=>({
        ...H,...P[oe].estimated?{
          estimated:!0,combinedCost:!!P[oe].combinedCost
        }:{}
      }))),j
    }
  }
}