var cn=ba(Ua(),1);
function jl(d,g){
  const k=new Map;
  for(const I of d){
    if(!I.instrumentId)continue;
    const y=I.allocations||[],h=y.reduce((m,D)=>m.add(D.quantity),cn.default.rat("0"));
    if(!(h.cmp(0)<=0))for(const m of y)(!g||g.has(m.lotId))&&k.set(m.lotId,cn.default.plus(k.get(m.lotId)||cn.default.nil(),cn.default.times(I.realized,cn.default.rat(m.quantity).div(h))))
  }
  return k
}
var Xr=`<?xml version="1.0" encoding="utf-8"?><!-- Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools -->
<svg width="800px" height="800px" viewBox="0 -0.5 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">\r
<path fill-rule="evenodd" clip-rule="evenodd" d="M33.2538 16.1292C33.2538 25.0371 26.0329 32.2584 17.1255 32.2584C8.21799 32.2584 0.99707 25.0371 0.99707 16.1292C0.99707 7.22128 8.21799 0 17.1255 0C26.0329 0 33.2538 7.22128 33.2538 16.1292ZM21.0002 10.1366C23.2438 10.9071 24.8849 12.0607 24.5629 14.2077C24.3291 15.7799 23.4543 16.5403 22.2921 16.8065C23.8866 17.6335 24.4301 19.2029 23.9251 21.1005C22.9664 23.8314 20.6874 24.0613 17.6562 23.4905L16.9202 26.4261L15.1434 25.9844L15.8693 23.0882C15.4087 22.9742 14.9379 22.8522 14.4529 22.7221L13.724 25.6325L11.9492 25.1908L12.6842 22.2491L9.10534 21.3496L9.98817 19.3226C9.98817 19.3226 11.2982 19.6685 11.28 19.6433C11.7832 19.7673 12.0069 19.4406 12.095 19.2238L14.0895 11.256C14.1117 10.8798 13.9811 10.4059 13.2613 10.2264C13.2886 10.2072 11.9705 9.90669 11.9705 9.90669L12.4433 8.01585L16.0272 8.90026L16.7562 5.99188L18.532 6.43358L17.8182 9.28448C18.2961 9.39238 18.776 9.5023 19.2427 9.61828L19.9514 6.78553L21.7282 7.22724L21.0002 10.1366ZM16.7488 14.9882C17.9591 15.3091 20.5928 16.0074 21.0519 14.1765C21.5202 12.3033 18.9615 11.7376 17.7087 11.4606L17.7086 11.4606L17.7085 11.4606C17.5666 11.4292 17.4414 11.4015 17.3393 11.3761L16.4545 14.9117C16.5388 14.9325 16.6378 14.9588 16.7488 14.9882ZM15.3775 20.6807C16.8271 21.0626 19.9976 21.8977 20.5021 19.8803C21.0185 17.8175 17.9445 17.1305 16.4446 16.7952L16.4441 16.7951C16.2767 16.7577 16.129 16.7247 16.008 16.6946L15.032 20.5913C15.1311 20.6158 15.2472 20.6464 15.3771 20.6806L15.3775 20.6807Z" fill="#F7931A"/>\r
</svg>`,Nh=Xr.replace(/^<\?xml[^>]*\?>\s*/,"").replace(/<!--[^]*?-->\s*/g,"").replace(/ width="800px" height="800px"/,"").replace("<svg ",'<svg aria-hidden="true" focusable="false" style="stroke:none" '),En='<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" style="stroke:none"><path d="M6 5h17l3 4v19l-3-2-3 2-3-2-3 2-3-2-5 2V5Z" fill="#C56D13"/><path d="M5 3h18l3 4v19l-3-2-3 2-3-2-3 2-3-2-4 2V3Z" fill="#F7931A"/><path d="M8 7h12v2H8Zm0 5h14v2H8Zm0 5h10v2H8Z" fill="#FFE0A0"/><path d="M21 17h4v2h-4Zm0 4h4v2h-4Z" fill="#FFB448"/></svg>',Lh='<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" style="stroke:none"><path d="M5 9a4 4 0 0 1 4-4h17a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9Z" fill="#C56D13"/><path d="M3 7a4 4 0 0 1 4-4h17a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7Z" fill="#F7931A"/><path d="M3 10h25v5H3Z" fill="#FFD27A"/><path d="M7 20h9v2H7Z" fill="#FFF0CF"/><path d="m21 17 4 4-4 4v-2h-4v-4h4Z" fill="#FFE0A0"/></svg>',xi='<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" style="stroke:none"><path d="M3 21h6v8H3Zm9-6h6v14h-6Zm9-7h6v21h-6Z" fill="#C56D13"/><path d="M3 19h6v8H3Zm9-6h6v14h-6Zm9-7h6v21h-6Z" fill="#F7931A"/><path d="M3 19h6v3H3Zm9-6h6v3h-6Zm9-7h6v3h-6Z" fill="#FFD27A"/><path d="m5 13 7-6 5 2 8-7 2 2-9 8-5-2-6 5Z" fill="#FFE0A0"/></svg>',Qu=[En,Lh,xi,Nh],$u=[1,2,2.5,5,10];
function Dn(d){
  const g=10**Math.floor(Math.log10(d));
  return $u.find(k=>k*g>=d-Number.EPSILON*d)*g
}
function Oh(d){
  const g=Math.max(0,...d),k=Math.min(0,...d);
  if(g===0&&k===0)return{
    bottom:0,top:1,ticks:[0]
  };
  let I=Dn(Math.max(1,(g-k)/4)),y,h,m;
  do y=Math.floor(k/I)*I,h=Math.ceil(g/I)*I,m=Math.round((h-y)/I)+1,m>5&&(I=Dn(I*(1+1e-9)));
  while(m>5);
  const D=Array.from({
    length:m
  },(P,B)=>Math.round(y+B*I));
  return{
    bottom:y,top:h,ticks:D
  }
}
function Fh(d,g){
  let k=b.default.nil(),I=!1;
  const y=(h,m,D,P)=>{
    const B=P||d.finance.observations.find(C=>C.id==="fx:"+D)?.value;
    if(!B){
      I=!0;
      return
    }
    k=b.default.plus(k,b.default.pair(h,m,B))
  };
  for(const h of d.legacy.investments?.trades||[]){
    if(h.side!=="buy"||!g(h.date))continue;
    const m=b.default.rat(String(h.quantity)).div("100000000"),D=b.default.rat(h.nativePrice||b.default.rat(String(h.price)).div("100").text()),P=b.default.rat(h.nativeFee||b.default.rat(String(h.fee)).div("100").text());
    y(m.mul(D).add(P),h.nativeCurrency||"USD",h.date,h.historicalRate)
  }
  for(const h of d.legacy.cryptoBook?.lots||[]){
    if(!g(h.date))continue;
    const m=h.totalCents!==void 0?b.default.rat(String(h.totalCents)).div("100"):b.default.rat(h.price).mul(h.quantity).add(h.fee||"0");
    y(m,"USD",h.date,h.historicalRate||d.finance.opening?.positions?.find(D=>D.lotId===h.id)?.rate)
  }
  return{
    total:k,missingRate:I
  }
}
var Mn="http://www.w3.org/2000/svg",li=d=>globalThis.CoingosI18n?.t(d)||d;
function Xu(d){
  const g=d.stage.querySelector("main>.stats:first-of-type .stat:nth-child(2)"),k=g?.querySelector(".arrow");
  if(!g||!k)return;
  g.classList.add("rules-income-cycle"),k.replaceChildren(),k.removeAttribute("aria-hidden"),k.setAttribute("role","button"),k.setAttribute("tabindex","0"),k.setAttribute("aria-label",li("Sonraki bilgiyi göster"));
  const{
    pointer:I,arcs:y
  }
  =Wl(k);
  d.incomeCycle={
    index:0,steps:0,card:g,pointer:I,arcs:y
  };
  const h=()=>{
    d.incomeCycle.index=(d.incomeCycle.index+1)%3,d.incomeCycle.steps++,Jl(d)
  };
  k.addEventListener("click",h),k.addEventListener("keydown",m=>{
    (m.key==="Enter"||m.key===" ")&&(m.preventDefault(),h())
  }),window.addEventListener("coingos:language-change",()=>{
    k.setAttribute("aria-label",li("Sonraki bilgiyi göster")),Jl(d)
  })
}