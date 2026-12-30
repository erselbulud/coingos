(function(Pr){
  "use strict";
  const Rn="coingos.displayCurrency.v1",Rs="coingos.usdtry.v1";
  function Ns({
    storage:ba=Pr.localStorage,fetchImpl:va=(...vr)=>Pr.fetch(...vr),now:Da=()=>Date.now(),onChange:Ua=()=>{},onError:Nn=()=>{}
  }
  ={}){
    let vr="USD",cr=null,bn="",Aa=0,Ir=null;
    try{
      const ha=ba?.getItem(Rn);
      ["USD","TRY"].includes(ha)&&(vr=ha);
      const ka=JSON.parse(ba?.getItem(Rs)||"null");
      ka?.version===1&&Number.isSafeInteger(ka.rateMicros)&&ka.rateMicros>0&&/^\d{4}-\d{2}-\d{2}$/.test(ka.date)&&Number.isFinite(ka.fetchedAt)&&ka.fetchedAt<=Da()+6e4&&(cr=ka.rateMicros,bn=ka.date,Aa=ka.fetchedAt)
    }catch{}
    const Mr=()=>({
      currency:vr,rateMicros:cr,date:bn,fetchedAt:Aa,loading:!!Ir
    });
    async function Ln(){
      if(Ir)return Ir;
      const ha=Pr.RulesMechanisms;
      return ha?.history?(Ir=(async()=>{
        await Promise.resolve();
        try{
          const ka=await ha.history.fx(ha.P.today());
          cr=ha.P.rat(ka.value).mul("1000000").round(),bn=ka.requestedDate||ka.date,Aa=Da()
        }catch{
          cr=null,bn="",Aa=0,Nn("USD/TL kuru alınamadı. TL tutarları kur gelene kadar — olarak gösteriliyor.")
        }finally{
          Ir=null,Ua(Mr())
        }
        return Mr()
      })(),Ir):cr&&Da()-Aa<36e5?Mr():(Ir=(async()=>{
        await Promise.resolve();
        const ka=new AbortController,Wr=setTimeout(()=>ka.abort(),1e4);
        try{
          const Qr=await va("https://api.frankfurter.dev/v2/rate/USD/TRY",{
            credentials:"omit",headers:{
              Accept:"application/json"
            },signal:ka.signal
          });
          if(!Qr.ok)throw Error("Kur alınamadı.");
          const Qa=await Qr.json(),ri=Math.round(Qa.rate*1e6);
          if(Qa.base!=="USD"||Qa.quote!=="TRY"||!/^\d{4}-\d{2}-\d{2}$/.test(Qa.date)||!Number.isSafeInteger(ri)||ri<=0)throw Error("Kur doğrulanamadı.");
          cr=ri,bn=Qa.date,Aa=Da();
          try{
            ba?.setItem(Rs,JSON.stringify({
              version:1,rateMicros:cr,date:bn,fetchedAt:Aa
            }))
          }catch{}
        }catch{
          Nn(cr?"Kur yenilenemedi; son alınan kur kullanılıyor.":"USD/TL kuru alınamadı. TL tutarları kur gelene kadar — olarak gösteriliyor.")
        }finally{
          clearTimeout(Wr),Ir=null,Ua(Mr())
        }
        return Mr()
      })(),Ua(Mr()),Ir)
    }
    function Fl(ha){
      if(!["USD","TRY"].includes(ha))return Promise.resolve(Mr());
      if(vr!==ha){
        vr=ha;
        try{
          ba?.setItem(Rn,ha)
        }catch{}
        Ua(Mr())
      }
      return ha==="TRY"?Ln():Promise.resolve(Mr())
    }
    function ai(ha,ka="USD"){
      return Number.isFinite(ha)?ka===vr||ha===0?ha:cr?ka==="USD"?ha*cr/1e6:ha*1e6/cr:null:null
    }
    function Pl(ha,ka="USD"){
      const Wr=ai(ha,ka);
      return Wr===null?"—":(Wr<0?"-":"")+(vr==="TRY"?"₺":"$")+Math.abs(Math.trunc(Wr/100)).toLocaleString("tr-TR",{
        maximumFractionDigits:0
      })
    }
    function vn(ha){
      if(!/^\d+(?:\.\d{1,18})?$/.test(String(ha)))return"—";
      let[ka,Wr=""]=String(ha).split("."),Qr=BigInt(ka)*10n**18n+BigInt(Wr.padEnd(18,"0"));
      if(vr==="TRY"){
        if(!cr&&Qr)return"—";
        Qr=(Qr*BigInt(cr||0)+500000n)/1000000n
      }
      const Qa=Qr.toString().padStart(19,"0"),ri=Qa.slice(0,-18).replace(/\B(?=(\d{3})+(?!\d))/g,"."),on=Qa.slice(-18).replace(/0+$/,"");
      return(vr==="TRY"?"₺":"$")+ri+(on?","+on:"")
    }
    return{
      state:Mr,setCurrency:Fl,refresh:Ln,convert:ai,money:Pl,unit:vn
    }
  }
  if(typeof module<"u"&&module.exports){
    module.exports={
      create:Ns
    };
    return
  }
  const Ll=()=>{
    Pr.dispatchEvent(new Event("coingos:currency-change"));
    for(const ba of document.querySelectorAll(".cloud-view-stage dialog[open]"))for(const va of ba.querySelectorAll('#unused,[id$="--inputAmount"],[id$="--lotPrice"],[id$="--tradePrice"],[id$="--assetValue"],[id$="--assetSaleAmount"],[id$="--debtRemaining"],[id$="--paymentTotal"]'))va.dispatchEvent(new Event("input",{
      bubbles:!0
    }));
    ti()
  },Sr=Pr.CoingosCurrency=Ns({
    onChange:Ll,onError:ba=>Pr.FinanceNotify?.(ba,!0)
  }),Ol='<button type="button" data-display-currency="TRY" aria-label="TL ile göster" aria-pressed="false">₺</button><button type="button" data-display-currency="USD" aria-label="Dolar ile göster" aria-pressed="true">$</button>';
  function ti(){
    const ba=Sr.state();
    for(const va of document.querySelectorAll(".cloud-view-stage .sidebar")){
      let Da=va.querySelector(".currency-switch");
      Da||(Da=document.createElement("div"),Da.className="currency-switch",Da.setAttribute("role","group"),Da.setAttribute("aria-label","Görüntüleme para birimi"),Da.innerHTML=Ol,va.append(Da)),Da.setAttribute("aria-busy",String(ba.loading)),Da.title=ba.rateMicros?"1 USD = "+(ba.rateMicros/1e6).toLocaleString("tr-TR",{
        maximumFractionDigits:6
      })+" TL · "+ba.date.split("-").reverse().join("."):"Görüntüleme Para Birimi";
      for(const Ua of Da.querySelectorAll("button"))Ua.setAttribute("aria-pressed",String(Ua.dataset.displayCurrency===ba.currency))
    }
    for(const va of document.querySelectorAll(".cloud-view-stage th")){
      if(Pr.RulesMechanisms?.headingText){
        delete va.dataset.currencyOriginal;
        const Da=document.createTreeWalker(va,NodeFilter.SHOW_TEXT);
        for(;
        Da.nextNode();
        ){
          const Ua=Da.currentNode,Nn=Pr.RulesMechanisms.headingText(Ua.nodeValue);
          Nn!==Ua.nodeValue&&(Ua.nodeValue=Nn)
        }
        continue
      }
      if(!va.dataset.currencyOriginal&&/\b(?:TL|USD|TRY)\b/.test(va.textContent)&&(va.dataset.currencyOriginal=va.textContent),va.dataset.currencyOriginal){
        const Da=va.dataset.currencyOriginal.replace(/\b(?:USD|TRY|TL)(?:\s*\/\s*(?:USD|TRY|TL))?\b/g,ba.currency==="TRY"?"TL":"USD");
        va.textContent!==Da&&(va.textContent=Da)
      }
    }
    for(const va of document.querySelectorAll(".cloud-view-stage .tx-conversion > span")){
      const Da=va.textContent.replace(/\b(?:USD|TRY|TL)\b/g,ba.currency==="TRY"?"TL":"USD").replace(/(?:Dolar|TL) karşılığı/i,ba.currency==="TRY"?"TL karşılığı":"Dolar karşılığı");
      Da!==va.textContent&&(va.textContent=Da)
    }
  }
  document.addEventListener("click",ba=>{
    const va=ba.target.closest?.("[data-display-currency]");
    va&&(ba.preventDefault(),Sr.setCurrency(va.dataset.displayCurrency))
  }),new MutationObserver(ti).observe(document.documentElement,{
    childList:!0,subtree:!0
  }),Pr.addEventListener("DOMContentLoaded",()=>{
    ti(),!Pr.RulesRuntime&&Sr.state().currency==="TRY"&&Sr.refresh()
  },{
    once:!0
  })
})(globalThis);