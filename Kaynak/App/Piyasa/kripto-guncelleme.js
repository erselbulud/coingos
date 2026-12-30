function Fu(d,g="tr"){
  const k=d.refreshCounts?.updated||0,I=d.refreshCounts?.failed||0;
  return I?g==="en"?`${I
  } assets could not be updated.${k?` ${k
    } assets updated.`:""
  }`:`${I
  } varlık güncellenemedi.${k?` ${k
    } varlık güncellendi.`:""
  }`:k?g==="en"?`${k
  } assets updated.`:`${k
  } varlık güncellendi.`:g==="en"?"Prices could not be updated.":"Fiyatlar güncellenemedi."
}
async function nh(d,g=(...k)=>fetch(...k)){
  const k=[...new Set(d.map(P=>String(P).trim().toUpperCase()).filter(P=>/^[A-Z0-9._-]{1,30}$/.test(P)))],I=new Map,y=[];
  let h=0;
  const m=async(P,B)=>{
    const C=new AbortController,x=setTimeout(()=>C.abort(),6500);
    try{
      const E=await g("https://api.gateio.ws/api/v4/spot/tickers?currency_pair="+encodeURIComponent(P+"_"+B),{
        method:"GET",credentials:"omit",headers:{
          Accept:"application/json"
        },signal:C.signal
      });
      if(!E.ok)return null;
      const S=await E.json(),O=Array.isArray(S)?S.find(w=>w.currency_pair?.toUpperCase()===P+"_"+B&&typeof w.last=="string"&&/^\d{1,18}(?:\.\d{1,18})?$/.test(w.last)&&Number(w.last)>0):null;
      return O?{
        price:O.last,pair:P+"_"+B,quote:B
      }:null
    }finally{
      clearTimeout(x)
    }
  },D=async()=>{
    for(;
    h<k.length;
    ){
      const P=k[h++];
      let B=null;
      try{
        B=await m(P,"USDT")||await m(P,"USD")
      }catch{}
      B?I.set(P,B):y.push(P)
    }
  };
  return await Promise.all(Array.from({
    length:Math.min(8,k.length)
  },D)),{
    found:I,missing:y
  }
}
function ih(d,g){
  let k="",I=null,y=new Map,h=0,m=!1,D=[],P={
    updated:0,failed:0
  };
  try{
    const O=JSON.parse(localStorage.getItem("persbalance.gateSelected.v1")||"null");
    O?.version===1&&O.updatedAt>0&&O.updatedAt<=Date.now()+6e4&&(y=new Map(O.prices.filter(([w,V])=>/^[A-Z0-9._-]{1,30}$/.test(w)&&/^\d{1,18}(?:\.\d{1,18})?$/.test(V.price))),h=O.updatedAt)
  }catch{}
  const B=()=>{
    const O=d.state(),w=new Map(m?[]:O.prices);
    for(const[V,U]of y)w.set(V,U);
    return{
      ...O,prices:w,updatedAt:Math.max(O.updatedAt||0,h)
    }
  };
  async function C(O){
    const w=O.filter(se=>!["USDT","USDC"].includes(String(se).toUpperCase())),{
      found:V,missing:U
    }
    =w.length?await nh(w):{
      found:new Map,missing:[]
    };
    if(D=U,!V.size&&w.length===O.length)throw Error("Gate fiyatlarına ulaşılamadı. Son alınan fiyatlar korunuyor.");
    y=V,h=Date.now();
    try{
      localStorage.setItem("persbalance.gateSelected.v1",JSON.stringify({
        version:1,updatedAt:h,prices:[...y]
      }))
    }catch{}
  }
  function x(){
    const O=B(),w=g.peek().finance,V=new Map;
    let U=0;
    for(const se of w.instruments.filter(ve=>ve.kind==="crypto")){
      const ve=b.default.quote(w,se.id,b.default.today());
      ve?.currency==="USD"&&(ve.source?.startsWith("Gate ")||ve.source?.startsWith("Referans "))&&(U=Math.max(U,ve.recordedAt||0),(O.prices.has(se.symbol)||ve.source.startsWith("Referans "))&&ve.recordedAt===O.updatedAt&&V.set(se.symbol,{
        price:ve.value,pair:se.provider?.pair||se.symbol+"_USD",quote:"USD",source:"api",identity:se.id
      }))
    }
    return{
      ...O,prices:V,updatedAt:U,error:m?k:k||O.error,loading:!!I||O.loading,missingSymbols:[...D],refreshCounts:{
        ...P
      }
    }
  }
  async function E(){
    try{
      const{
        data:O
      }
      =await g.history.json("https://api.coinbase.com/v2/prices/BTC-USD/spot");
      if(O?.base!=="BTC"||O.currency!=="USD"||!/^\d+(?:\.\d+)?$/.test(O.amount)||b.default.rat(O.amount).cmp(0)<=0)return null;
      const w=b.default.today();
      return{
        id:"market:BTC-USD:"+w,kind:"price",instrumentId:"market:BTC-USD",date:w,value:O.amount,currency:"USD",source:"Coinbase BTC/USD",verifiedIdentity:!0,recordedAt:Date.now()
      }
    }catch{
      return null
    }
  }
  async function S(O=!1,w=[]){
    if(I)return I;
    const V=g.get().finance.instruments.filter(ve=>ve.kind==="crypto"&&g.get().legacy.cryptoBook.lots.some($=>($.instrumentId||"crypto:"+$.symbol)===ve.id&&$.status==="open"));
    P={
      updated:0,failed:V.length
    };
    const U=ve=>{
      if(typeof window<"u"){
        const $=x();
        window.dispatchEvent(new CustomEvent("coingos:crypto-price-refresh",{
          detail:{
            phase:ve,error:$.error,refreshCounts:$.refreshCounts
          }
        }))
      }
    };
    U("start");
    const se=O?E():null;
    return I=(async()=>{
      if(O&&!V.length&&!w.length)return;
      await g.history.fx(b.default.today()),m=w.length>0;
      try{
        m?await C(w):await d.refresh(O)
      }catch(q){
        return k=q.message,x()
      }
      const ve=B();
      if(!m&&ve.error)return k=ve.error,x();
      const $=g.get(),re=$.finance.instruments.filter(q=>q.kind==="crypto"&&$.legacy.cryptoBook.lots.some(_=>(_.instrumentId||"crypto:"+_.symbol)===q.id&&_.status==="open")),Ee=[];
      let Se=null,ye=D.length;
      if(re.some(q=>ve.prices.get(q.symbol)?.quote==="USDT"))try{
        const q=await g.history.json("https://api.frankfurter.dev/v2/rate/USDT/USD?date="+b.default.today());
        if(q.base!=="USDT"||q.quote!=="USD"||!b.default.date(q.date)||q.date>b.default.today()||!(q.rate>0))throw Error("USDT/USD yanıtı doğrulanamadı.");
        Se={
          id:"parity:USDT/USD:"+q.date,kind:"price",instrumentId:"parity:USDT/USD",date:q.date,value:String(q.rate),currency:"USD",source:"Frankfurter USDT/USD",recordedAt:Date.now()
        },Ee.push({
          collection:"observations",entity:Se
        })
      }catch{
        Se=$.finance.observations.filter(q=>q.instrumentId==="parity:USDT/USD"&&q.date<=b.default.today()).sort((q,_)=>q.date.localeCompare(_.date)).at(-1)||null,Se||ye++
      }
      for(const q of re){
        if(["USDT","USDC"].includes(q.symbol)){
          try{
            const j=await g.history.json("https://api.frankfurter.dev/v2/rate/"+q.symbol+"/USD?date="+b.default.today());
            if(j.base!==q.symbol||j.quote!=="USD"||!b.default.date(j.date)||j.date>b.default.today()||!(j.rate>0))throw Error("Stablecoin paritesi doğrulanamadı.");
            const H={
              kind:"frankfurter",baseId:q.symbol
            };
            Ee.push({
              collection:"instruments",entity:{
                ...q,provider:H
              },expected:q
            },{
              collection:"observations",entity:{
                id:"api:"+q.id+":"+ve.updatedAt,kind:"price",instrumentId:q.id,date:j.date,value:String(j.rate),currency:"USD",source:"Referans "+q.symbol+"/USD",verifiedIdentity:!0,recordedAt:ve.updatedAt
              }
            })
          }catch{
            ye++
          }
          continue
        }
        const _=ve.prices.get(q.symbol);
        if(_)try{
          let j=q.provider;
          if(!j||j.kind!=="gate"||j.pair!==_.pair){
            const oe=await g.history.json("https://api.gateio.ws/api/v4/spot/currency_pairs/"+encodeURIComponent(_.pair));
            if(oe.id!==_.pair||oe.base!==q.symbol||oe.quote!==_.quote)throw Error("Token kimliği doğrulanamadı.");
            j={
              kind:"gate",pair:oe.id,baseId:oe.base,quoteId:oe.quote
            },Ee.push({
              collection:"instruments",entity:{
                ...q,provider:j
              },expected:q
            })
          }
          if(_.quote==="USDT"&&!Se)continue;
          const H=_.quote==="USDT"?b.default.rat(_.price).mul(Se.value).text():_.price;
          Ee.push({
            collection:"observations",entity:{
              id:"api:"+q.id+":"+ve.updatedAt,kind:"price",instrumentId:q.id,date:b.default.today(),value:H,currency:"USD",source:"Gate "+_.pair,providerKey:JSON.stringify(Object.entries(j).sort(([oe],[Fe])=>oe.localeCompare(Fe))),verifiedIdentity:!0,recordedAt:ve.updatedAt,..._.quote==="USDT"?{
                quoteRate:Se.value,quoteRateDate:Se.date
              }:{}
            }
          })
        }catch{
          ye++
        }
      }
      Ee.length&&await g.store.change(q=>On(q,Ee));
      const Ce=new Set(Ee.filter(q=>q.collection==="observations"&&q.entity.id.startsWith("api:")).map(q=>q.entity.instrumentId)).size;
      return P={
        updated:Ce,failed:Math.max(0,V.length-Ce)
      },k=P.failed?"Bazı fiyatlar doğrulanamadı. Son kayıtlı değerler korunuyor.":"",x()
    })().catch(ve=>(k=ve.message||"Fiyatlar güncellenemedi.",x())).then(async()=>{
      const ve=await se;
      try{
        ve&&await g.store.change($=>On($,[{
          collection:"observations",entity:ve
        }])),O&&!V.length&&(P={
          updated:+!!ve,failed:+!ve
        },k=ve?"":"Fiyatlar güncellenemedi.")
      }finally{
        I=null,U("done")
      }
      return x()
    }),I
  }
  return{
    state:x,refresh:S
  }
}