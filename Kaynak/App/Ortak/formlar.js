function Gs(d){
  const g=Th(),k=Sh(d);
  globalThis.CoingosDropdowns=g,d.periods=k;
  const I=new Map;
  let y=null,h=null,m=!1,D=null,P=null;
  const B=()=>globalThis.CoingosCurrency?.state().currency||"USD",C=(v,Q=B())=>{
    if(v==null)return"—";
    const ne=v instanceof b.default.R?v:b.default.rat(String(v));
    return(ne.cmp(0)<0?"-":"")+(Q==="TRY"?"₺":"$")+Math.abs(Math.trunc(Number(ne.text()))).toLocaleString("tr-TR")
  },x=v=>v?C(v[B()]):"—";
  Ah(),gh(),bh(),Ih(()=>m||!!D||!!P||d.busy());
  const E=Ql(d,{
    format:C,pair:x
  }),S=_h(d,{
    modal:w,field:Ca,select:mr,flag:Ur,esc:da,inputText:rr,format:C
  });
  function O(v){
    const Q=d.peek().finance,ne=v.context||{};
    return v.kind==="form"?d.peek().legacy[v.section][v.collection]?.find(ie=>ie.id===v.entityId)||null:v.action==="opening"?Q.opening:v.action==="card"?Q.cards.find(ie=>ie.id===ne.id)||null:v.action==="statement"?Q.statements.find(ie=>ie.id===ne.id)||null:v.action==="statement-payment"?[...Q.events,...Q.archive].find(ie=>ie.id===ne.eventId)||null:v.action==="refund"?{
      source:[...Q.events,...Q.archive].find(ie=>ie.id===ne.id)||null,refund:[...Q.events,...Q.archive].find(ie=>ie.id===ne.eventId)||null
    }:null
  }
  function w(v,Q,ne,{
    label:ie="Kaydet",onOpen:ae,draft:le
  }
  ={}){
    le&&(le={
      ...le,expected:b.default.clone(O(le))
    });
    const Be=document.createElement("dialog");
    Be.className="tx-dialog balance-wide-dialog",Be.innerHTML='<div class="tx-dialog-head"><h2>'+da(v)+'</h2><button type="button" class="tx-icon-button" data-rules-close aria-label="Kapat">✕</button></div><form class="tx-form" novalidate><div class="tx-fields">'+Q+'</div><p class="tx-form-error" role="alert"></p><div class="tx-dialog-actions"><button type="button" class="tx-button tx-secondary" data-rules-close>Vazgeç</button><button type="submit" class="tx-button tx-primary">'+da(ie)+"</button></div></form>",Be.__rulesDraft=le,Be.__rulesSubmit=ne,document.body.append(Be);
    const Pe=Ke=>Be.querySelector('[data-rules-field="'+Ke+'"]');
    for(const Ke of Be.querySelectorAll("[data-rules-close]"))Ke.onclick=()=>{
      m||Be.close()
    };
    return Be.addEventListener("cancel",Ke=>{
      m&&Ke.preventDefault()
    }),Be.addEventListener("close",()=>{
      y===Be&&(y=null),Be.remove()
    }),Be.querySelector("form").onsubmit=async Ke=>{
      if(Ke.preventDefault(),m)return;
      const Ye=Be.querySelector("[role=alert]");
      Ye.textContent="",m=!0;
      try{
        await ne(Pe,Be),Be.close()
      }catch(Lt){
        if(le&&(navigator.onLine===!1||Lt.code==="offline-rate"||Lt instanceof TypeError))try{
          await d.store.draft({
            kind:"modal",...le,values:[...Be.querySelectorAll("[data-rules-field]")].map(Xt=>({
              field:Xt.dataset.rulesField,value:Xt.value,checked:Xt.checked
            }))
          }),Be.close()
        }catch(Xt){
          Ye.textContent=Xt.message
        }else Ye.textContent=Lt.message
      }finally{
        m=!1
      }
    },y=Be,P||Be.showModal(),ae?.(Pe,Be),Be
  }