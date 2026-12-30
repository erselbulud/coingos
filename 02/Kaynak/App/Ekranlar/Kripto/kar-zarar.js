var Zu=[["Tüm Zamanlar Durum","Kapalı ve açık işlemlerin kâr/zarar durumu"],["Güncel Durum","Açık işlemlerin kâr/zarar durumu"],["Gerçekleşen Durum","Kapalı işlemlerin kâr/zarar durumu"]],Ri=d=>globalThis.CoingosI18n?.t(d)||d,ed="coingos.crypto.rateMode";
function Ph(){
  try{
    return localStorage.getItem(ed)==="current"?"current":"historical"
  }catch{
    return"historical"
  }
}
function td(d,g,k,I){
  let y=d.cryptoCycle;
  if(!y){
    const h=d.document.getElementById("cryptoPnl"),m=h.parentElement;
    m.classList.add("rules-income-cycle","rules-crypto-cycle");
    const D=m.querySelector(".stat-label"),P=document.createElement("button");
    P.type="button",P.className="arrow";
    const B=document.createElement("div"),C=document.createElement("div");
    for(const E of[h,m.querySelector(".stat-note")])E.style.display="none";
    B.className="stat-value",C.className="stat-note";
    const x=document.createElement("div");
    x.className="tx-button tx-secondary crypto-rate-modes",x.setAttribute("role","group"),m.append(B,C,P),d.document.getElementById("addBasket").before(x),y=d.cryptoCycle={
      title:D,value:B,note:C,button:P,modes:x,...Wl(P),steps:0,mode:Ph()
    };
    for(const[E,S]of[["historical","İşlem Kuru"],["current","Bugünün Kuru"]]){
      const O=document.createElement("button");
      O.type="button",O.dataset.mode=E,O.textContent=Ri(S),O.onclick=()=>{
        y.mode=E;
        try{
          localStorage.setItem(ed,E)
        }catch{}
        I()
      },x.append(O)
    }
    P.onclick=()=>{
      y.steps++,ad(y)
    }
  }
  y.currency=g,y.values=k,ad(y)
}
function ad(d){
  const g=d.steps%3,[k,I]=Zu[g],{
    text:y,sign:h
  }
  =d.values[g][d.currency==="TRY"?d.mode:"historical"];
  d.modes.hidden=d.currency!=="TRY",d.modes.setAttribute("aria-label",Ri("TL hesaplama yöntemi"));
  for(const m of d.modes.children)m.setAttribute("aria-pressed",String(m.dataset.mode===d.mode));
  d.title.textContent=Ri(k),d.note.textContent=Ri(I),d.value.textContent=y,d.value.classList.toggle("portfolio-positive",h>0),d.value.classList.toggle("portfolio-negative",h<0),d.value.setAttribute("aria-label",y+(h?" "+Ri(h>0?"Kâr":"Zarar"):"")),d.button.setAttribute("aria-label",Ri("Sonraki bilgiyi göster")),d.arcs.forEach((m,D)=>m.classList.toggle("is-active",D===g)),d.pointer.style.transform="rotate("+d.steps*120+"deg)"
}