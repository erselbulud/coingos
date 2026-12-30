cr=Sr((t,e)=>{
  var a=va(),r=Da(),n=Ua(),i=Nn(),s=vr(),o={
    "finance.cryptoBook.v1":"cryptoBook","finance.income.v1":"income","finance.transactions.v1":"expenses","finance.investments.v1":"investments","finance.crypto.v1":"crypto","finance.balance.v1":"balance"
  };
  function u(te){
    return te==="cryptoBook"?{
      version:1,baskets:[],lots:[]
    }:te==="balance"?{
      version:1,assets:[],debts:[],payments:[]
    }:["investments","crypto"].includes(te)?{
      version:1,trades:[]
    }:{
      version:1,records:[]
    }
  }
  function p(te,T){
    if(!T||T.version!==1)return!1;
    if(te==="cryptoBook")return s.valid(T);
    if(te==="balance")return n.valid(T);
    if(["income","expenses"].includes(te))return Array.isArray(T.records)&&new Set(T.records.map(me=>me.id)).size===T.records.length&&T.records.every(me=>!me.id?.startsWith("demo-")&&a.validRecord(me,te==="income"?i.income:a.categories));
    if(["investments","crypto"].includes(te)){
      if(!Array.isArray(T.trades)||new Set(T.trades.map(me=>me.id)).size!==T.trades.length||!T.trades.every(me=>typeof me.id=="string"&&me.id.length>0&&me.id.length<=100&&!me.id.startsWith("demo-")&&a.validDate(me.date)&&i[te].some(ze=>ze.symbol===me.symbol)&&["buy","sell"].includes(me.side)&&Number.isSafeInteger(me.quantity)&&me.quantity>0&&me.quantity<=99999999999999&&Number.isSafeInteger(me.price)&&me.price>0&&me.price<=99999999999999&&Number.isSafeInteger(me.fee)&&me.fee>=0&&me.fee<=99999999999999))return!1;
      try{
        return r.calculate(T.trades,i[te]),!0
      }catch{
        return!1
      }
    }
    return!1
  }
  function c(te){
    return Array.isArray(te)?"["+te.map(c).join(",")+"]":te&&typeof te=="object"?"{"+Object.keys(te).sort().map(T=>JSON.stringify(T)+":"+c(te[T])).join(",")+"}":JSON.stringify(te)
  }
  function R(te=[],T=[]){
    let me=new Map(te.map(ze=>[ze.id,ze]));
    for(let ze of T){
      if(me.has(ze.id)&&c(me.get(ze.id))!==c(ze))throw Error("Aynı kimlikte farklı kayıt bulundu: "+ze.id+". Mevcut kayıtların üzerine yazılmadı.");
      me.set(ze.id,ze)
    }
    return[...me.values()]
  }
  function F(te,T,me){
    if(te==="cryptoBook")return s.merge(T,me);
    if(!p(te,T)||!p(te,me))throw Error("Geçersiz veri: "+te);
    let ze;
    if(te==="balance")ze={
      ...T,assets:R(T.assets,me.assets),debts:R(T.debts,me.debts),payments:R(T.payments,me.payments)
    },(T.assetSales||me.assetSales)&&(ze.assetSales=R(T.assetSales,me.assetSales)),(T.accounts||me.accounts)&&(ze.accounts=R(T.accounts,me.accounts));
    else{
      let Ve=["income","expenses"].includes(te)?"records":"trades";
      ze={
        version:1,[Ve]:R(T[Ve],me[Ve])
      }
    }
    if(!p(te,ze))throw Error("Birleştirilmiş kayıtlar tutarlı değil: "+te);
    return ze
  }
  function Y(te){
    let T=te?.format==="finance-transfer-v1"?te.snapshots.map(ze=>ze.values):te?.format==="finance-local-backup-v1"?[te.values]:null;
    if(!T||!Array.isArray(T)||!T.length)throw Error("Finance yedek dosyası seçin.");
    let me={};
    for(let ze of T){
      if(!ze||typeof ze!="object")throw Error("Yedek biçimi geçersiz.");
      for(let[Ve,Oe]of Object.entries(ze)){
        let We=o[Ve];
        if(!We)continue;
        let tt;
        try{
          tt=typeof Oe=="string"?JSON.parse(Oe):Oe
        }catch{
          throw Error("Yedek içindeki JSON okunamadı: "+We)
        }
        if(!p(We,tt))throw Error("Yedek kaydı doğrulanamadı: "+We);
        me[We]=me[We]?F(We,me[We],tt):tt
      }
    }
    if(!Object.keys(me).length)throw Error("Yedekte aktarılabilecek kayıt bulunamadı.");
    return me
  }
  function ce(te,T){
    return te==="cryptoBook"?T.lots.length+(T.sales||[]).length:te==="balance"?T.assets.length+T.debts.length+(T.payments||[]).length+(T.assetSales||[]).length:(T.records||T.trades||[]).length
  }
  e.exports={
    CryptoBook:s,Finance:a,Portfolio:r,Balance:n,catalog:i,keys:o,empty:u,valid:p,merge:F,canonical:c,parseBackup:Y,count:ce
  }
})