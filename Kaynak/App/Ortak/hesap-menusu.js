function Us(d){
  if(d.__coingosAccountMenu)return d.__coingosAccountMenu;
  const g=d.querySelector("#cloudAccountTrigger"),k=d.querySelector("#cloudAccountMenu"),I=()=>[...k.querySelectorAll(":scope>button:not([hidden]):not(:disabled),[data-language-menu]>.rules-select-trigger")];
  function y(P=!1){
    k.querySelector(".rules-select-options")&&globalThis.CoingosDropdowns?.close(),k.hidden=!0,g.setAttribute("aria-expanded","false"),P&&g.focus({
      preventScroll:!0
    })
  }
  function h(){
    k.hidden=!1,g.setAttribute("aria-expanded","true")
  }
  const m=P=>P.composedPath().includes(d);
  g.addEventListener("click",P=>{
    P.stopPropagation(),k.hidden?h():y()
  }),g.addEventListener("keydown",P=>{
    ["ArrowDown","ArrowUp"].includes(P.key)&&(P.preventDefault(),h(),(P.key==="ArrowUp"?I().at(-1):I()[0])?.focus())
  }),k.addEventListener("click",P=>{
    P.target.closest("[data-language-menu]")||P.target.closest("[role=menuitem]")&&y()
  }),k.addEventListener("keydown",P=>{
    if(P.target.closest("[data-language-menu]"))return;
    const B=I(),C=B.indexOf(document.activeElement);
    let x;
    P.key==="ArrowDown"?x=(C+1)%B.length:P.key==="ArrowUp"?x=(C-1+B.length)%B.length:P.key==="Home"?x=0:P.key==="End"&&(x=B.length-1),x!==void 0&&(P.preventDefault(),B[x]?.focus())
  }),document.addEventListener("pointerdown",P=>{
    !k.hidden&&!m(P)&&y()
  }),document.addEventListener("click",P=>{
    !k.hidden&&!m(P)&&y()
  }),document.addEventListener("keydown",P=>{
    k.hidden||(P.key==="Escape"?(P.preventDefault(),y(!0)):P.key==="Tab"&&setTimeout(()=>{
      d.contains(document.activeElement)||y()
    },0))
  });
  const D={
    close:y,open:h,items:I
  };
  return d.__coingosAccountMenu=D,D
}