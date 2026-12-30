function Ir({
  views:t,accountControl:e,globals:a,canNavigate:r,onBlocked:n,onError:i
}){
  let s=document,o=window,u=new Map,p=null,c=!1,R=!1,F=s.createElement("div");
  F.className="cloud-view-host",F.id="cloudViewHost";
  let Y=[],ce=!1,te=()=>o.innerWidth<=720;
  function T(){
    if(!p)return;
    let W=te(),L=W&&ce,A=p.stage.querySelector(".sidebar"),z=p.stage.querySelector("[data-mobile-menu-toggle]"),Z=p.stage.querySelector(".mobile-menu-backdrop"),ge=p.stage.querySelector("main");
    p.stage.classList.toggle("mobile-menu-open",L),s.body.classList.toggle("mobile-navigation-open",L),z.setAttribute("aria-expanded",String(L)),z.setAttribute("aria-label",L?"Menüyü Kapat":"Menüyü Aç"),Z.hidden=!L,A.inert=W&&!L,ge.inert=L,W&&!L?A.setAttribute("aria-hidden","true"):A.removeAttribute("aria-hidden"),L?(A.setAttribute("role","dialog"),A.setAttribute("aria-modal","true")):(A.removeAttribute("role"),A.removeAttribute("aria-modal"))
  }
  function me(W=!0){
    let L=ce;
    ce=!1,T(),L&&(e.querySelector("[role=menu]").hidden=!0,e.querySelector("[aria-expanded]").setAttribute("aria-expanded","false"),W&&te()&&p?.stage.querySelector("[data-mobile-menu-toggle]").focus({
      preventScroll:!0
    }))
  }
  function ze(){
    !p||!te()||(ce=!0,T(),p.stage.querySelector(".mobile-drawer-close").focus({
      preventScroll:!0
    }))
  }
  function Ve(W){
    let L=new URL(W,o.location.href);
    if(L.origin!==o.location.origin)return null;
    let A=L.pathname.split("/").pop()||"Finance-Dashboard.html";
    return A==="index.html"&&(A="Finance-Dashboard.html"),A==="Finance-Debts.html"&&(A="Finance-Assets.html",L.hash="#debts"),t[A]?{
      file:A,hash:L.hash,path:A+L.search+L.hash
    }:null
  }
  function Oe(W){
    let L=t[W.file],A=s.createElement("section");
    A.className="cloud-view-stage "+(L.bodyClass||""),A.hidden=!0,A.dataset.page=W.file,A.innerHTML=L.html;
    let z=W.file.replace(/[^a-z0-9]/gi,"_")+"--",Z=new Set;
    for(let St of A.querySelectorAll("[id]"))Z.add(St.id),St.id=z+St.id;
    for(let St of A.querySelectorAll("[for],[aria-labelledby],[aria-describedby],[aria-controls],[list],[form],[href]")){
      for(let $t of["for","aria-labelledby","aria-describedby","aria-controls","list","form"])St.hasAttribute($t)&&St.setAttribute($t,St.getAttribute($t).split(/\s+/).map(ea=>Z.has(ea)?z+ea:ea).join(" "));
      let Rt=St.getAttribute("href");
      Rt?.startsWith("#")&&Z.has(Rt.slice(1))&&St.setAttribute("href","#"+z+Rt.slice(1))
    }
    let ge=new EventTarget,K=Object.create(null),wt={
      file:W.file,hash:W.hash,title:L.title,stage:A,events:ge,document:null,window:null,active:!1
    },Pt=St=>String(St).replace(/#([\w-]+)/g,(Rt,$t)=>Z.has($t)?"#"+z+$t:Rt),ut=new Proxy({},{
      get(St,Rt){
        let $t=new URL(wt.file+wt.hash,o.location.href);
        return Rt==="hash"?wt.hash:Rt==="href"?$t.href:Rt==="assign"||Rt==="replace"?ea=>We(ea,{
          replace:Rt==="replace"
        }):Rt==="reload"?()=>wt.events.dispatchEvent(new CustomEvent("finance:store-update",{
          detail:{
            ids:a.ids
          }
        })):$t[Rt]
      },set(St,Rt,$t){
        return Rt==="hash"?(We(wt.file+(String($t).startsWith("#")?$t:"#"+$t)),!0):!1
      }
    }),it=new Proxy(s,{
      get(St,Rt){
        if(Rt==="getElementById")return ea=>s.getElementById(z+ea);
        if(Rt==="querySelector")return ea=>A.querySelector(Pt(ea));
        if(Rt==="querySelectorAll")return ea=>A.querySelectorAll(Pt(ea));
        if(Rt==="body")return A;
        if(Rt==="title")return wt.title;
        if(Rt==="defaultView")return wt.window;
        if(Rt==="addEventListener"||Rt==="removeEventListener"||Rt==="dispatchEvent")return A[Rt].bind(A);
        let $t=Reflect.get(St,Rt,St);
        return typeof $t=="function"?$t.bind(St):$t
      },set(St,Rt,$t){
        return Rt==="title"?(wt.title=$t,wt.active&&(s.title=$t),!0):Reflect.set(St,Rt,$t,St)
      }
    }),bt=new Proxy(K,{
      get(St,Rt){
        if(Rt==="document")return it;
        if(Rt==="location")return ut;
        if(Rt==="window"||Rt==="self"||Rt==="globalThis")return wt.window;
        if(Rt==="addEventListener"||Rt==="removeEventListener"||Rt==="dispatchEvent")return ge[Rt].bind(ge);
        if(Object.hasOwn(St,Rt))return St[Rt];
        if(Object.hasOwn(a,Rt))return a[Rt];
        let $t=o[Rt];
        return typeof $t=="function"&&["setTimeout","clearTimeout","setInterval","clearInterval","requestAnimationFrame","cancelAnimationFrame","queueMicrotask"].includes(Rt)?$t.bind(o):$t
      },set(St,Rt,$t){
        return St[Rt]=$t,!0
      }
    });
    wt.document=it,wt.window=bt,wt.run=St=>St(it,bt,ut,a.FinanceCore,a.PortfolioCore,a.BalanceCore,a.FinanceStore,a.CloudCatalog,bt.BalanceApp),F.append(A);
    try{
      L.initialize(wt)
    }catch(St){
      throw A.remove(),St
    }
    return u.set(W.file,wt),wt
  }
  function We(W,{
    replace:L=!1,pop:A=!1
  }
  ={}){
    let z=Ve(W);
    if(!z)return!1;
    if(p&&z.file===p.file&&z.hash===p.hash)return me(),!A&&o.location.pathname.split("/").pop()!==z.file&&o.history.replaceState(null,"",z.path),!0;
    if(!r())return n(),A&&p&&o.history.pushState(null,"",p.file+p.hash),!1;
    let Z=performance.now(),ge=u.has(z.file),K;
    try{
      K=u.get(z.file)||Oe(z)
    }catch(ut){
      return i(ut),!1
    }
    let wt=ce;
    me(!1),p&&(p.scrollY=o.scrollY,p.active=!1,p.stage.hidden=!0);
    let Pt=K.hash;
    K.hash=z.hash,K.active=!0,p=K,K.stage.hidden=!1,K.document.querySelector(".sidebar").append(e),e.querySelector("[role=menu]").hidden=!0,e.querySelector("[aria-expanded]").setAttribute("aria-expanded","false"),s.title=K.title,T(),wt&&te()&&K.stage.querySelector("[data-mobile-menu-toggle]").focus({
      preventScroll:!0
    }),A||(L?o.history.replaceState(null,"",z.path):o.history.pushState(null,"",z.path)),Pt!==z.hash&&K.events.dispatchEvent(new Event("hashchange")),K.events.dispatchEvent(new Event("finance:view-active"));
    try{
      o.scrollTo({
        top:K.scrollY||0,behavior:"instant"
      })
    }catch{}
    return Y.push({
      page:z.file,ms:Math.round((performance.now()-Z)*100)/100,cached:ge
    }),Y.length>100&&Y.shift(),!0
  }
  function tt(){
    if(c)return;
    c=!0,e.remove(),s.body.classList.remove("dashboard-page");
    for(let A of s.querySelectorAll("body>.app,body>dialog:not(.cloud-import-dialog)"))A.remove();
    if(s.body.append(F),!We(o.location.href,{
      replace:!0
    })){
      i(Error("İlk sayfa açılamadı."));
      return
    }
    s.addEventListener("click",A=>{
      let z=A.target.closest?.("[data-mobile-menu-toggle]");
      if(z&&p?.stage.contains(z)){
        A.preventDefault(),ce?me():ze();
        return
      }
      let Z=A.target.closest?.("[data-mobile-menu-close]");
      if(Z&&p?.stage.contains(Z)){
        A.preventDefault(),me();
        return
      }
      A.target.closest?.(".cloud-account-menu>button[role=menuitem]")&&me(!1)
    }),s.addEventListener("keydown",A=>{
      if(!(!ce||A.defaultPrevented)){
        if(A.key==="Escape"){
          A.preventDefault(),me();
          return
        }
        if(A.key==="Tab"){
          let z=p.stage.querySelector(".sidebar"),Z=[...z.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(wt=>!wt.closest("[hidden]")&&o.getComputedStyle(wt).display!=="none"),ge=Z[0],K=Z.at(-1);
          A.shiftKey&&(s.activeElement===ge||!z.contains(s.activeElement))?(A.preventDefault(),K?.focus()):!A.shiftKey&&(s.activeElement===K||!z.contains(s.activeElement))&&(A.preventDefault(),ge?.focus())
        }
      }
    }),o.addEventListener("resize",()=>{
      te()||(ce=!1),T()
    }),s.addEventListener("click",A=>{
      if(A.defaultPrevented||A.button!==0||A.metaKey||A.ctrlKey||A.shiftKey||A.altKey)return;
      let z=A.target.closest?.("a[href]");
      if(!z||z.hasAttribute("download")||z.target&&z.target!=="_self")return;
      let Z=Ve(z.href);
      Z&&(A.preventDefault(),We(Z.path))
    }),o.addEventListener("popstate",()=>We(o.location.href,{
      pop:!0
    })),o.addEventListener("hashchange",()=>We(o.location.href,{
      pop:!0
    })),o.addEventListener("finance:store-update",A=>{
      for(let z of u.values())z.events.dispatchEvent(new CustomEvent("finance:store-update",{
        detail:A.detail
      }))
    });
    let W=Object.keys(t).filter(A=>A!==p.file);
    function L(){
      if(R)return;
      R=!0;
      let A=W.shift();
      if(A&&!u.has(A))try{
        Oe({
          file:A,hash:""
        })
      }catch(z){
        console.error("View initialization failed",A,z)
      }
      R=!1,W.length&&(o.requestIdleCallback?o.requestIdleCallback(L,{
        timeout:1e3
      }):o.setTimeout(L,50))
    }
    W.length&&(o.requestIdleCallback?o.requestIdleCallback(L,{
      timeout:1e3
    }):o.setTimeout(L,50))
  }
  return{
    start:tt,navigate:We,get activeDocument(){
      return p?.document
    },get activeElement(){
      return p?.stage
    },get timings(){
      return[...Y]
    },get mountedCount(){
      return u.size
    }
  }
}