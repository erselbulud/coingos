function Ch(d,{
  api:g,pair:k
}){
  const I=re=>d.document.getElementById(re),y=I("assetForm");
  if(!y)return;
  const h=I("assetDialog"),m=I("assetBuyFields"),D=I("assetSellFields"),P=I("assetSide").closest("label"),B=I("assetName").closest("label"),C=I("assetSaleSource").closest("label");
  h.classList.add("rules-asset-dialog"),m.classList.add("rules-asset-grid"),D.classList.add("rules-asset-grid");
  const x=document.createElement("div");
  x.className="rules-asset-heading";
  const E=document.createElement("div");
  E.className="rules-asset-identity",y.insertBefore(x,m),E.append(B,C),x.append(E,P);
  const S=y.querySelector("[data-rules-field=assetSaleFee]").closest("label");
  D.insertBefore(S,D.querySelector(".tx-conversion"));
  const O=document.createElement("div");
  O.className="rules-asset-options",D.after(O);
  for(const re of["estimatedAsset","openingAsset"])O.append(y.querySelector("[data-rules-field="+re+"]").closest("label"));
  I("assetPreview").closest(".tx-conversion").hidden=!0;
  const w=y.querySelector(":scope>.rules-dialog-body")||y,V=document.createElement("div");
  V.className="rules-asset-editor";
  const U=[...w.children].filter(re=>!re.matches(".tx-form-error,.tx-dialog-actions"));
  w.insertBefore(V,U[0]),V.append(...U);
  const se=document.createElement("section");
  se.className="rules-asset-history",se.hidden=!0,se.innerHTML='<h3>Değerleme Geçmişi</h3><div class="rules-asset-history-scroll" tabindex="0" role="region" aria-label="Değerleme Geçmişi"><table class="tx-table"><thead><tr><th>Değerleme Tarihi</th><th>Varlık Değeri</th></tr></thead><tbody></tbody></table><p class="tx-section-caption" hidden>Önceki değerleme kaydı bulunmuyor.</p></div>',V.after(se);
  function ve(){
    const re=I("assetSide").disabled&&I("assetSide").value!=="sell",Ee=re&&g.peek().legacy.balance.assets.find(Ce=>Ce.id===d.editingAsset);
    if(se.hidden=!Ee,h.classList.toggle("rules-asset-history-open",!!Ee),!Ee)return;
    const Se=yh(g.peek(),Ee.id),ye=se.querySelector("tbody");
    ye.replaceChildren();
    for(const Ce of Se){
      const q=document.createElement("tr"),_=document.createElement("td"),j=document.createElement("td");
      _.textContent=Ce.date.split("-").reverse().join(".");
      const H=globalThis.CoingosCurrency?.state().currency||"USD";
      j.textContent=Ce.currency===H?k({
        [H]:b.default.rat(Ce.amount)
      }):Ce.rate?k(b.default.pair(Ce.amount,Ce.currency,Ce.rate)):"—",q.append(_,j),ye.append(q)
    }
    se.querySelector("table").hidden=!Se.length,se.querySelector("p").hidden=!!Se.length
  }
  function $(){
    const re=I("assetSide").value==="sell";
    B.hidden=re,C.hidden=!re,O.hidden=re,ve()
  }
  return I("assetSide").addEventListener("change",$),window.addEventListener("coingos:currency-change",ve),$(),{
    sync:$,refreshHistory:ve
  }
}
function bh(){
  let d=!1;
  const g=new WeakSet,k=typeof ResizeObserver=="function"?new ResizeObserver(I):{
    observe(){}
  };
  function I(){
    d||(d=!0,requestAnimationFrame(()=>{
      d=!1,y()
    }))
  }
  function y(){
    for(const h of document.querySelectorAll(".tx-table-wrap")){
      if(h.closest("dialog"))continue;
      const m=h.querySelector("table");
      if(!m)continue;
      const D={
        transactionRows:6,cryptoRows:12,assetRows:7,debtRows:8,paymentRows:6,holdingsRows:6,tradeRows:7
      },P=D[m.tBodies[0]?.id.split("--").at(-1)],B=m.tHead?.rows[0]?.cells[P];
      if(B){
        B.classList.add("rules-actions-column");
        const E=globalThis.CoingosI18n?.language==="en"?"TRANSACTIONS":"İŞLEMLER";
        B.textContent!==E&&(B.textContent=E)
      }
      for(const E of m.tBodies)for(const S of E.rows){
        const O=[...S.cells].find(w=>w.querySelector(".tx-row-actions,.debt-row-actions,.crypto-row-actions"));
        O&&(O.classList.add("rules-actions-column"),m.tHead?.rows[0]?.cells[O.cellIndex]?.classList.add("rules-actions-column"))
      }
      g.has(m)||(g.add(m),k.observe(m));
      const C=[...m.tBodies].flatMap(E=>[...E.rows]).filter(E=>!E.hidden&&getComputedStyle(E).display!=="none");
      if(!m.getBoundingClientRect().height)continue;
      const x=C.length>10;
      if(h.classList.toggle("rules-ledger-scroll",x),x){
        const E=Math.ceil(C[9].getBoundingClientRect().bottom-m.getBoundingClientRect().top);
        h.style.maxHeight=E+"px",h.tabIndex=0,h.setAttribute("role","region"),h.hasAttribute("aria-label")||h.setAttribute("aria-label","Hareket Listesi")
      }else h.dataset.rulesLimited&&(h.style.removeProperty("max-height"),h.removeAttribute("tabindex"),h.removeAttribute("role"),h.removeAttribute("aria-label"),h.scrollTop=0);
      h.dataset.rulesLimited=x?"true":""
    }
  }
  new MutationObserver(I).observe(document.body,{
    subtree:!0,childList:!0,characterData:!0
  }),window.addEventListener("resize",I),window.addEventListener("coingos:language-change",I),I()
}