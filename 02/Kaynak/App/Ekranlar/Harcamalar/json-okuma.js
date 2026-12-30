async function oh(d,g){
  let k;
  try{
    k=JSON.parse(String(d).replace(/^\uFEFF/,""))
  }catch{
    throw Error("JSON dosyası okunamadı.")
  }
  if(!Array.isArray(k)||!k.length||k.length>5e3)throw Error("Dosya 1–5.000 harcama içeren JSON listesi olmalı.");
  const I=new Set;
  k=k.map((D,P)=>{
    if(!D||typeof D!="object"||Array.isArray(D))throw Error(P+1+". kayıt: harcama bir nesne olmalı.");
    let B=D.date;
    if(/^\d{2}\.\d{2}\.\d{4}$/.test(B||"")&&(B=B.split(".").reverse().join("-")),!b.default.date(B)||B>b.default.today())throw Error(P+1+". kayıt: geçerli işlem tarihi girin.");
    const C=D.amountTL??D.amount_tl,x=globalThis.FinanceCore.categories.find(E=>E.id===D.category||[E.name,si(E.name,"en"),si(E.name,"tr")].some(S=>S.toLocaleLowerCase("tr-TR")===String(D.category).trim().toLocaleLowerCase("tr-TR")));
    if(!x)throw Error(P+1+". kayıt: geçerli kategori girin.");
    if(typeof D.description!="string"||!D.description.trim()||D.description.length>160)throw Error(P+1+". kayıt: açıklama 1–160 karakter olmalı.");
    return g.decimal(C),I.add(B),{
      ...D,date:B,category:x.id,amountTL:C
    }
  });
  const y=new Map,h=[...I];
  let m=0;
  return await Promise.all(Array.from({
    length:Math.min(4,h.length)
  },async()=>{
    for(;
    m<h.length;
    ){
      const D=h[m++];
      y.set(D,(await g.history.fx(D)).value)
    }
  })),JSON.stringify(k.map(D=>({
    ...D,usdRate:y.get(D.date),historicalRate:y.get(D.date),nativeCurrency:"TRY",nativeAmount:g.decimal(D.amountTL),estimated:!!D.estimated
  })))
}