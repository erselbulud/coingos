function Sh(d){
  const g=d.P.today();
  let k={
    year:g.slice(0,4),month:String(Number(g.slice(5,7)))
  },I=!1;
  const y=[],h=C=>(k.year==="all"||C.slice(0,4)===k.year)&&(k.month==="all"||Number(C.slice(5,7))===Number(k.month));
  function m(C){
    let x=0;
    const E=C.closest("label")||C.parentElement||C;
    E.addEventListener("wheel",S=>{
      if(!S.deltaY||(S.preventDefault(),x+=S.deltaY*(S.deltaMode===1?16:S.deltaMode===2?240:1),Math.abs(x)<32))return;
      const O=Math.sign(x);
      x=0;
      const w=Math.max(0,Math.min(C.options.length-1,C.selectedIndex+O));
      w!==C.selectedIndex&&(C.selectedIndex=w,C.dispatchEvent(new Event("change",{
        bubbles:!0
      })))
    },{
      passive:!1
    }),E.addEventListener("pointerleave",()=>{
      x=0
    })
  }
  function D(C){
    const{
      year:x,month:E,payment:S
    }
    =C;
    x&&([...x.options].some(O=>O.value===k.year)||x.add(new Option(k.year,k.year)),x.value=k.year,E.value=k.month,x.dispatchEvent(new Event("change",{
      bubbles:!0
    })),E.dispatchEvent(new Event("change",{
      bubbles:!0
    }))),S&&(S.value=k.year!=="all"&&k.month!=="all"?k.year+"-"+k.month.padStart(2,"0"):"",S.dispatchEvent(new Event("change",{
      bubbles:!0
    })))
  }
  function P(C){
    if(!I){
      k={
        ...C
      },I=!0;
      try{
        for(const x of y)D(x)
      }finally{
        I=!1
      }
    }
  }
  function B(C){
    if(C.file==="Finance-Assets.html"){
      const E=C.document.getElementById("paymentMonth"),S=document.createElement("div");
      S.className="dashboard-filters",S.dataset.rulesDebtPeriods="",S.setAttribute("aria-label","Ödeme Dönemi Filtreleri"),S.innerHTML='<label class="dashboard-filter"><select class="dropdown-control" aria-label="Years"><option value="all">All Time</option></select></label><label class="dashboard-filter"><select class="dropdown-control" aria-label="Months"><option value="all">All Months</option></select></label>';
      const[O,w]=S.querySelectorAll("select");
      O.id=E.id.replace(/paymentMonth$/,"debtYear"),w.id=E.id.replace(/paymentMonth$/,"debtMonth");
      for(const U of[...new Set([...d.years("balance"),g.slice(0,4)])].sort())O.add(new Option(U,U));
      ["January","February","March","April","May","June","July","August","September","October","November","December"].forEach((U,se)=>w.add(new Option(U,String(se+1)))),C.stage.querySelector("header .tx-actions").append(S),C.document.getElementById("paymentEmpty").textContent="Seçili dönemde ödeme kaydı yok. Üstteki “Ödeme Yap” düğmesiyle başlayın.",E.hidden=!0,E.style.display="none",E.tabIndex=-1,E.setAttribute("aria-hidden","true");
      const V=()=>{
        S.hidden=C.hash!=="#debts",S.style.display=S.hidden?"none":""
      };
      C.events.addEventListener("hashchange",V),C.events.addEventListener("finance:view-active",V),V()
    }
    const x={};
    for(const E of["dashboard","income","expense","debt"]){
      const S=C.document.getElementById(E+"Year"),O=C.document.getElementById(E+"Month");
      if(!S||!O)continue;
      Object.assign(x,{
        year:S,month:O
      });
      const w=()=>{
        I||P({
          year:S.value,month:O.value
        })
      };
      S.addEventListener("change",w),O.addEventListener("change",w),m(S),m(O)
    }
    x.payment=C.document.getElementById("paymentMonth"),x.payment&&x.payment.addEventListener("change",()=>{
      if(!I&&x.payment.value){
        const[E,S]=x.payment.value.split("-");
        P({
          year:E,month:String(Number(S))
        })
      }
    }),y.push(x),I=!0;
    try{
      D(x)
    }finally{
      I=!1
    }
  }
  return{
    bind:B,matches:h,get:()=>({
      ...k
    })
  }
}