function cr(d,g,k){
  const I=new Set(g.map(m=>m.id)),y=(m,D,P,B="historicalRate",C="rate")=>!I.has(D)||!k[P]?!1:(m[B]=k[P],C&&(m[C]=vr.default.rat(k[P]).mul("1000000").round()),!0);
  for(const m of["income","expenses"])for(const D of d[m].records||[])y(D,m+":"+D.id,D.date,"historicalRate","rateMicros")&&D.nativeCurrency==="USD"&&(D.nativeAmount||=vr.default.rat(String(D.amountKurus)).div("100").text(),D.amountKurus=vr.default.rat(D.nativeAmount).mul(D.historicalRate).mul("100").round());
  for(const m of d.cryptoBook.lots||[])y(m,"crypto-buy:"+m.id,m.date,"historicalRate",null);
  for(const m of d.cryptoBook.sales||[])y(m,"crypto-sell:"+m.id,m.date,"historicalRate",null);
  for(const m of["investments","crypto"])for(const D of d[m].trades||[])y(D,m+":"+D.id,D.date,"historicalRate",null);
  const h=d.balance;
  for(const m of h.assets||[])y(m,"asset-buy:"+m.id,m.date,"purchaseHistoricalRate","purchaseRate"),y(m,"asset-value:"+m.id+":"+m.valued,m.valued,"valuationHistoricalRate","rate");
  for(const m of h.assetSales||[])y(m,"asset-sale:"+m.id,m.date);
  for(const m of h.debts||[]){
    y(m,"debt-open:"+m.id,m.date||m.valued);
    for(const D of m.balanceUpdates||[])I.has("debt-balance:"+m.id+":"+D.id)&&k[D.date]&&(D.rate=k[D.date]);
    m.cardBaseline&&I.has("legacy-card-balance:"+m.id)&&k[m.cardBaseline.date]&&(m.cardBaseline.rate=k[m.cardBaseline.date])
  }
  for(const m of h.payments||[])y(m,"payment:"+m.id,m.date)
}
function bn(d,g="Kur"){
  const k=/(?<![\p{L}\p{N}_])(?:USD|TRY|TL)(?![\p{L}\p{N}_])/giu;
  return d.search(k)===-1?d:d.replace(/\s*[·:–-]\s*(?:1\s*(?:USD|TRY|TL)\s*(?:kaç|how many)\s*(?:USD|TRY|TL)\s*\??|(?:USD|TRY|TL)\s+per\s+(?:USD|TRY|TL))\s*$/gi,"").replace(k,"").replace(/\(\s*\)/g,"").replace(/^\s*1\s*(?=[·/|:–-]|$)/,"").replace(/^[\s·/|:–-]+|[\s·/|:–-]+$/g,"").replace(/\s{2,}/g," ").trim()||g
}