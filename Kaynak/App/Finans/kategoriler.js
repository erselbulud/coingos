va=Sr((t,e)=>{
  (function(a){
    "use strict";
    let r=[{
      id:"housing",name:"Konut & Kira",color:"#FF686B",icon:"expense-housing"
    },{
      id:"food",name:"Yeme & İçme",color:"#987CFA",icon:"expense-food"
    },{
      id:"transport",name:"Ulaşım",color:"#FFD23F",icon:"expense-transport"
    },{
      id:"shopping",name:"Alışveriş",color:"#68CC76",icon:"expense-shopping"
    },{
      id:"entertainment",name:"Eğlence & Sosyal Yaşam",color:"#42B5F5",icon:"expense-entertainment"
    },{
      id:"health",name:"Sağlık",color:"#FF9F55",icon:"expense-health"
    },{
      id:"personal-care",name:"Kişisel Bakım",color:"#A79BFA",icon:"expense-personal-care"
    },{
      id:"bills",name:"Faturalar",color:"#E979B5",icon:"expense-bills"
    },{
      id:"education",name:"Eğitim & Gelişim",color:"#B8A06B",icon:"expense-education"
    },{
      id:"financing-cost",name:"Finansman Maliyeti",color:"#FF9F55",icon:"expense-financing-cost"
    },{
      id:"other",name:"Diğer",color:"#43C8C4",icon:"expense-other"
    }],n={
      housing:'<path d="m3 10 9-7 9 7M5 9v12h14V9M10 21v-7h4v7M18 4v4"/>',food:'<path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M16 3v9h4M20 3v18"/>',transport:'<path d="m5 9 2-5h10l2 5M3 16v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5H3ZM5 16v3m14-3v3M7 12h.01M17 12h.01"/>',shopping:'<path d="M5 7h14l2 14H3L5 7ZM8 8V6a4 4 0 0 1 8 0v2"/>',entertainment:'<path d="M7 7h10c3 0 4 3 4 6l1 5a2 2 0 0 1-3 2l-4-4H9l-4 4a2 2 0 0 1-3-2l1-5c0-3 1-6 4-6ZM6 10v5m-2-2h5M16 11h.01M19 14h.01"/>',health:'<path d="M20.5 4.5a5 5 0 0 0-7 0L12 6l-1.5-1.5a5 5 0 0 0-7 7L12 21l8.5-9.5a5 5 0 0 0 0-7ZM3 12h5l2-5 4 10 2-5h5"/>',"personal-care":'<circle cx="5" cy="6" r="3"/><circle cx="5" cy="18" r="3"/><path d="m8 8 12 12M8 16 20 4M14 10l-3 3"/>',bills:'<path d="M5 3h14v18l-3-2-4 2-4-2-3 2V3ZM9 7h6M9 11h6M9 15h2"/>',education:'<path d="m2 8 10-5 10 5-10 5L2 8ZM6 10v7c4 3 8 3 12 0v-7M22 8v9"/>',"financing-cost":'<path d="m6 18 12-12"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/>',other:'<rect x="3" y="3" width="6" height="6" rx="2"/><rect x="15" y="3" width="6" height="6" rx="2"/><rect x="3" y="15" width="6" height="6" rx="2"/><rect x="15" y="15" width="6" height="6" rx="2"/>'
    };
    function i(te){
      let T=r.find(me=>me.id===te?.id&&me.icon===te?.icon);
      return T?'<svg xmlns="http://www.w3.org/2000/svg" class="expense-category-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="color:'+T.color+'" aria-hidden="true">'+n[T.id]+"</svg>":""
    }
    function s(te,T){
      let me=String(te).trim().replace(/\s/g,"");
      if(me.includes(",")){
        if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+),\d+$/.test(me))throw Error("Geçerli bir sayı girin. Örnek: 1.250,50");
        me=me.replace(/\./g,"").replace(",",".")
      }else/^\d{1,3}(?:\.\d{3})+$/.test(me)&&T===2&&(me=me.replace(/\./g,""));
      if(!new RegExp("^\\d+(?:\\.\\d{1,"+T+"})?$").test(me))throw Error("En fazla "+T+" ondalık basamak kullanın.");
      let[ze,Ve=""]=me.split("."),Oe=Number(BigInt(ze)*10n**BigInt(T)+BigInt(Ve.padEnd(T,"0")));
      if(!Number.isSafeInteger(Oe)||Oe<=0||Oe>99999999999999)throw Error("Sıfırdan büyük, geçerli bir değer girin.");
      return Oe
    }
    function o(te,T){
      if(!Number.isSafeInteger(te)||te<=0||!Number.isSafeInteger(T)||T<=0)throw Error("Tutar ve kur sıfırdan büyük olmalı.");
      return Number((BigInt(te)*1000000n+BigInt(T)/2n)/BigInt(T))
    }
    function u(te){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(te))return!1;
      let T=new Date(te+"T12:00:00Z");
      return Number.isFinite(T.getTime())&&T.toISOString().slice(0,10)===te
    }
    function p(te,T=r){
      return!!te&&typeof te.id=="string"&&te.id.length<100&&u(te.date)&&T.some(me=>me.id===te.category)&&typeof te.description=="string"&&te.description.length>0&&te.description.length<=160&&Number.isSafeInteger(te.amountKurus)&&te.amountKurus>0&&te.amountKurus<=99999999999999&&Number.isSafeInteger(te.rateMicros)&&te.rateMicros>0&&te.rateMicros<=99999999999999
    }
    function c(te){
      return u(te)?te.slice(8,10)+"."+te.slice(5,7)+"."+te.slice(0,4):"—"
    }
    function R(te){
      return u(te)?c(te):/^\d{4}-(0[1-9]|1[0-2])$/.test(te)?te.slice(5,7)+"."+te.slice(0,4):/^\d{4}$/.test(te)?te:"—"
    }
    let F=new Intl.NumberFormat("tr-TR",{
      minimumFractionDigits:0,maximumFractionDigits:0
    });
    function Y(te,T="USD"){
      if(a.CoingosCurrency)return a.CoingosCurrency.money(te,T);
      if(!Number.isFinite(te))return"—";
      let me=T==="USD"?"$":T==="TRY"?"₺":T+" ";
      return(te<0?"-":"")+me+F.format(Math.abs(Math.trunc(te/100)))
    }
    let ce={
      categories:r,categoryIcon:i,parseDecimal:s,usdCents:o,validDate:u,validRecord:p,formatDate:c,formatPeriod:R,formatMoney:Y
    };
    typeof e<"u"&&e.exports?e.exports=ce:a.FinanceCore=ce
  })(globalThis)
})