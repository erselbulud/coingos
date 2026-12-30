Ua=Sr((t,e)=>{
  (function(a){
    "use strict";
    let r={
      version:1,assets:[{
        id:"home",name:"İstanbul · Konut",kind:"property",type:"Konut",date:"2021-06-15",purchase:25e7,purchaseRate:1e7,value:4e8,rate:4e7,valued:"2026-12-01"
      },{
        id:"land",name:"İzmir · Arsa",kind:"property",type:"Arsa",date:"2022-09-20",purchase:95e6,purchaseRate:18e6,value:18e7,rate:4e7,valued:"2026-12-01"
      },{
        id:"car",name:"Otomobil",kind:"movable",type:"Otomobil",date:"2023-05-10",purchase:85e6,purchaseRate:2e7,value:12e7,rate:4e7,valued:"2026-12-02"
      },{
        id:"collection",name:"Saat koleksiyonu",kind:"movable",type:"Koleksiyon",date:"2024-03-12",purchase:65e5,purchaseRate:32e6,value:85e5,rate:4e7,valued:"2026-12-02"
      }],debts:[{
        id:"mortgage",name:"Konut kredisi",type:"mortgage",creditor:"Banka",initial:18e7,remaining:1e8,rate:4e7,valued:"2026-12-01",monthly:185e4,due:"2026-12-10",assetId:"home"
      },{
        id:"vehicle",name:"Taşıt kredisi",type:"vehicle",creditor:"Banka",initial:5e7,remaining:25e6,rate:4e7,valued:"2026-12-01",monthly:125e4,due:"2026-12-15",assetId:"car"
      },{
        id:"personal",name:"Kişisel borç",type:"personal",creditor:"Aile",initial:15e6,remaining:12e6,rate:4e7,valued:"2026-12-01",monthly:1e6,due:"2026-12-08",assetId:""
      },{
        id:"card",name:"Kredi kartı bakiyesi",type:"card",creditor:"Banka",initial:185e4,remaining:185e4,rate:4e7,valued:"2026-12-01",monthly:185e4,due:"2026-12-03",assetId:""
      }]
    },n=T=>Number.isSafeInteger(T)&&T>0&&T<=99999999999999,i=T=>T===0||n(T),s=T=>typeof T=="string"&&T.length>0&&T.length<=100,o=T=>typeof T=="string"&&T.trim().length>0&&T.length<=120;
    function u(T){
      if(!T||T.version!==1||!Array.isArray(T.assets)||!Array.isArray(T.debts))return!1;
      let me=a.FinanceCore||va();
      if(!T.assets.every(Oe=>s(Oe.id)&&o(Oe.name)&&["property","movable"].includes(Oe.kind)&&o(Oe.type)&&me.validDate(Oe.date)&&me.validDate(Oe.valued)&&n(Oe.purchase)&&n(Oe.purchaseRate)&&n(Oe.value)&&n(Oe.rate))||new Set(T.assets.map(Oe=>Oe.id)).size!==T.assets.length||new Set(T.debts.map(Oe=>Oe.id)).size!==T.debts.length||!T.debts.every(Oe=>s(Oe.id)&&o(Oe.name)&&typeof Oe.creditor=="string"&&Oe.creditor.length<=120&&["mortgage","vehicle","consumer","personal","card","other"].includes(Oe.type)&&n(Oe.initial)&&i(Oe.remaining)&&Oe.remaining<=Oe.initial&&n(Oe.rate)&&me.validDate(Oe.valued)&&i(Oe.monthly)&&(!Oe.due||me.validDate(Oe.due))&&(!Oe.assetId||T.assets.some(We=>We.id===Oe.assetId))))return!1;
      let ze=T.assetSales||[];
      if(!Array.isArray(ze)||new Set(ze.map(Oe=>Oe.id)).size!==ze.length||new Set(ze.map(Oe=>Oe.assetId)).size!==ze.length||!ze.every(Oe=>{
        let We=T.assets.find(tt=>tt.id===Oe.assetId);
        return s(Oe.id)&&We&&me.validDate(Oe.date)&&Oe.date>=We.date&&i(Oe.amount)&&n(Oe.rate)
      }))return!1;
      let Ve=T.payments||[];
      return!Array.isArray(Ve)||new Set(Ve.map(Oe=>Oe.id)).size!==Ve.length?!1:Ve.every(Oe=>s(Oe.id)&&T.debts.some(We=>We.id===Oe.debtId)&&me.validDate(Oe.date)&&n(Oe.total)&&i(Oe.principal)&&i(Oe.interest)&&i(Oe.fees)&&Oe.total===Oe.principal+Oe.interest+Oe.fees&&n(Oe.rate)&&i(Oe.before)&&i(Oe.after)&&Oe.before-Oe.principal===Oe.after&&typeof Oe.voided=="boolean"&&(!Oe.oldDue||me.validDate(Oe.oldDue))&&(!Oe.nextDue||me.validDate(Oe.nextDue)))
    }
    function p(T,me){
      let ze=a.FinanceCore||va();
      return T?ze.usdCents(T,me):0
    }
    function c(T,me="9999-12-31"){
      return T.assets.filter(ze=>ze.date<=me&&!(T.assetSales||[]).some(Ve=>Ve.assetId===ze.id&&Ve.date<=me))
    }
    function R(T,me){
      if(!u(T))throw Error("Mevcut kayıtlar geçersiz.");
      if(!T.assets.find(Oe=>Oe.id===me.assetId))throw Error("Satılacak varlığı seçin.");
      let ze=(T.assetSales||[]).find(Oe=>Oe.id===me.id);
      if(ze&&ze.assetId!==me.assetId)throw Error("Satışın bağlı varlığı değiştirilemez.");
      if((T.assetSales||[]).some(Oe=>Oe.assetId===me.assetId&&Oe.id!==me.id))throw Error("Bu varlık zaten satılmış.");
      let Ve=structuredClone(T);
      if(Ve.assetSales=[...(Ve.assetSales||[]).filter(Oe=>Oe.id!==me.id),{
        ...me
      }],!u(Ve))throw Error("Satış tarihi alış tarihinden önce olamaz; satış tutarı ve kurunu kontrol edin.");
      return Ve
    }
    function F(T){
      let me=c(T),ze=me.reduce((We,tt)=>We+p(tt.value,tt.rate),0),Ve=T.debts.reduce((We,tt)=>We+p(tt.remaining,tt.rate),0),Oe=T.debts.filter(We=>me.some(tt=>tt.id===We.assetId)).reduce((We,tt)=>We+p(tt.remaining,tt.rate),0);
      return{
        gross:ze,debts:Ve,linked:Oe,assetEquity:ze-Oe,net:ze-Ve
      }
    }
    function Y(T,me){
      if(!u(T))throw Error("Mevcut kayıtlar geçersiz.");
      let ze=structuredClone(T);
      if(ze.payments||=[],ze.payments.some(tt=>tt.id===me.id))throw Error("Bu ödeme zaten kaydedildi.");
      let Ve=ze.debts.find(tt=>tt.id===me.debtId);
      if(!Ve)throw Error("Borç kaydı bulunamadı.");
      if(Ve.remaining===0)throw Error("Bu borç zaten kapanmış.");
      if(!i(me.principal)||me.principal>Ve.remaining)throw Error("Anapara ödemesi kalan borcu aşamaz.");
      if(!n(me.total)||!i(me.interest)||!i(me.fees)||me.total!==me.principal+me.interest+me.fees)throw Error("Toplam ödeme; anapara, faiz ve masraf toplamına eşit olmalı.");
      let Oe=ze.payments.filter(tt=>tt.debtId===Ve.id&&!tt.voided).at(-1);
      if(Oe&&me.date<Oe.date)throw Error("Ödeme tarihi bu borcun son ödeme tarihinden önce olamaz.");
      let We={
        ...me,voided:!1,before:Ve.remaining,after:Ve.remaining-me.principal,oldDue:Ve.due||"",oldRate:Ve.rate,oldValued:Ve.valued
      };
      if(Ve.remaining=We.after,Ve.rate=me.rate,Ve.valued=me.date,We.after===0?Ve.due="":me.nextDue&&(Ve.due=me.nextDue),ze.payments.push(We),!u(ze))throw Error("Ödeme tarihi ve kur bilgilerini kontrol edin.");
      return ze
    }
    function ce(T,me){
      if(!u(T))throw Error("Mevcut kayıtlar geçersiz.");
      let ze=structuredClone(T),Ve=(ze.payments||[]).find(tt=>tt.id===me);
      if(!Ve||Ve.voided)throw Error("Ödeme bulunamadı veya zaten geri alındı.");
      if(ze.payments.filter(tt=>tt.debtId===Ve.debtId&&!tt.voided).at(-1).id!==Ve.id)throw Error("Bu borcun önce son ödemesini geri alın.");
      let Oe=ze.debts.find(tt=>tt.id===Ve.debtId);
      if(Oe.remaining!==Ve.after)throw Error("Borç bakiyesi sonradan değiştirilmiş; ödeme geri alınamıyor.");
      let We=Oe.remaining===0;
      if(Oe.remaining=Ve.before,(We&&!Oe.due||Ve.nextDue&&Oe.due===Ve.nextDue)&&(Oe.due=Ve.oldDue),Oe.rate===Ve.rate&&Oe.valued===Ve.date&&(Oe.rate=Ve.oldRate||Oe.rate,Oe.valued=Ve.oldValued||Oe.valued),Ve.voided=!0,!u(ze))throw Error("Geri alma kaydı geçersiz.");
      return ze
    }
    let te={
      demo:r,valid:u,usd:p,totals:F,applyPayment:Y,undoPayment:ce,activeAssets:c,applyAssetSale:R
    };
    typeof e<"u"&&e.exports?e.exports=te:a.BalanceCore=te
  })(globalThis)
})