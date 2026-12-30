ba=Sr((t,e)=>{
  (function(a){
    "use strict";
    let r="https://api.gateio.ws/api/v4/spot/tickers";
    function n(o){
      if(!Array.isArray(o))throw Error("Gate fiyat yanıtı okunamadı.");
      let u=new Map;
      for(let p of o){
        if(!p||typeof p.currency_pair!="string"||typeof p.last!="string"||!/^\d{1,18}(?:\.\d{1,18})?$/.test(p.last)||!Number.isFinite(Number(p.last))||Number(p.last)<=0)continue;
        let c=p.currency_pair.toUpperCase();
        if(!/^[A-Z0-9._-]+_(USD|USDT)$/.test(c))continue;
        let R=c.lastIndexOf("_"),F=c.slice(0,R),Y=c.slice(R+1);
        (!u.has(F)||Y==="USD")&&u.set(F,{
          price:p.last,pair:c,quote:Y
        })
      }
      if(!u.size)throw Error("Gate kullanılabilir fiyat döndürmedi.");
      return u
    }
    function i({
      fetchImpl:o=(...c)=>fetch(...c),now:u=()=>Date.now(),storage:p=typeof localStorage<"u"?localStorage:null
    }
    ={}){
      let c=new Map,R=0,F="",Y=null,ce="persbalance.gatePrices.v1";
      try{
        let me=p?.getItem(ce),ze=me?JSON.parse(me):null;
        ze?.version===1&&Number.isFinite(ze.updatedAt)&&ze.updatedAt>0&&ze.updatedAt<=u()+6e4&&(c=n(ze.rows),R=ze.updatedAt)
      }catch{}
      let te=()=>({
        prices:new Map(c),updatedAt:R,error:F,loading:!!Y,stale:!R||u()-R>3e5
      });
      async function T(me=!1){
        return Y||(!me&&R&&u()-R<6e4?te():(Y=(async()=>{
          await Promise.resolve();
          let ze=new AbortController,Ve=setTimeout(()=>ze.abort(),12e3);
          try{
            let Oe=await o(r,{
              method:"GET",credentials:"omit",headers:{
                Accept:"application/json"
              },signal:ze.signal
            });
            if(!Oe.ok)throw Error("Gate fiyatlarına ulaşılamadı ("+Oe.status+").");
            c=n(await Oe.json()),R=u(),F="";
            try{
              p?.setItem(ce,JSON.stringify({
                version:1,updatedAt:R,rows:[...c.values()].map(We=>({
                  currency_pair:We.pair,last:We.price
                }))
              }))
            }catch{}
          }catch(Oe){
            F=Oe.name==="AbortError"?"Gate fiyat isteği zaman aşımına uğradı.":Oe.message||"Gate fiyatları alınamadı."
          }finally{
            clearTimeout(Ve),Y=null
          }
          return te()
        })(),Y))
      }
      return{
        state:te,refresh:T
      }
    }
    let s={
      create:i,parseTickers:n,ENDPOINT:r
    };
    typeof e<"u"&&e.exports?e.exports=s:a.GatePrices=s
  })(globalThis)
})