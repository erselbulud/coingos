var lh=new Set(["coingos","persbalance","google","firebase","json","usd","try","tl","usdt","etf","api","yahoo","gate","tefas","xau","usd/tl","usd/try","usdt/usd"]),Mu=d=>d.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Gl=[...ii.keys()].sort((d,g)=>g.length-d.length),_u=new RegExp("(?<![\\p{L}\\p{N}_])(?:"+Gl.map(d=>Mu(d).replace(/i/g,"[iIİı]")).join("|")+")(?![\\p{L}\\p{N}_])","giu");
function si(d,g="tr"){
  if(!d||!/[a-zA-ZçğıöşüÇĞİÖŞÜ]/.test(d))return d;
  const k=g==="en"?1:0,I=ii.get(Pn(d)),y=(h,m)=>h===h.toLocaleUpperCase("tr")&&/[A-ZÇĞİÖŞÜ]/.test(h)?m.toLocaleUpperCase(g==="tr"?"tr-TR":"en-GB"):m;
  return I?d.replace(d.trim(),y(d.trim(),I[k])):d.replace(_u,h=>y(h,ii.get(Pn(h))?.[k]||h))
}
function Ul(){
  if(globalThis.CoingosI18n)return globalThis.CoingosI18n;
  let d="tr";
  try{
    d=localStorage.getItem("coingos.language")==="en"?"en":"tr"
  }catch{}
  const g=new WeakMap,k=new WeakMap,I=new Set,y=new WeakMap,h="script,style,code,pre,kbd,samp,[data-i18n-user],#cloudDisplayName,#cloudIdentity,.cloud-avatar,.transaction-title,.balance-title,.crypto-basket h3,.crypto-basket-manager-item strong,.rules-select-trigger,.rules-select-option";
  function m($){
    const re=$.parentElement;
    return!re||re.closest(h)||re.matches(".tx-description")||re.closest("td")?.querySelector(".crypto-ticker")===re||re.matches(".crypto-basket-manager-item small")&&globalThis.RulesMechanisms?.peek?.().legacy.cryptoBook.baskets.some(ye=>ye.risk&&ye.risk===$.nodeValue)?!0:(globalThis.RulesMechanisms?.peek?.()?.legacy,!1)
  }
  function D($){
    const re=$.parentElement,Ee=globalThis.RulesMechanisms?.peek?.()?.legacy;
    if(!Ee||!re)return[];
    if(re.matches("[data-edit],[data-delete]")){
      const Se=[...Ee.income?.records||[],...Ee.expenses?.records||[]].find(ye=>ye.id===(re.dataset.edit||re.dataset.delete));
      return Se?.description?[Se.description]:[]
    }
    if(re.matches("option")){
      if(![...Ee.cryptoBook?.baskets||[],...Ee.cryptoBook?.lots||[],...Ee.balance?.assets||[],...Ee.balance?.debts||[],...globalThis.RulesMechanisms.peek().finance.cards||[],...globalThis.RulesMechanisms.peek().finance.statements||[]].some(ye=>ye.id===re.value))return[]
    }else if(!re.closest(".tx-delete-text,.tx-description,.rules-credit-statements,.tx-dialog h2,.crypto-basket,.balance-timeline-row,.balance-sub,[id$=paymentDebtName],[id$=debtRows] td:nth-child(2)"))return[];
    return[...Ee.income?.records||[],...Ee.expenses?.records||[],...Ee.balance?.assets||[],...Ee.balance?.debts||[],...Ee.cryptoBook?.baskets||[],...globalThis.RulesMechanisms.peek().finance.cards||[]].flatMap(Se=>[Se.description,Se.name,Se.creditor,Se.risk]).filter(Boolean).sort((Se,ye)=>ye.length-Se.length)
  }
  function P($,re){
    const Ee=[];
    let Se=$;
    const ye=re.parentElement.dataset;
    if(ye.i18nTr&&ye.i18nEn)return d==="en"?ye.i18nEn:ye.i18nTr;
    const Ce=re.parentElement.matches("h2")&&re.parentElement.closest(".tx-dialog")&&!$.includes(" · ")?[]:D(re);
    for(const j of Ce)if(Se.includes(j)){
      const H=""+Ee.length+"";
      Se=Se.split(j).join(H),Ee.push(j)
    }
    d==="en"&&(Se=Se.replace(/^(\d{2}\.\d{2}\.\d{4}) tarihine uygun değerlemeler$/,"Valuation as of $1").replace(/^(.+) işlemini düzenle$/,"Edit transaction “$1”").replace(/^(.+) işlemini sil$/,"Delete transaction “$1”")),Se=si(Se,d),(re.parentElement.closest("th,h1,h2,h3,.stat-label,.tx-conversion>span")||re.parentElement.closest("label.tx-field")&&!re.parentElement.closest("select,option,small,button"))&&(Se=bn(Se,d==="en"?"Exchange Rate":"Kur")),d==="en"&&/[çğıöşüÇĞİÖŞÜ]/.test(Se)&&!m(re)&&I.add($);
    const q=d==="tr"?"tr-TR":"en-GB";
    return re.parentElement.closest("th,h1,h2,h3,h4,h5,h6,.stat-label,.account-head>span:not(.account-icon),.goal-title")?Se=Se.replace(/[\p{L}\p{M}]+/gu,j=>lh.has(Pn(j))&&j===j.toLocaleUpperCase(q)?j:j.toLocaleLowerCase(q).replace(/^\p{L}/u,H=>H.toLocaleUpperCase(q))):re.parentElement.matches("label.tx-field")&&(Se=Se.toLocaleLowerCase(q).replace(/^(\s*)(\p{L})/u,(j,H,oe)=>H+oe.toLocaleUpperCase(q))),Se=Se.replace(/\uE000(\d+)\uE001/g,(j,H)=>Ee[Number(H)]),Se
  }
  function B($){
    if(m($))return;
    const re=$.nodeValue,Ee=g.get($),Se=Ee&&Ee.last===re?Ee.source:re,ye=P(Se,$);
    g.set($,{
      source:Se,last:ye
    }),ye!==re&&($.nodeValue=ye)
  }
  function C($){
    if($.matches("option")&&!$.hasAttribute("value")&&$.setAttribute("value",$.value),$.matches("input[type=date],input[type=month]")&&$.lang!==d&&($.lang=d),$.closest(h))return;
    let re=k.get($);
    re||(re={},k.set($,re));
    for(const Ee of["aria-label","title","placeholder","alt"]){
      const Se=$.getAttribute(Ee);
      if(!Se||$.matches(".tx-description")&&Ee==="title")continue;
      const ye=re[Ee],Ce=ye&&ye.last===Se?ye.source:Se,q=P(Ce,{
        parentElement:$
      });
      re[Ee]={
        source:Ce,last:q
      },q!==Se&&$.setAttribute(Ee,q)
    }
    if($.matches("input[type=button],input[type=submit]")){
      const Ee=$.value,Se=re.value,ye=Se&&Se.last===Ee?Se.source:Ee,Ce=si(ye,d);
      re.value={
        source:ye,last:Ce
      },Ce!==Ee&&($.value=Ce)
    }
  }
  function x($){
    if($.nodeType===3){
      B($);
      return
    }
    if($.nodeType!==1&&$.nodeType!==9)return;
    $.nodeType===1&&C($);
    const re=document.createTreeWalker($,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
    for(;
    re.nextNode();
    ){
      const Ee=re.currentNode;
      Ee.nodeType===3?B(Ee):C(Ee)
    }
  }
  function E(){
    const $=document.getElementById("cloudAccountMenu");
    if(!$||$.querySelector("[data-language-menu]"))return;
    const re=document.createElement("div");
    re.className="rules-language-menu",re.dataset.languageMenu="",re.innerHTML='<label for="coingosLanguage">Dil</label><select id="coingosLanguage" class="dropdown-control" aria-label="Language"><option value="tr">Türkçe</option><option value="en">İngilizce</option></select>';
    const Ee=$.querySelector(".cloud-account-identity");
    Ee?Ee.after(re):$.prepend(re),re.addEventListener("click",Se=>Se.stopPropagation()),re.addEventListener("keydown",Se=>{
      Se.key!=="Escape"&&Se.stopPropagation()
    }),re.querySelector("select").addEventListener("change",Se=>V(Se.target.value)),O()
  }
  document.addEventListener("click",$=>{
    if(!$.target.closest?.('a[href$="expense-import-example.json"]'))return;
    $.preventDefault();
    const Ee=new Intl.DateTimeFormat("sv-SE",{
      timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
    }).format(new Date),Se=[{
      description:d==="en"?"Haircut":"Berber",date:Ee,category:"personal-care",amountTL:"350,00"
    },{
      description:d==="en"?"Groceries":"Market alışverişi",date:Ee,category:"food",amountTL:"1250,50"
    }],ye=URL.createObjectURL(new Blob([JSON.stringify(Se,null,2)],{
      type:"application/json"
    })),Ce=document.createElement("a");
    Ce.href=ye,Ce.download=d==="en"?"expense-example.json":"harcama-ornegi.json",Ce.click(),setTimeout(()=>URL.revokeObjectURL(ye),0)
  });
  function S(){
    for(const $ of document.querySelectorAll("input[type=file]")){
      if(y.has($)||$.matches("[data-plan-file]"))continue;
      const re=document.createElement("span");
      re.className="rules-file-control";
      const Ee=document.createElement("button");
      Ee.type="button",Ee.className="tx-button tx-secondary",Ee.textContent="Dosya Seç";
      const Se=document.createElement("span");
      Se.className="rules-file-name";
      const ye=()=>{
        const Ce=[...$.files||[]].map(q=>q.name).filter(Boolean).join(", ");
        Ce?(Se.dataset.i18nUser="",Se.textContent=Ce):(delete Se.dataset.i18nUser,Se.textContent="Dosya Seçilmedi")
      };
      Ee.onclick=()=>$.click(),re.append(Ee,Se),$.after(re),$.classList.add("rules-file-native"),$.tabIndex=-1,$.addEventListener("change",ye),$.form?.addEventListener("reset",()=>queueMicrotask(ye)),y.set($,re),ye()
    }
  }
  function O(){
    document.documentElement.lang=d;
    const $=document.getElementById("coingosLanguage");
    $&&$.value!==d&&($.value=d)
  }
  function w(){
    E(),S(),O(),x(document.body)
  }
  function V($){
    if(["tr","en"].includes($)){
      d=$,I.clear();
      try{
        localStorage.setItem("coingos.language",$)
      }catch{}
      w(),globalThis.dispatchEvent(new CustomEvent("coingos:language-change",{
        detail:{
          language:d
        }
      }))
    }
  }
  const U={
    get language(){
      return d
    },setLanguage:V,refresh:w,t:$=>si($,d),untranslated:()=>[...I],source:$=>g.get($)?.source??$.nodeValue
  };
  globalThis.CoingosI18n=U;
  let se=!1;
  const ve=new Set;
  return new MutationObserver($=>{
    for(const re of $)if(re.type==="characterData")ve.add(re.target);
    else if(re.type==="attributes")ve.add(re.target);
    else for(const Ee of re.addedNodes)ve.add(Ee);
    se||(se=!0,queueMicrotask(()=>{
      se=!1,E(),S();
      const re=[...ve];
      ve.clear();
      for(const Ee of re)Ee.isConnected&&x(Ee)
    }))
  }).observe(document.body,{
    subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["aria-label","title","placeholder","alt"]
  }),globalThis.addEventListener("storage",$=>{
    $.key==="coingos.language"&&V($.newValue==="en"?"en":"tr")
  }),w(),U
}