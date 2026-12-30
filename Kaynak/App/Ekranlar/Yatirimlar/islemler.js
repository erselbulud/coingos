function _(v){
  const Q=v.window.PortfolioConfig;
  if(!Q)return;
  v.portfolioConfig=Q;
  const ne=ie=>{
    const ae=Q.assets.find(le=>le.symbol===ie.symbol);
    ae?Object.assign(ae,ie):Q.assets.push(ie)
  };
  for(const ie of d.peek().finance.instruments.filter(ae=>ae.kind==="investment"))ne({
    symbol:ie.symbol,name:ie.name,type:ie.provider?.kind==="tefas"?"Yatırım Fonu":ie.provider?.kind==="yahoo"?"Hisse / ETF":"Finansal Yatırım",color:"#987CFA",avatar:ie.symbol.slice(0,2),quote:0,instrumentId:ie.id,provider:ie.provider
  });
  for(const ie of[{
    symbol:"XAU-GRAM",name:"Gram Altın",type:"Değerli Maden · Gram",color:"#FFD23F",avatar:"Au",quote:0
  },{
    symbol:"XAG",name:"Gümüş · Ons",type:"Değerli Maden · Ons",color:"#C8D0D8",avatar:"Ag",quote:0,provider:{
      kind:"frankfurter",baseId:"XAG",unit:"ons"
    }
  },{
    symbol:"XPT",name:"Platin · Ons",type:"Değerli Maden · Ons",color:"#C8D0D8",avatar:"Pt",quote:0,provider:{
      kind:"frankfurter",baseId:"XPT",unit:"ons"
    }
  },{
    symbol:"XPD",name:"Paladyum · Ons",type:"Değerli Maden · Ons",color:"#C8D0D8",avatar:"Pd",quote:0,provider:{
      kind:"frankfurter",baseId:"XPD",unit:"ons"
    }
  },{
    symbol:"USD",name:"Dolar Yatırımı",type:"Döviz Yatırımı",color:"#68CC76",avatar:"$",quote:0
  },{
    symbol:"__new",name:"Yeni Varlık",type:"Yatırım",color:"#987CFA",avatar:"+",quote:0
  }])Q.assets.some(ae=>ae.symbol===ie.symbol)||Q.assets.push(ie)
}
function j(v){
  const Q=v.document.getElementById("tradeForm");
  Q&&(Q.closest("dialog").classList.add("rules-investment-dialog"),q(Q,mr("nativeCurrency","İşlem Para Birimi",[["USD","USD"],["TRY","TL"]])+mr("providerKind","Fiyat Kaynağı",[["auto","Seçili Varlığa Göre Otomatik"],["yahoo","Hisse / ETF · Yahoo"],["tefas","Fon · TEFAS"],["gold-gram","Gram Altın"],["gold-ons","Ons Altın"],["currency","Döviz"],["manual","Manuel Değerleme"]])+Ca("providerCode","Sembol / Fon Kodu","text","")+Ur("estimatedInvestment","Alış Tarihi / Maliyet Tahmini")+Ur("openingInvestment","Başlangıçta Mevcut Pozisyon Olarak Ekle")),Q.querySelector("[data-rules-field=openingInvestment]").closest("label").hidden=!0,v.document.getElementById("tradeAsset").addEventListener("change",()=>{
    const ne=v.document.getElementById("tradeAsset").value,ie=v.portfolioConfig.assets.find(ae=>ae.symbol===ne);
    Q.querySelector("[data-rules-field=providerCode]").value=ie?.provider?.baseId||{
      THYAO:"THYAO.IS",SPY:"SPY",XAU:"XAU","XAU-GRAM":"XAU",USD:"USD"
    }
    [ne]||""
  }),Q.querySelector("[data-rules-field=providerKind]").closest("label").hidden=!0,v.investmentPicker=mh(v))
}
async function H(v,Q){
  const ne=ue=>Q.querySelector('[data-rules-field="'+ue+'"]'),ie=v.document.getElementById("tradeDate").value;
  if(!b.default.date(ie)||ie>b.default.today())throw Error("Geçerli işlem tarihi seçin.");
  const ae=v.document.getElementById("tradeAsset").value;
  if(!ae)throw Error("Varlık seçin.");
  Q.dataset.rulesRate=(await d.history.fx(ie)).value;
  const le=v.portfolioConfig.assets.find(ue=>ue.symbol===ae),Be=ne("providerKind").value,Pe=ne("providerCode").value.trim().toUpperCase(),Ke=(ae==="__new"&&v.investmentPicker?.group.value==="bist"&&Pe&&!Pe.endsWith(".IS")?Pe+".IS":Pe||le?.provider?.baseId||{
    THYAO:"THYAO.IS",SPY:"SPY",XAU:"XAU","XAU-GRAM":"XAU",USD:"USD"
  }
  [ae]||ae).trim().toUpperCase();
  let Ye=le?.provider||null;
  const Lt=Be==="auto"?Ye?.kind||(["THYAO","SPY"].includes(ae)?"yahoo":ae==="FON"?"tefas":ae==="XAU"?"gold-ons":ae==="XAU-GRAM"?"gold-gram":ae==="USD"?"currency":"manual"):Be;
  if(["yahoo","tefas"].includes(Lt)){
    const ue=await d.history.validateSecurity(Lt,Ke);
    if(Ye&&(Ye.kind!==ue.kind||Ye.baseId!==ue.baseId))throw Error("Seçili varlık ile fiyat kimliği farklı. Yeni Varlık seçeneğini kullanın.");
    Ye=ue
  }else if(Lt==="gold-gram"||Lt==="gold-ons"){
    if(ae==="__new"&&!["XAU","XAG","XPT","XPD"].includes(Ke))throw Error("XAU, XAG, XPT veya XPD kodu girin.");
    Ye={
      kind:"frankfurter",baseId:ae==="__new"?Ke:"XAU",unit:Lt==="gold-gram"?"gram":"ons"
    }
  }else if(Lt==="currency"){
    if(!/^[A-Z]{3}$/.test(Ke))throw Error("Üç harfli döviz kodu girin.");
    Ye={
      kind:"frankfurter",baseId:Ke
    }
  }else if(Lt==="manual"){
    if(ae==="__new"&&!/^[A-Z0-9][A-Z0-9._-]{0,23}$/.test(Ke))throw Error("Yeni varlık için geçerli kod girin.");
    Ye=null
  }
  const Xt=Ye&&d.peek().finance.instruments.find(ue=>ue.kind==="investment"&&ue.provider?.kind===Ye.kind&&ue.provider?.baseId===Ye.baseId&&(ue.provider?.unit||"")===(Ye.unit||"")),Yt=Xt?.symbol||(ae==="__new"&&v.investmentPicker?.group.value==="bist"?Ke.replace(/\.IS$/,""):ae==="__new"?Ke:ae),be=Xt?.id||le?.instrumentId||"investment:"+Yt,X=Ye?.name||(Yt==="XAU-GRAM"?"Gram Altın":le?.name==="Yeni Varlık"?Ke:le?.name||Ke);
  if(v.preparedInvestment={
    symbol:Yt,instrumentId:be,name:X,provider:Ye,nativeCurrency:ne("nativeCurrency").value,estimated:ne("estimatedInvestment").checked,historicalRate:Q.dataset.rulesRate
  },!v.portfolioConfig.assets.some(ue=>ue.symbol===Yt)){
    v.portfolioConfig.assets.push({
      symbol:Yt,name:X,type:"Finansal Yatırım",color:"#987CFA",avatar:Yt.slice(0,2),quote:0,instrumentId:be,provider:Ye
    });
    const ue=new Option(Yt+" · "+X,Yt);
    v.document.getElementById("tradeAsset").add(ue)
  }
  v.document.getElementById("tradeAsset").value=Yt
}