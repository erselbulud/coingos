vr=Sr((t,e)=>{
  (function(a){
    "use strict";
    let r=typeof e<"u"&&e.exports?va():a.FinanceCore;
    function n(W,L=!1){
      if(typeof W!="string"||!/^\d{1,18}(?:\.\d{1,18})?$/.test(W))throw Error("En fazla 18 ondalık basamak kullanın.");
      let[A,z=""]=W.split("."),Z=BigInt(A+z);
      if(!L&&Z===0n)throw Error("Değer sıfırdan büyük olmalı.");
      return{
        n:Z,scale:10n**BigInt(z.length)
      }
    }
    function i(W,L,A){
      let z=n(W),Z=n(L),ge=n(A,!0),K=z.scale*Z.scale*ge.scale,wt=z.n*Z.n*ge.scale+ge.n*z.scale*Z.scale,Pt=Number((wt*100n+K/2n)/K);
      if(!Number.isSafeInteger(Pt)||Pt<0||Pt>99999999999999)throw Error("Toplam tutar izin verilen aralığı aşıyor.");
      return Pt
    }
    let s=(W,L)=>typeof W=="string"&&W.trim().length>0&&W.length<=L,o=W=>s(W,100)&&!W.startsWith("demo-");
    function u(W){
      try{
        return!!W&&W.version===1&&Array.isArray(W.baskets)&&Array.isArray(W.lots)&&new Set(W.baskets.map(L=>L.id)).size===W.baskets.length&&new Set(W.baskets.map(L=>L.name.toLocaleLowerCase("tr-TR"))).size===W.baskets.length&&W.baskets.every(L=>o(L.id)&&s(L.name,60)&&typeof L.risk=="string"&&L.risk.length<=200)&&new Set(W.lots.map(L=>L.id)).size===W.lots.length&&W.lots.every(L=>o(L.id)&&s(L.code,24)&&/^[A-Z0-9][A-Z0-9._-]{0,23}$/.test(L.code)&&/^[A-Z0-9][A-Z0-9._-]{0,23}$/.test(L.symbol)&&W.baskets.some(A=>A.id===L.basketId)&&["open","closed"].includes(L.status)&&r.validDate(L.date)&&(!L.closedDate||L.status==="closed"&&r.validDate(L.closedDate)&&L.closedDate>=L.date)&&Number.isSafeInteger(L.totalCents)&&L.totalCents===i(L.price,L.quantity,L.fee))
      }catch{
        return!1
      }
    }
    let p=1000000000000000000n;
    function c(W){
      let L=n(W,!0);
      return L.n*p/L.scale
    }
    function R(W){
      let L=W/p,A=(W%p).toString().padStart(18,"0").replace(/0+$/,"");
      return L.toString()+(A?"."+A:"")
    }
    function F(W,L,A){
      let z=n(W,!0),Z=n(L),ge=n(A,!0),K=z.scale*Z.scale*ge.scale,wt=z.n*Z.n*ge.scale-ge.n*z.scale*Z.scale;
      if(wt<0n)throw Error("Komisyon satış tutarından büyük olamaz.");
      let Pt=Number((wt*100n+K/2n)/K);
      if(!Number.isSafeInteger(Pt)||Pt>99999999999999)throw Error("Satış tutarı izin verilen aralığı aşıyor.");
      return Pt
    }
    function Y(W,L,A="9999-12-31"){
      return c(L.quantity)-(W.sales||[]).filter(z=>z.lotId===L.id&&z.date<=A).reduce((z,Z)=>z+c(Z.quantity),0n)
    }
    function ce(W,L,A="9999-12-31"){
      let z=Y(W,L,A),Z=c(L.quantity);
      return{
        quantity:R(z),costCents:Number((BigInt(L.totalCents)*z+Z/2n)/Z)
      }
    }
    function te(W){
      try{
        if(!u(W))return!1;
        if(W.priceOverrides!==void 0){
          if(!W.priceOverrides||typeof W.priceOverrides!="object"||Array.isArray(W.priceOverrides))return!1;
          for(let[A,z]of Object.entries(W.priceOverrides)){
            if(!/^[A-Z0-9][A-Z0-9._-]{0,23}$/.test(A)||!z||!["manual","api"].includes(z.source)||!Number.isSafeInteger(z.updatedAt)||z.updatedAt<=0)return!1;
            n(z.price,!0)
          }
        }
        let L=W.sales||[];
        return!Array.isArray(L)||new Set(L.map(A=>A.id)).size!==L.length||!L.every(A=>{
          let z=W.lots.find(Z=>Z.id===A.lotId);
          return o(A.id)&&z&&r.validDate(A.date)&&A.date>=z.date&&Number.isSafeInteger(A.netCents)&&A.netCents===F(A.price,A.quantity,A.fee)
        })?!1:W.lots.every(A=>Y(W,A)>=0n&&(!A.closedDate||L.filter(z=>z.lotId===A.id).every(z=>z.date<=A.closedDate)))
      }catch{
        return!1
      }
    }
    function T(W,L){
      if(!te(W)||!te(L))throw Error("Kripto kaydı doğrulanamadı.");
      let A=W.baskets.map(K=>({
        ...K
      })),z=new Map;
      for(let K of L.baskets){
        let wt=A.find(Pt=>Pt.name.toLocaleLowerCase("tr-TR")===K.name.toLocaleLowerCase("tr-TR"));
        if(wt){
          z.set(K.id,wt.id);
          continue
        }
        if(A.some(Pt=>Pt.id===K.id))throw Error("Sepet kimliği çakışıyor.");
        A.push({
          ...K
        }),z.set(K.id,K.id)
      }
      let Z=W.lots.map(K=>({
        ...K
      }));
      for(let K of L.lots){
        let wt={
          ...K,basketId:z.get(K.basketId)
        },Pt=Z.find(ut=>ut.id===K.id);
        if(Pt){
          if(JSON.stringify(Object.entries(Pt).sort())!==JSON.stringify(Object.entries(wt).sort()))throw Error("Aynı kimlikte farklı kripto kaydı var: "+K.code);
          continue
        }
        Z.push(wt)
      }
      let ge={
        version:1,baskets:A,lots:Z
      };
      if(W.sales||L.sales){
        let K=[...W.sales||[]];
        for(let wt of L.sales||[]){
          let Pt=K.find(ut=>ut.id===wt.id);
          if(Pt){
            if(JSON.stringify(Object.entries(Pt).sort())!==JSON.stringify(Object.entries(wt).sort()))throw Error("Aynı kimlikte farklı satış var.");
            continue
          }
          K.push({
            ...wt
          })
        }
        ge.sales=K
      }
      if(W.priceOverrides||L.priceOverrides){
        ge.priceOverrides={
          ...W.priceOverrides||{}
        };
        for(let[K,wt]of Object.entries(L.priceOverrides||{})){
          let Pt=ge.priceOverrides[K];
          if(Pt&&(Pt.price!==wt.price||Pt.source!==wt.source||Pt.updatedAt!==wt.updatedAt))throw Error("Aynı token için farklı fiyat kaydı var: "+K);
          ge.priceOverrides[K]={
            ...wt
          }
        }
      }
      if(!te(ge))throw Error("Birleştirilmiş kripto kayıtları doğrulanamadı.");
      return ge
    }
    function me(W,L){
      if(!te(W))throw Error("Mevcut kripto kayıtları doğrulanamadı.");
      if((W.sales||[]).some(K=>K.id===L.id))throw Error("Bu satış zaten kaydedildi.");
      let A=JSON.parse(JSON.stringify(W)),z=A.lots.find(K=>K.id===L.lotId);
      if(!z)throw Error("Satış için bir alım kaydı seçin.");
      let Z=(A.sales||[]).filter(K=>K.lotId===z.id).map(K=>K.date).sort().at(-1);
      if(!r.validDate(L.date)||L.date<z.date||Z&&L.date<Z)throw Error("Satış tarihi alıştan veya önceki satıştan önce olamaz.");
      if(n(L.quantity).n<=0n||c(L.quantity)>Y(A,z))throw Error("Satış miktarı kalan miktarı aşamaz.");
      let ge={
        ...L,netCents:F(L.price,L.quantity,L.fee)
      };
      if(A.sales=[...A.sales||[],ge],Y(A,z)<p?(z.status="closed",z.closedDate=L.date,z.autoClosed=!0):z.closedDate&&L.date>z.closedDate&&(z.closedDate=L.date),!te(A))throw Error("Satış alanlarını kontrol edin.");
      return A
    }
    function ze(W){
      let L=new Map(W.lots.map(A=>[A.id,{
        lot:A,left:c(A.quantity)
      }]));
      return(W.sales||[]).map((A,z)=>({
        sale:A,index:z
      })).sort((A,z)=>A.sale.date.localeCompare(z.sale.date)||A.index-z.index).map(({
        sale:A
      })=>{
        let z=L.get(A.lotId),Z=c(z.lot.quantity),ge=Pt=>Number((BigInt(z.lot.totalCents)*Pt+Z/2n)/Z),K=ge(z.left);
        z.left-=c(A.quantity);
        let wt=K-ge(z.left);
        return{
          ...A,costCents:wt,pnlCents:A.netCents-wt
        }
      })
    }
    function Ve(W,L){
      let A=W.lots.filter(z=>z.date<=L);
      return{
        cost:A.filter(z=>z.status==="open"||z.closedDate&&z.closedDate>L).reduce((z,Z)=>z+ce(W,Z,L).costCents,0),purchases:A.reduce((z,Z)=>z+Z.totalCents,0),proceeds:(W.sales||[]).filter(z=>z.date<=L).reduce((z,Z)=>z+Z.netCents,0),missing:A.filter(z=>z.status==="closed"&&!z.closedDate).length
      }
    }
    function Oe(W,L){
      let A=new Map(L.prices);
      for(let[z,Z]of Object.entries(W.priceOverrides||{}))A.has(z)&&L.updatedAt>=Z.updatedAt||A.set(z,{
        price:Z.price,pair:z+"_USD",quote:"USD",source:Z.source
      });
      return A
    }
    function We(W,L){
      let A=W.lots.filter(K=>K.status==="open"),z=A.reduce((K,wt)=>K+ce(W,wt).costCents,0),Z=new Set,ge=0;
      for(let K of A){
        let wt=ce(W,K).quantity;
        if(Y(W,K)===0n)continue;
        let Pt=L.get(K.symbol);
        if(!Pt){
          Z.add(K.symbol);
          continue
        }
        try{
          let ut=ge+(n(Pt.price,!0).n===0n?0:i(Pt.price,wt,"0"));
          if(!Number.isSafeInteger(ut))throw Error("Value overflow");
          ge=ut
        }catch{
          Z.add(K.symbol)
        }
      }
      return{
        cost:z,value:ge,knownValue:ge,missing:[...Z],count:A.length,pnlPercent:z>0?(ge-z)/z*100:null
      }
    }
    let tt={
      decimal:n,total:i,valid:te,merge:T,snapshot:Ve,saleTotal:F,remaining:Y,position:ce,applySale:me,marketValue:We,effectivePrices:Oe,realizedSales:ze
    };
    typeof e<"u"&&e.exports?e.exports=tt:a.CryptoBook=tt
  })(globalThis)
})