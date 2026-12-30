var wa=ba(Ua(),1),ls="https://proxy.cors.dev/",Ou=36e5,kn=d=>{
  if(typeof d=="string"&&/^\d+(?:\.\d+)?$/.test(d))return wa.default.rat(d).text();
  if(typeof d!="number"||!Number.isFinite(d)||d<0)throw Error("Fiyat geçersiz.");
  return wa.default.rat(d.toLocaleString("en-US",{
    useGrouping:!1,maximumFractionDigits:18
  })).text()
},ni=d=>new Intl.DateTimeFormat("en-CA",{
  timeZone:"Europe/Istanbul"
}).format(new Date(d)),Xc=d=>Math.min(Date.now(),Date.parse(d+"T00:00:00+03:00")+864e5);
function Zc(d){
  return d?JSON.stringify(Object.entries(d).sort(([g],[k])=>g.localeCompare(k))):""
}
function eh(d,g,k,I){
  const y=d?.chart?.result;
  if(d?.chart?.error||!Array.isArray(y)||y.length!==1)throw Error("Hisse/ETF kaydı bulunamadı.");
  const h=y[0],m=h.meta;
  if(m?.symbol?.toUpperCase()!==g||!["EQUITY","ETF"].includes(m.instrumentType)||!["TRY","USD"].includes(m.currency))throw Error("Hisse kimliği, ürün türü veya para birimi desteklenmiyor.");
  const D=Number(m.currentTradingPeriod?.regular?.end)-Number(m.currentTradingPeriod?.regular?.start);
  if(!(D>0&&D<=16*3600))throw Error("Piyasanın kapanış saati doğrulanamadı.");
  const P=Xc(k),B=h.indicators?.quote?.[0]?.close||[],C=[];
  for(let O=0;
  O<(h.timestamp||[]).length;
  O++){
    const w=Number(h.timestamp[O])*1e3,V=w+D*1e3,U=B[O];
    if(!Number.isFinite(V)||V>P||typeof U!="number"||!Number.isFinite(U)||U<=0)continue;
    const se=ni(V-1),ve=Number.isInteger(m.priceHint)&&m.priceHint>=0&&m.priceHint<=8?m.priceHint:null,$=ve===null?U:Number(U.toFixed(ve));
    se<=k&&C.push({
      date:se,timestamp:V,value:kn($>0?$:U),rawValue:kn(U),precision:ve
    })
  }
  const x=C.sort((O,w)=>O.timestamp-w.timestamp).at(-1);
  if(!x)throw Error("Rapor tarihine kadar tamamlanmış kapanış bulunamadı.");
  const E=Object.values(h.events?.splits||{}).find(O=>Number(O.date)*1e3>x.timestamp&&Number(O.date)*1e3<=Date.now());
  if(I&&Object.values(h.events?.splits||{}).find(O=>Number(O.date)*1e3>=Date.parse(I+"T00:00:00+03:00")&&Number(O.date)*1e3<=x.timestamp))throw Error("Elde tutma döneminde hisse bölünmesi var. Miktar otomatik değiştirilmedi; manuel değerleme gerekli.");
  if(E)throw Error("Bu geçmiş fiyat sonraki hisse bölünmesinden etkileniyor. Miktar veya maliyet otomatik değiştirilmedi; bu tarih için manuel fiyat kullanın.");
  return{
    ...x,currency:m.currency,source:"Yahoo Finance · "+g,sourceUrl:"https://finance.yahoo.com/quote/"+encodeURIComponent(g)+"/",transport:"cors.dev",marketSymbol:g,exchange:m.exchangeName,instrumentType:m.instrumentType,providerName:m.longName||m.shortName||g
  }
}
function th(d,g,k,I){
  if(d?.kod!==k||typeof d.ad!="string"||!["YAT","EMK","BYF"].includes(d.tip))throw Error("Fon kimliği doğrulanamadı.");
  const y=String(g).replace(/^\uFEFF/,"").trim().split(/\r?\n/),h=y.shift()?.split(";");
  if(h?.[0]!=="tarih"||h[1]!=="fiyat")throw Error("Fon fiyat geçmişi biçimi değişmiş.");
  const m=[];
  for(const P of y){
    const[B,C]=P.split(";");
    if(!wa.default.date(B)||B>I)continue;
    const x=String(C||"").trim().replace(",",".");
    !/^\d+(?:\.\d+)?$/.test(x)||wa.default.rat(x).cmp("0")<=0||m.push({
      date:B,value:kn(x)
    })
  }
  const D=m.sort((P,B)=>P.date.localeCompare(B.date)).at(-1);
  if(!D)throw Error("Bu fon için istenen tarihe kadar fiyat bulunamadı.");
  return{
    ...D,currency:"TRY",source:"fonfiyat.com.tr / TEFAS · "+k,sourceUrl:"https://fonfiyat.com.tr/fon/"+k,transport:"cors.dev",marketSymbol:k,providerName:d.ad
  }
}
function ah({
  fetchImpl:d=(...I)=>fetch(...I),storage:g,now:k=()=>Date.now()
}
={}){
  if(g===void 0)try{
    g=globalThis.localStorage
  }catch{
    g=null
  }
  const I=new Map,y=new Map;
  async function h(C,x="json"){
    const E="coingos.publicMarket.v1:"+C;
    let S=I.get(E);
    if(!S)try{
      S=JSON.parse(g?.getItem(E)||"null")
    }catch{}
    if(S&&S.at<=k()&&k()-S.at<Ou)return S.data;
    if(y.has(E))return y.get(E);
    const O=(async()=>{
      const w=await d(ls+C,{
        credentials:"omit",referrerPolicy:"no-referrer",signal:AbortSignal.timeout(15e3)
      });
      if(!w.ok)throw Error(w.status===429?"Fiyat kaynağının istek sınırına ulaşıldı. Son kayıtlı değer korunuyor.":"Hisse/fon fiyat kaynağına ulaşılamadı.");
      const V=x==="text"?await w.text():await w.json(),U={
        at:k(),data:V
      };
      I.set(E,U);
      try{
        g?.setItem(E,JSON.stringify(U))
      }catch{}
      return V
    })().finally(()=>y.delete(E));
    return y.set(E,O),O
  }
  const m=C=>{
    const x=String(C).trim().toUpperCase();
    if(!/^[A-Z0-9][A-Z0-9.^=-]{0,31}$/.test(x))throw Error("Geçerli Yahoo sembolü girin (THYAO.IS, AAPL, SPY).");
    return x
  },D=C=>{
    const x=String(C).trim().toUpperCase();
    if(!/^[A-Z0-9]{3}$/.test(x))throw Error("Üç karakterli fon kodunu girin (AFA, TTA, TI1).");
    return x
  };
  async function P(C,x){
    if(C==="yahoo"){
      const E=m(x),S=await h("https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(E)+"?range=1mo&interval=1d&events=splits"),O=S?.chart?.result?.[0]?.meta;
      if(S?.chart?.error||O?.symbol?.toUpperCase()!==E||!["EQUITY","ETF"].includes(O.instrumentType)||!["TRY","USD"].includes(O.currency))throw Error("Bu sembol için desteklenen hisse/ETF bulunamadı.");
      return{
        kind:C,baseId:E,name:O.longName||O.shortName||E,exchange:O.exchangeName,currency:O.currency,instrumentType:O.instrumentType
      }
    }
    if(C==="tefas"){
      const E=D(x),S=await h("https://fonfiyat.com.tr/v1/funds/"+E+".json");
      if(S?.kod!==E||!S.ad||!["YAT","EMK","BYF"].includes(S.tip))throw Error("Fon kodu doğrulanamadı.");
      return{
        kind:C,baseId:E,name:S.ad,currency:"TRY",fundType:S.tip
      }
    }
    throw Error("Desteklenmeyen fiyat kaynağı.")
  }
  async function B(C,x,{
    basisDate:E
  }
  ={}){
    if(!wa.default.date(x)||x>wa.default.today())throw Error("Geçerli rapor tarihi seçin.");
    if(C.kind==="yahoo"){
      const S=m(C.baseId),O=Math.floor(Math.min(Date.parse(Number(x.slice(0,4))-1+"-12-01T00:00:00Z"),E?Date.parse(E+"T00:00:00+03:00")-31*864e5:1/0)/1e3),w=Math.floor(Date.parse(wa.default.today()+"T00:00:00+03:00")/1e3)+86400,V=await h("https://query1.finance.yahoo.com/v8/finance/chart/"+encodeURIComponent(S)+"?period1="+O+"&period2="+w+"&interval=1d&events=splits&includePrePost=false"),U=eh(V,S,x,E);
      if(C.exchange&&U.exchange!==C.exchange||C.currency&&U.currency!==C.currency)throw Error("Piyasa kimliği/para birimi değişmiş. Varlık tanımını doğrulayın.");
      return U
    }
    if(C.kind==="tefas"){
      const S=D(C.baseId),O=await h("https://fonfiyat.com.tr/v1/funds/"+S+".json"),w=Number(x.slice(0,4))-1+"-12-01",V=await h("https://fonfiyat.com.tr/v1/funds/"+S+"/history.csv?from="+w,"text");
      return th(O,V,S,x)
    }
    throw Error("Desteklenmeyen fiyat kaynağı.")
  }
  return{
    validate:P,price:B
  }
}