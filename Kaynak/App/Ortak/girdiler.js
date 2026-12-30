function gh(){
  const d=new WeakMap,g=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value");
  let k=0,I=!1;
  const y=O=>g.get.call(O),h=(O,w)=>g.set.call(O,String(w));
  function m(O){
    let w=String(O).trim().replace(/\s/g,"");
    return w.includes(",")&&(w=w.replace(/\./g,"").replace(",",".")),b.default.rat(w)
  }
  function D(O){
    if(!String(O).trim())return"";
    try{
      return m(O).text(2).replace(".",",")
    }catch{
      return String(O)
    }
  }
  function P(O){
    if(O.dataset.rulesMoneyDisplay!==void 0||O.closest(".rules-opening-dialog")||!["text","number"].includes(O.type)||O.type==="number")return!1;
    const w=O.id.split("--").at(-1),V=O.dataset.rulesField;
    return["lotPrice","lotManualPrice","lotQuantity"].includes(w)||["loanTotal","paymentInstallment"].includes(V)?!1:O.inputMode==="decimal"||!!O.dataset.planKey&&O.dataset.planKey!=="date"
  }
  function B(O){
    const{
      source:w,display:V
    }
    =O;
    for(const U of["readOnly","disabled","required","placeholder","title"])V[U]!==w[U]&&(V[U]=w[U]);
    for(const U of["aria-label","aria-describedby","aria-invalid"]){
      const se=w.getAttribute(U);
      se===null?V.hasAttribute(U)&&V.removeAttribute(U):V.getAttribute(U)!==se&&V.setAttribute(U,se)
    }
    O.edited||h(V,D(y(w)))
  }
  function C(O){
    if(!O.edited)return;
    const w=y(O.source),V=D(y(O.display));
    h(O.source,V),h(O.display,V),O.edited=!1,V!==w&&O.source.dispatchEvent(new Event("input",{
      bubbles:!0
    }))
  }
  function x(O){
    let w=d.get(O);
    if(w){
      B(w);
      return
    }
    if(O.hidden)return;
    const V=document.activeElement===O,U=O.cloneNode(!1);
    for(const ve of[...U.attributes])(ve.name==="id"||ve.name==="name"||ve.name.startsWith("data-"))&&U.removeAttribute(ve.name);
    U.id="rules-money-display-"+ ++k,U.dataset.rulesMoneyDisplay="",U.hidden=!1,O.after(U),O.hidden=!0;
    const se=O.closest("label");
    se&&(se.htmlFor=U.id),w={
      source:O,display:U,edited:!1
    },d.set(O,w),Object.defineProperty(O,"value",{
      configurable:!0,enumerable:!0,get(){
        return y(O)
      },set(ve){
        h(O,ve),w.edited||h(U,D(y(O)))
      }
    }),O.focus=ve=>U.focus(ve),O.select=()=>U.select(),O.setSelectionRange=(...ve)=>U.setSelectionRange(...ve),U.addEventListener("input",ve=>{
      ve.stopPropagation(),w.edited=!0,h(O,y(U)),O.dispatchEvent(new Event("input",{
        bubbles:!0
      }))
    }),U.addEventListener("change",ve=>{
      ve.stopPropagation(),C(w),O.dispatchEvent(new Event("change",{
        bubbles:!0
      }))
    }),U.addEventListener("blur",()=>C(w)),B(w),V&&U.focus()
  }
  function E(){
    for(const O of document.querySelectorAll("dialog.tx-dialog[open] input"))P(O)&&x(O)
  }
  function S(){
    I||(I=!0,queueMicrotask(()=>{
      I=!1,E()
    }))
  }
  new MutationObserver(S).observe(document.body,{
    subtree:!0,childList:!0,attributes:!0,attributeFilter:["open","readonly","disabled","value","placeholder","title","aria-label","aria-invalid"]
  }),document.addEventListener("submit",O=>{
    if(O.target.closest("dialog.tx-dialog"))for(const w of O.target.querySelectorAll("input")){
      const V=d.get(w);
      V&&C(V)
    }
  },!0),document.addEventListener("reset",O=>queueMicrotask(()=>{
    for(const w of O.target.querySelectorAll("input")){
      const V=d.get(w);
      V&&(V.edited=!1,B(V))
    }
  }),!0),E()
}
function yh(d,g){
  const k=new Map;
  function I(m,D=0){
    if(!m||m.type!=="valuation"||m.assetId!==g||m.voided)return;
    const P=m.rate?b.default.rat(m.rate).text():null,B=b.default.rat(m.amount).text(),C=m.currency||"TRY",x=JSON.stringify([m.date,B,C,P]),E=k.get(x);
    k.set(x,{
      date:m.date,amount:B,currency:C,rate:P,recordedAt:Math.max(D,E?.recordedAt||0)
    })
  }
  for(const m of[...d.finance.archive,...d.finance.events])I(m);
  for(const m of d.finance.audit)I(m.old,m.at),I(m.new,m.at);
  const y=d.legacy.balance.assets.find(m=>m.id===g);
  y&&I({
    type:"valuation",assetId:g,date:y.valued,amount:Dt(y.value),currency:"TRY",rate:y.valuationHistoricalRate||Dt(y.rate,1e6)
  });
  const h=d.finance.opening?.assets.find(m=>m.id===g);
  return h&&![...k.values()].some(m=>m.date===(h.valued||d.finance.opening.date)&&m.amount===b.default.rat(h.value).text()&&m.currency===(h.currency||"TRY"))&&I({
    type:"valuation",assetId:g,date:h.valued||d.finance.opening.date,amount:h.value,currency:h.currency||"TRY"
  }),[...k.values()].sort((m,D)=>D.date.localeCompare(m.date)||D.recordedAt-m.recordedAt)
}