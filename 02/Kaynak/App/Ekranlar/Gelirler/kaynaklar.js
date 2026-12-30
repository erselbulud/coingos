var ju=[["salary","Maaş",!1],["freelance","Freelance Gelir",!1],["business","Ticari Kazanç",!1],["commission","Komisyon Geliri",!1],["bonus","Prim ve İkramiye",!1],["overtime","Fazla Mesai Geliri",!1],["rent","Kira Geliri",!0],["interest","Mevduat ve Faiz Geliri",!0],["dividend","Temettü Geliri",!0],["bonds","Tahvil ve Bono Geliri",!0],["royalty","Telif ve Lisans Geliri",!0],["pension","Emekli Maaşı",!0],["crypto-income","Kripto Geliri",!0]];
function xh(d,g){
  const k=g?.window.FinanceLedgerConfig;
  if(!k?.storageKey)return;
  const I=["#68CC76","#987CFA","#42B5F5","#FFD23F","#FF9F55"];
  k.categories=ju.map(([y,h,m],D)=>({
    id:y,name:h,passive:m,color:I[D%I.length]
  })),d.peek().legacy.income.records.some(y=>y.category==="other")&&k.categories.push({
    id:"other",name:"Diğer",color:"#43C8C4"
  }),d.catalog.income=k.categories
}
function Kl(d,g,k){
  if(k.bind(g),g.file==="Finance-Dashboard.html"){
    const I=g.document.getElementById("dashboardRealizedPnl")?.closest("section");
    I&&(I.hidden=!0,I.style.display="none",I.setAttribute("aria-hidden","true"));
    const y=g.stage.querySelector(".preview-note");
    y&&(y.hidden=!0,y.style.display="none",y.setAttribute("aria-hidden","true"))
  }
}