function Bh(d){
  if(d.file!=="Finance-Crypto.html")return;
  const g=d.document.getElementById("refreshCryptoPrices");
  if(!g)return;
  g.classList.add("rules-price-refresh");
  const k=d.document.createElement("span");
  k.className="rules-price-refresh-label",k.append(...g.childNodes);
  const I=d.document.createElement("span");
  I.className="rules-price-refresh-flow",I.setAttribute("aria-hidden","true"),I.innerHTML='<span class="rules-price-coin rules-price-bitcoin">₿</span><span class="rules-price-coin rules-price-ethereum"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1 5.5 12 12 15.5 18.5 12 12 1Zm0 16L5.5 13.5 12 23l6.5-9.5L12 17Z" fill="currentColor"/></svg></span><span class="rules-price-coin rules-price-solana"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h16l-3 3H2l3-3Zm1 6h16l-3 3H3l3-3Zm-1 6h16l-3 3H2l3-3Z" fill="currentColor"/></svg></span>',g.append(k,I);
  const y=d.document.createElement("span");
  y.className="rules-price-refresh-status",y.setAttribute("role","status"),y.setAttribute("aria-live","polite"),g.after(y);
  let h;
  window.addEventListener("coingos:crypto-price-refresh",m=>{
    clearTimeout(h);
    const D=m.detail.phase==="start",P=!!m.detail.refreshCounts?.failed||!!m.detail.error;
    g.classList.toggle("rules-price-refresh-loading",D),g.classList.toggle("rules-price-refresh-complete",!D&&!P),g.classList.toggle("rules-price-refresh-failed",!D&&P),g.setAttribute("aria-busy",String(D)),y.textContent=D?"Fiyatlar güncelleniyor…":Fu(m.detail,globalThis.CoingosI18n?.language),D||(h=setTimeout(()=>{
      g.classList.remove("rules-price-refresh-complete","rules-price-refresh-failed"),y.textContent=""
    },2200))
  })
}