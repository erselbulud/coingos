function Th(){
  const d=new Map;
  let g=null,k=0;
  function I(B=!1){
    if(!g)return;
    const{
      button:C,list:x
    }
    =g;
    g=null,x.hidePopover&&x.matches(":popover-open")&&x.hidePopover(),x.remove(),C.setAttribute("aria-expanded","false"),B&&C.focus()
  }
  function y(B,C){
    const x=B.selectedOptions[0]?.textContent||"Seçin";
    C.textContent!==x&&(C.textContent=x),C.disabled!==B.disabled&&(C.disabled=B.disabled),C.hidden!==B.hidden&&(C.hidden=B.hidden),C.setAttribute("aria-label",B.getAttribute("aria-label")||B.closest("label")?.firstChild?.textContent?.trim()||C.textContent)
  }
  function h(B,C){
    const x=Ce=>globalThis.CoingosI18n?.t(Ce)||Ce,E=document.createElement("div"),S=document.createElement("input"),O=document.createElement("div"),w=document.createElement("div");
    E.className="rules-select-options rules-select-searchable",E.id="rules-options-"+ ++k,E.setAttribute("popover","manual"),S.type="search",S.className="tx-input rules-select-search",S.placeholder=x(B.dataset.rulesSearchPlaceholder),S.setAttribute("aria-label",S.placeholder),S.setAttribute("role","combobox"),S.setAttribute("aria-expanded","true"),S.setAttribute("aria-autocomplete","list"),O.className="rules-select-search-results",O.id=E.id+"-results",O.setAttribute("role","listbox"),S.setAttribute("aria-controls",O.id),w.className="rules-select-no-results",w.textContent=x("Eşleşen varlık bulunamadı."),w.hidden=!0;
    const V=[...B.options].filter(Ce=>Ce.value&&!Ce.hidden&&!(B.dataset.rulesCreateOption==="true"&&Ce.value==="__new")),U=V.map((Ce,q)=>{
      const _=document.createElement("button");
      return _.type="button",_.className="rules-select-option",_.id=E.id+"-"+q,_.textContent=Ce.textContent,_.setAttribute("role","option"),_.setAttribute("aria-selected",String(Ce.selected)),_.disabled=Ce.disabled,_.onmousedown=j=>j.preventDefault(),_.onclick=()=>$(q),O.append(_),_
    }),se=document.createElement("button");
    se.type="button",se.className="rules-select-option",se.hidden=!0,se.onmousedown=Ce=>Ce.preventDefault(),se.onclick=()=>{
      B.dataset.rulesNewQuery=S.value.trim().toUpperCase(),B.value="__new",y(B,C),I(!0),B.dispatchEvent(new Event("change",{
        bubbles:!0
      }))
    },O.append(se);
    let ve=V.findIndex(Ce=>Ce.selected);
    ve<0&&(ve=0);
    function $(Ce){
      !V[Ce]||U[Ce].disabled||(B.value=V[Ce].value,y(B,C),I(!0),B.dispatchEvent(new Event("input",{
        bubbles:!0
      })),B.dispatchEvent(new Event("change",{
        bubbles:!0
      })))
    }
    function re(Ce){
      ve=Ce,U.forEach((_,j)=>_.classList.toggle("rules-select-cursor",ve===j)),S.setAttribute("aria-activedescendant",U[ve]?.id||"");
      const q=U.filter(_=>!_.hidden);
      O.scrollTop=Math.max(0,q.indexOf(U[ve])-2)*36
    }
    function Ee(){
      const Ce=S.value.trim().toLocaleLowerCase();
      U.forEach(_=>_.hidden=!_.textContent.toLocaleLowerCase().includes(Ce));
      const q=U.filter(_=>!_.hidden);
      se.hidden=B.dataset.rulesCreateOption!=="true"||!Ce||!/^[-a-z0-9._]{1,24}$/i.test(Ce),se.textContent=x("Yeni varlık ekle")+": "+S.value.trim().toUpperCase(),w.hidden=!!q.length||!se.hidden,O.style.height=Math.min(5,q.length+ +!se.hidden)*36+"px",re(U.findIndex(_=>!_.hidden&&!_.disabled))
    }
    S.oninput=Ee,E.onkeydown=Ce=>{
      if(!["ArrowDown","ArrowUp","Enter","Escape","Tab"].includes(Ce.key))return;
      if(Ce.key!=="Tab"&&Ce.preventDefault(),Ce.key==="Escape"||Ce.key==="Tab"){
        I(Ce.key==="Escape");
        return
      }
      if(Ce.key==="Enter"){
        ve<0&&!se.hidden?se.click():$(ve);
        return
      }
      const q=U.map((H,oe)=>({
        item:H,i:oe
      })).filter(H=>!H.item.hidden&&!H.item.disabled),_=q.findIndex(H=>H.i===ve),j=Math.max(0,Math.min(q.length-1,_+(Ce.key==="ArrowDown"?1:-1)));
      re(q[j]?.i??-1)
    },E.append(S,O,w),(B.closest("dialog")||document.body).append(E),E.showPopover&&E.showPopover(),g={
      select:B,button:C,list:E
    },C.setAttribute("aria-controls",E.id),C.setAttribute("aria-expanded","true");
    const Se=C.getBoundingClientRect(),ye=Math.min(5,U.length)*36+66;
    E.style.width=Math.min(Math.max(Se.width,240),innerWidth-16)+"px",E.style.left=Math.max(8,Math.min(Se.left,innerWidth-parseFloat(E.style.width)-8))+"px",E.style.top=Math.max(8,Math.min(Se.bottom+4,innerHeight-ye-8))+"px",O.style.height=Math.min(5,U.length)*36+"px",re(ve),S.focus()
  }
  function m(B,C){
    if(g?.button===C){
      I();
      return
    }
    if(I(),B.dataset.rulesSearch==="true"){
      h(B,C);
      return
    }
    const x=[...B.options].filter(Se=>!Se.hidden),E=document.createElement("div");
    E.className="rules-select-options",E.id="rules-options-"+ ++k,E.setAttribute("role","listbox"),E.setAttribute("popover","manual"),C.setAttribute("aria-controls",E.id),C.setAttribute("aria-expanded","true");
    let S=Math.max(0,x.indexOf(B.selectedOptions[0]));
    const O=x.map((Se,ye)=>{
      const Ce=document.createElement("button");
      return Ce.type="button",Ce.className="rules-select-option",Ce.id=E.id+"-"+ye,Ce.setAttribute("role","option"),Ce.setAttribute("aria-selected",String(Se.selected)),Ce.disabled=Se.disabled||Se.parentElement?.disabled,Ce.textContent=Se.textContent,Ce.addEventListener("mousedown",q=>q.preventDefault()),Ce.onclick=()=>V(ye),E.append(Ce),Ce
    });
    function w(Se){
      S=Math.max(0,Math.min(O.length-1,Se)),O.forEach((ye,Ce)=>ye.classList.toggle("rules-select-cursor",S===Ce)),E.setAttribute("aria-activedescendant",O[S]?.id||""),E.scrollTop=Math.max(0,Math.min(S-2,O.length-5))*36
    }
    function V(Se){
      !x[Se]||O[Se].disabled||(B.value=x[Se].value,y(B,C),I(!0),B.dispatchEvent(new Event("input",{
        bubbles:!0
      })),B.dispatchEvent(new Event("change",{
        bubbles:!0
      })))
    }
    (B.closest("dialog")||B.closest("[data-language-menu]")||document.body).append(E),E.showPopover&&E.showPopover(),g={
      select:B,button:C,list:E
    };
    const se=C.getBoundingClientRect(),ve=Math.min(5,O.length)*36+2;
    let $=Math.max(se.width,150);
    (B.id==="categoryFilter"||B.id.endsWith("--categoryFilter"))&&(E.style.width="max-content",$=Math.max($,Math.ceil(E.getBoundingClientRect().width)),E.classList.add("rules-category-options")),E.style.width=Math.min($,innerWidth-16)+"px",E.style.height=ve+"px",E.style.left=Math.max(8,Math.min(se.left,innerWidth-parseFloat(E.style.width)-8))+"px",E.style.top=Math.max(8,Math.min(se.bottom+4,innerHeight-ve-8))+"px",E.tabIndex=-1,E.focus(),w(S);
    let re="",Ee;
    E.onkeydown=Se=>{
      if(["ArrowDown","ArrowUp","Home","End","Enter"," ","Escape","Tab"].includes(Se.key)){
        if(Se.key!=="Tab"&&Se.preventDefault(),Se.key==="Escape"||Se.key==="Tab"){
          I(Se.key==="Escape");
          return
        }
        if(Se.key==="Enter"||Se.key===" "){
          V(S);
          return
        }
        let ye=Se.key==="Home"?0:Se.key==="End"?O.length-1:S+(Se.key==="ArrowDown"?1:-1);
        for(;
        ye>=0&&ye<O.length&&O[ye].disabled;
        )ye+=Se.key==="ArrowUp"?-1:1;
        w(ye)
      }else if(Se.key.length===1){
        clearTimeout(Ee),re+=Se.key.toLocaleLowerCase("tr");
        const ye=x.findIndex(Ce=>Ce.textContent.toLocaleLowerCase("tr").startsWith(re));
        ye>=0&&w(ye),Ee=setTimeout(()=>re="",700)
      }
    }
  }
  function D(){
    for(const B of document.querySelectorAll("select:not([multiple])")){
      if(B.size>1)continue;
      let C=d.get(B);
      C||(C=document.createElement("button"),C.type="button",C.className=B.className+" dropdown-control rules-select-trigger",C.style.cssText=B.style.cssText,C.setAttribute("role","combobox"),C.setAttribute("aria-haspopup","listbox"),C.setAttribute("aria-expanded","false"),B.before(C),B.classList.add("rules-native-select"),B.tabIndex=-1,B.setAttribute("aria-hidden","true"),d.set(B,C),C.onclick=()=>m(B,C),C.onkeydown=x=>{
        ["ArrowDown","ArrowUp","Home","End"].includes(x.key)&&(x.preventDefault(),m(B,C))
      }),y(B,C)
    }
    for(const[B,C]of d)B.isConnected||(C.remove(),d.delete(B));
    g&&!g.select.isConnected&&I()
  }
  document.addEventListener("pointerdown",B=>{
    g&&!g.list.contains(B.target)&&!g.button.contains(B.target)&&I()
  },!0),document.addEventListener("change",()=>queueMicrotask(D)),document.addEventListener("close",()=>I(),!0),window.addEventListener("resize",()=>I()),document.addEventListener("scroll",B=>{
    g&&!g.list.contains(B.target)&&I()
  },!0),window.addEventListener("coingos:language-change",()=>{
    I(),D()
  });
  let P=!1;
  return new MutationObserver(()=>{
    P||(P=!0,queueMicrotask(()=>{
      P=!1,D()
    }))
  }).observe(document.body,{
    childList:!0,subtree:!0,attributes:!0,attributeFilter:["hidden","disabled","selected"]
  }),{
    refresh:D,close:I
  }
}