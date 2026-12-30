var ra=ba(Ua(),1);
function rh({
  get:d,save:g,saveFx:k,fetchImpl:I=(...y)=>fetch(...y)
}){
  const y=ah({
    fetchImpl:I
  }),h=new Map,m=new Map,D=new Map;
  async function P(E){
    const S=await I(E,{
      signal:AbortSignal.timeout(12e3),credentials:"omit"
    });
    if(!S.ok)throw Error("Veri kaynağı bu tarih için yanıt vermedi.");
    return S.json()
  }
  async function B(E,S=!1){
    const O=d().observations.find(U=>U.id==="fx:"+E);
    if(O)return O;
    if(globalThis.navigator?.onLine===!1){
      const U=Error("Bu tarih için kur bağlantı geldiğinde alınacak.");
      throw U.code="offline-rate",U
    }
    const w="fx:"+E;
    if(m.has(w))return m.get(w);
    const V=(async()=>{
      let U;
      try{
        U=await P("https://api.frankfurter.dev/v2/rate/USD/TRY?date="+E+"&expand=providers")
      }catch($){
        throw $?.name==="TimeoutError"||$?.name==="AbortError"||/signal timed out/i.test($?.message||"")?Error("Dolar kuru zamanında alınamadı. Bilgilerin korunuyor; biraz sonra tekrar Kaydet'e bas."):$
      }
      if(U.base!=="USD"||U.quote!=="TRY"||!ra.default.date(U.date)||U.date>E||!(U.rate>0))throw Error("Tarihsel kur doğrulanamadı.");
      const se={
        id:w,kind:"fx",requestedDate:E,date:U.date,value:String(U.rate),currency:"TRY",source:"Frankfurter",providerDates:(U.providers||[]).map($=>$.date).filter($=>$<=E).sort().filter(($,re,Ee)=>re===0||re===Ee.length-1),recordedAt:Date.now()
      };
      if(k)return k(se);
      const ve=d().observations.find($=>$.id===w);
      return ve||(await g([{
        collection:"observations",entity:se
      }]),d().observations.find($=>$.id===w)||se)
    })().finally(()=>m.delete(w));
    return m.set(w,V),V
  }
  async function C(E,S,O=!1){
    const w="price:"+E.id+":"+S,V=d().observations.find($=>$.id===w),U=Zc(E.provider),se=w+U;
    if(V&&!O&&(V.providerKey?V.providerKey===U:["gate","frankfurter"].includes(E.provider?.kind)))return V;
    if(!E.provider||D.has(se)&&Date.now()-D.get(se)<36e5&&!O)return null;
    if(m.has(se))return m.get(se);
    const ve=(async()=>{
      try{
        let $;
        const re=E.provider;
        if(re.kind==="gate"){
          if(!re.pair||!re.baseId||!re.quoteId)throw Error("Gate kimliği ve paritesi doğrulanmalı.");
          const Se=await P("https://api.gateio.ws/api/v4/spot/currency_pairs/"+encodeURIComponent(re.pair));
          if(Se.id!==re.pair||Se.base!==re.baseId||Se.quote!==re.quoteId)throw Error("Gate varlık kimliği eşleşmedi.");
          const ye=Math.min(Math.floor(Date.now()/1e3),Math.floor(Date.parse(S+"T00:00:00+03:00")/1e3)+86400),Ce=await P("https://api.gateio.ws/api/v4/spot/candlesticks?currency_pair="+encodeURIComponent(re.pair)+"&interval=1h&from="+(ye-7*86400)+"&to="+ye);
          if(!Array.isArray(Ce))throw Error("Fiyat geçmişi bulunamadı.");
          const q=Ce.filter(j=>Number(j[0])+3600<=ye&&/^\d+(\.\d+)?$/.test(j[2])).sort((j,H)=>Number(j[0])-Number(H[0])).at(-1);
          if(!q)throw Error("Rapor tarihinden önce kapanış bulunamadı.");
          let _=ra.default.rat(q[2]);
          if(re.quoteId==="USDT"){
            const j=await P("https://api.frankfurter.dev/v2/rate/USDT/USD?date="+S);
            if(j.base!=="USDT"||j.quote!=="USD"||j.date>S||!(j.rate>0))throw Error("Tarihsel USDT/USD kuru bulunamadı.");
            _=_.mul(String(j.rate))
          }else if(re.quoteId!=="USD")throw Error("Bu fiyat para birimi desteklenmiyor.");
          $={
            value:_.text(),currency:"USD",source:"Gate "+re.pair,date:new Intl.DateTimeFormat("en-CA",{
              timeZone:"Europe/Istanbul"
            }).format(new Date((Number(q[0])+3600)*1e3-1)),timestamp:(Number(q[0])+3600)*1e3
          }
        }else if(re.kind==="frankfurter"){
          const Se=await P("https://api.frankfurter.dev/v2/rate/"+encodeURIComponent(re.baseId)+"/TRY?date="+S+"&expand=providers");
          if(Se.date>S||!(Se.rate>0)||Se.base!==re.baseId)throw Error("Varlık kimliği/tarihi doğrulanamadı.");
          $={
            value:ra.default.rat(String(Se.rate)).mul(re.unit==="gram"?ra.default.rat("1").div("31.1034768"):"1").text(),currency:"TRY",source:"Frankfurter "+re.baseId,date:Se.date
          }
        }else if(["yahoo","tefas"].includes(re.kind)){
          let Se;
          try{
            Se=ra.default.state(d(),S).positions?.[E.id]?.basisDate
          }catch{}
          $=await y.price(re,S,{
            basisDate:Se
          })
        }else return null;
        const Ee={
          ...$,id:w,kind:"price",instrumentId:E.id,requestedDate:S,recordedAt:Date.now(),providerKey:U
        };
        return h.delete(E.id),await g([{
          collection:"observations",entity:Ee
        }]),Ee
      }catch($){
        return h.set(E.id,$.message),D.set(se,Date.now()),{
          error:$.message,instrumentId:E.id
        }
      }
    })().finally(()=>m.delete(se));
    return m.set(se,ve),ve
  }
  async function x(E,S=!1){
    await B(E,S);
    const O=d(),w=new Set(O.events.map(se=>se.id)),V=O.archive.filter(se=>!se.rate&&!w.has(se.id)&&se.date<=E);
    if(V.length){
      const se=[];
      for(const ve of V)try{
        const $=await B(ve.date);
        se.push({
          entity:{
            ...ve,rate:$.value,fxSource:"Frankfurter historical"
          }
        })
      }catch{}
      se.length&&await g(se)
    }
    let U;
    try{
      U=ra.default.state(d(),E)
    }catch{
      return
    }
    if(U.available)for(const[se,ve]of Object.entries(U.positions))ve.quantity.cmp(0)>0&&await C(d().instruments.find($=>$.id===se),E,S)
  }
  return{
    fx:B,price:C,reportData:x,json:P,validateSecurity:y.validate,priceError:E=>h.get(E)||""
  }
}