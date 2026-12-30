function ql({
  title:d,valueId:g="",noteId:k="",metric:I=""
}){
  const y=document.createElement("section");
  y.className="stat rules-info-card";
  const h=document.createElement("h2");
  h.className="stat-label",h.textContent=d;
  const m=document.createElement("div");
  m.className="stat-value",m.textContent="—";
  const D=document.createElement("div");
  return D.className="stat-note",g&&(m.id=g),k&&(D.id=k),I&&(m.dataset.incomeValue=I,D.dataset.incomeNote=I),y.append(h,m,D),y
}
function Ih(d){
  let g=null;
  const k=(I,y)=>{
    const h=I.getBoundingClientRect();
    return y.target===I&&(y.clientX<h.left||y.clientX>h.right||y.clientY<h.top||y.clientY>h.bottom)
  };
  document.addEventListener("pointerdown",I=>{
    const y=I.target.closest?.("dialog[open]");
    g=y&&k(y,I)?y:null
  },!0),document.addEventListener("click",I=>{
    const y=g;
    if(g=null,!y?.open||!k(y,I)||d()||y.querySelector('[data-rules-preparing="true"],[aria-busy="true"]'))return;
    const h=new Event("cancel",{
      cancelable:!0
    });
    y.dispatchEvent(h)&&y.close()
  },!0)
}
function Ah(){
  const d=I=>{
    if(!I.matches("dialog.tx-dialog"))return;
    if(I.classList.add("rules-standard-dialog"),I.querySelector(".rules-delete-summary")&&(I.classList.add("rules-delete-dialog"),!I.dataset.rulesDeleteStandard)){
      I.dataset.rulesDeleteStandard="true";
      const h=I.querySelector(".tx-delete-confirm");
      h&&(h.textContent="Sil")
    }
    const y=I.querySelector("form");
    if(!y){
      if(!I.querySelector(":scope>.rules-dialog-body")){
        const h=document.createElement("div");
        h.className="rules-dialog-body";
        const m=[...I.children].filter(D=>!D.matches(".tx-dialog-head,h2,.tx-dialog-actions,.tx-form-error"));
        m.length&&(I.insertBefore(h,m[0]),h.append(...m))
      }
      return
    }
    if(!(I.classList.contains("rules-debt-dialog")||I.classList.contains("rules-payment-dialog"))){
      if(!y.querySelector(":scope>.rules-dialog-body")){
        const h=document.createElement("div");
        h.className="rules-dialog-body";
        const m=[...y.children].filter(D=>!D.matches(".tx-dialog-actions,.tx-form-error"));
        m.length&&(y.insertBefore(h,m[0]),h.append(...m))
      }
      y.querySelectorAll("input:not([data-rules-money-display]),select,textarea").length>10&&I.classList.add("rules-large-dialog")
    }
  },g=I=>{
    for(const y of I.querySelectorAll("label.tx-field"))for(const h of y.childNodes){
      if(h.nodeType!==3)continue;
      const m=h.nodeValue.replace(/\s*[·:]\s*(?:TL|USD|TRY)(?:\s*\/\s*(?:TL|USD|TRY))?\s*$/,"");
      m!==h.nodeValue&&(h.nodeValue=m)
    }
  },k=()=>{
    for(const I of document.querySelectorAll("dialog.tx-dialog"))d(I),g(I)
  };
  new MutationObserver(k).observe(document.body,{
    subtree:!0,childList:!0,characterData:!0
  }),k()
}