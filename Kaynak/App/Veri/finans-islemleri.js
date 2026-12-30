async function Hl(d){
  const{
    owner:g,catalog:k,notify:I,Finance:y,CryptoBook:h,Balance:m,Portfolio:D,onChange:P
  }
  =d,B=d.local||Nu(),C=d.remote||Ml(d),x=async()=>await B.read(g).catch(()=>null);
  let E;
  if(navigator.onLine===!1){
    const be=await x();
    E=be?.server||be?.state
  }else try{
    E=await C.read()
  }catch(be){
    if(!["unavailable","auth/network-request-failed"].includes(be.code)&&navigator.onLine!==!1)throw be;
    const X=await x();
    if(!X?.state)throw be;
    E=X.server||X.state
  }
  if(!E){
    const{
      legacy:be,baseRevisions:X
    }
    =d.loadLegacy?await d.loadLegacy():d;
    E=Jc(Iu(be,X),k),E.revision=0
  }
  if(!$r(E))throw Error("Finansal kayıtlar doğrulanamadı. Mevcut veri değiştirilmedi.");
  let S=null,O=null,w=!1;
  const U=await dp({
    owner:g,initial:E,remote:C,local:B,notify:I,onChange:()=>{
      w||(P?.(),S?.refresh())
    }
  }),se=b.default.clone(U.peek()),ve=on(se),$=Qr(se);
  (ve||$)&&await U.change(be=>{
    if(on(be),Qr(be),be.finance.opening){
      const X=b.default.state(be.finance);
      for(const ue of be.legacy.balance.debts){
        const Ge=X.debts[ue.id]||X.cardDebt[ue.cardId||ue.id];
        Ge!==void 0&&(ue.remaining=Ge.mul(100).round())
      }
    }
    return be
  },{
    silent:!0
  });
  const re=rh({
    get:()=>U.peek().finance,save:be=>U.change(X=>On(X,be),{
      silent:!0
    }),saveFx:async be=>{
      let X;
      return await U.change(ue=>(X=ue.finance.observations.find(Ge=>Ge.id===be.id)||be,X===be?On(ue,[{
        collection:"observations",entity:be
      }]):ue),{
        silent:!0
      }),X
    }
  }),Ee=()=>U.status(),Se=()=>U.get(),ye=(be,X=!1)=>{
    let ue=String(be).trim().replace(/\s/g,"");
    ue.includes(",")&&(ue=ue.replace(/\./g,"").replace(",","."));
    const Ge=b.default.rat(ue);
    if(Ge.cmp(0)<0||!X&&Ge.cmp(0)===0)throw Error("Geçerli "+(X?"sıfır veya pozitif":"pozitif")+" değer girin.");
    return Ge.text()
  },Ce=(be,X=!1)=>b.default.rat(ye(be,X)).mul(100).round(),q=(be,X)=>({
    nativePrice:ye(be,!0),nativeFee:ye(X||"0",!0),...S?.tradeMeta?.()
  });
  async function _(be){
    const X={};
    for(const ue of[...new Set(be.map(Ge=>Ge.date))])X[ue]=(await re.fx(ue)).value;
    return X
  }
  const j=new Set;
  async function H(be,X){
    const ue=Object.keys(be);
    if(ue.some(Ge=>j.has(Ge)))throw Error("Bu bölümde kayıt tamamlanıyor. Lütfen bekleyin.");
    ue.forEach(Ge=>j.add(Ge)),S?.submissionStarted?.(ue);
    try{
      const Ge=await oe(be,X);
      return S?.submissionComplete?.(ue),Ge
    }catch(Ge){
      throw S?.submissionComplete?.(ue,Ge),I(Ge.message,!0),Ge
    }finally{
      ue.forEach(Ge=>j.delete(Ge))
    }
  }
  async function oe(be,{
    metadata:X=!0
  }
  ={}){
    const ue=Se(),Ge=b.default.clone(ue.legacy);
    for(const[Tt,na]of Object.entries(be)){
      if(!Ls.includes(Tt))throw Error("Bilinmeyen veri bölümü.");
      Ge[Tt]=X&&S?S.enrich(Tt,b.default.clone(na),Ge[Tt]):b.default.clone(na)
    }
    be.balance&&(Ge.balance.debts=Ge.balance.debts.filter(Tt=>!Tt.virtualCard),is(Ge.balance,ue.legacy.balance,ue.finance.opening));
    const Ae=[];
    for(const Tt of Object.keys(be))X&&Ae.push(...Ge[Tt]._openingChanges||[]),delete Ge[Tt]._openingChanges;
    if(Ae.length&&!ue.finance.opening)throw Error("Önce Gelirler sayfasından başlangıç tarihi ve nakit bakiyesini hazırlayın.");
    let fe=Math.max(Date.now()*1e3,...[...ue.finance.events,...ue.finance.archive].map(Tt=>Tt.order||0));
    for(const Tt of Object.keys(be))for(const na of["records","trades","lots","sales","assets","assetSales","debts","payments"])for(const ta of Ge[Tt][na]||[]){
      const Zt=ue.legacy[Tt][na]?.find(la=>la.id===ta.id);
      ta.stableOrder=Zt?.stableOrder??++fe
    }
    be.cryptoBook&&(Ge.cryptoBook=h.normalizePositions(Ge.cryptoBook,ue.legacy.cryptoBook));
    const Je=new Map(Os(ue.legacy,k).events.map(Tt=>[Tt.id,Tt])),Xe=Os(Ge,k).events.filter(Tt=>{
      const na=Je.get(Tt.id);
      return!na||JSON.stringify({
        ...na,rate:null
      })!==JSON.stringify({
        ...Tt,rate:null
      })
    }),gt=await _(Xe);
    return cr(Ge,Xe,gt),await U.change(Tt=>{
      for(const Ta of Object.keys(be))if(JSON.stringify(Tt.legacy[Ta])!==JSON.stringify(ue.legacy[Ta]))throw Error("Form açıkken kayıtlar değişti. Form bilgileri korundu; tekrar karşılaştırın.");
      const na={
        ...Tt.legacy,...Object.fromEntries(Object.keys(be).map(Ta=>[Ta,Ge[Ta]]))
      };
      let ta=as(Tt,na,{
        catalog:k,historicalRates:gt
      });
      Ae.length&&(ta=J(ta,Ae));
      const Zt=Fe(ue.legacy,Ge,ta.finance);
      Zt.length&&(ta=On(ta,Zt));
      const la=S?.replayCommandId?.();
      return la&&(ta.finance.appliedCommands||=[],ta.finance.appliedCommands.includes(la)||ta.finance.appliedCommands.push(la)),ta
    }),!0
  }
  function Fe(be,X,ue){
    const Ge=[];
    for(const[Ae,fe]of Object.entries(X.cryptoBook.priceOverrides||{})){
      if(JSON.stringify(fe)===JSON.stringify(be.cryptoBook.priceOverrides?.[Ae]))continue;
      const Je=new Intl.DateTimeFormat("sv-SE",{
        timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
      }).format(new Date(fe.updatedAt)),Xe=ue.instruments.find(gt=>gt.kind==="crypto"&&gt.symbol===Ae);
      Xe&&Ge.push({
        collection:"observations",entity:{
          id:fe.source+":"+Xe.id+":"+fe.updatedAt,kind:"price",instrumentId:Xe.id,date:Je,value:fe.price,currency:"USD",source:fe.source==="manual"?"Manuel":"Gate "+(Xe.provider?.pair||Ae+"_USDT"),recordedAt:fe.updatedAt,...fe.source==="api"?{
            verifiedIdentity:!0
          }:{}
        }
      })
    }
    return Ge
  }
  function J(be,X){
    const ue=b.default.clone(be.finance.opening);
    for(const Ge of X)if(Ge.kind==="position"){
      const Ae=[...be.finance.archive,...be.finance.events].find(gt=>gt.id===Ge.eventId);
      if(!Ae||Ae.type!=="buy"||Ae.date>=ue.date)throw Error("Başlangıç pozisyonu başlangıç gününden önce edinilmiş bir alıma bağlı olmalı.");
      const fe=b.default.rat(Ae.quantity).mul(Ae.price).add(Ae.fee||"0"),Je={
        lotId:Ae.lotId||Ae.id,instrumentId:Ae.instrumentId,basketId:Ae.basketId||"",code:Ae.code||"",quantity:Ae.quantity,cost:fe.text(),fee:"0",currency:Ae.currency,rate:Ae.rate,date:Ae.date,estimated:!!Ae.estimated
      },Xe=ue.positions.findIndex(gt=>gt.lotId===Je.lotId);
      Xe<0?ue.positions.push(Je):ue.positions[Xe]=Je
    }else if(Ge.kind==="asset"){
      const Ae=be.legacy.balance.assets.find(Xe=>Xe.id===Ge.recordId);
      if(!Ae||Ae.date>=ue.date||Ae.valued>ue.date)throw Error("Başlangıç varlığının alış ve değerleme tarihleri başlangıç gününe uygun olmalı.");
      const fe={
        id:Ae.id,name:Ae.name,kind:Ae.kind,type:Ae.type,date:Ae.date,cost:Dt(Ae.purchase+(Ae.acquisitionFees||0)),value:Dt(Ae.value),currency:"TRY",rate:Ae.purchaseHistoricalRate||Dt(Ae.purchaseRate,1e6),valued:Ae.valued,estimated:!!Ae.estimated
      },Je=ue.assets.findIndex(Xe=>Xe.id===Ae.id);
      Je<0?ue.assets.push(fe):ue.assets[Je]=fe
    }else if(Ge.kind==="debt"){
      const Ae=be.legacy.balance.debts.find(Xe=>Xe.id===Ge.recordId);
      if(!Ae)throw Error("Başlangıç borcu bulunamadı.");
      const fe={
        id:Ae.cardId||Ae.id,name:Ae.name,amount:Ge.amount||Dt(Ae.remaining),currency:Ae.nativeCurrency||"TRY"
      },Je=ue.debts.findIndex(Xe=>Xe.id===fe.id);
      Je<0?ue.debts.push(fe):ue.debts[Je]=fe
    }
    if(ue.groups){
      const Ge=ue.groups[0],Ae=Object.fromEntries(ue.groups.map(fe=>[fe.id,b.default.pair(fe.amount,fe.currency,fe.rate)[ue.groupCurrency||ue.groups[0].currency].text()]));
      ue.groups=Uu(be,ue,ue.date,Ae,ue.groupCurrency||Ge.currency,Ge.rate)
    }
    return Au(be,ue,{
      catalog:k
    })
  }
  let G=-1;
  const ke=new Map,Ne=new Map;
  function _e(){
    G!==U.peek().revision&&(G=U.peek().revision,ke.clear(),Ne.clear())
  }
  function we(be=b.default.today()){
    return _e(),ke.has(be)||ke.set(be,b.default.state(U.peek().finance,be)),ke.get(be)
  }
  function et(be=b.default.today()){
    return _e(),Ne.has(be)||Ne.set(be,b.default.valued(U.peek().finance,be)),Ne.get(be)
  }
  function yt(be,X="9999-12-31"){
    const ue=U.peek().finance;
    if(!ue.opening)return null;
    const Ge=X==="9999-12-31"?b.default.today():X;
    if(Ge<ue.opening.date)return null;
    const Ae=we(Ge),fe=be.instrumentId||"crypto:"+be.symbol,Je=Ae.positions[fe],Xe=Je?.lots?.[be.id];
    return Xe?{
      quantity:Xe.quantity.text(),costCents:Je.quantity.cmp(0)>0?Je.cost.USD.mul(Xe.quantity).div(Je.quantity).mul(100).round():0
    }:{
      quantity:"0",costCents:0
    }
  }
  function ct(be,X=b.default.today()){
    const ue=U.peek().finance,Ge=be.instrumentId||"crypto:"+be.symbol,Ae=b.default.quote(ue,Ge,X),fe=b.default.fxAt(ue,X);
    return Ae&&(Ae.currency==="USD"||fe)?{
      price:Ae.currency==="USD"?Ae.value:b.default.rat(Ae.value).div(fe.value).text(),source:Ae.source,kind:Ae.date===X?"market":"last-known",date:Ae.date
    }:null
  }
  rs(h,{
    get:Se,lotState:yt,priceFor:ct,saleEdit:()=>S?.cryptoSaleEdit?.()
  });
  const Bt=m.__nativeBaseValid||m.valid;
  m.__nativeBaseValid=Bt,m.valid=be=>{
    const X=b.default.clone(be);
    X.debts=X.debts.filter(ue=>!(ue.virtualCard&&ue.initial===0&&ue.remaining===0&&!X.payments?.some(Ge=>Ge.debtId===ue.id)));
    for(const ue of X.debts||[])if(ue.nativeCurrency&&!["TRY","USD"].includes(ue.nativeCurrency))return!1;
    for(const ue of X.payments||[]){
      if(ue.nativeCurrency&&!["TRY","USD"].includes(ue.nativeCurrency)||!Number.isSafeInteger(ue.total)||ue.total<=0||[ue.principal,ue.interest,ue.fees].some(Ge=>!Number.isSafeInteger(Ge)||Ge<0)||b.default.rat(ue.lateInterest||"0").cmp(0)<0)return!1;
      (ue.lateInterest||ue.manualSettlement||ue.nativeCurrency!==ue.principalCurrency)&&(ue.total=ue.principal+ue.interest+ue.fees)
    }
    return Bt(X)
  },m.applyPayment=(be,X)=>{
    const ue=b.default.clone(be),Ge=S?.paymentEdit?.(),Ae=Ge?(ue.payments||[]).find(la=>la.id===Ge):null,fe=ue.debts.find(la=>la.id===X.debtId);
    if(!fe)throw Error("Borç kaydı bulunamadı.");
    if(!fe.legacyOpeningOnly&&fe.date&&X.date<fe.date)throw Error("Ödeme tarihi borç tarihinden önce olamaz.");
    Object.assign(X,S?.paymentMeta?.()||{}),X.nativeCurrency||=fe.nativeCurrency||"TRY",X.principalCurrency=fe.nativeCurrency||"TRY",X.allocationCurrency||=X.principalCurrency,X.nativeAmount=Dt(X.total),X.nativePrincipal=Dt(X.principal);
    const Je=b.default.rat(X.lateInterest||"0"),Xe=b.default.rat(Dt(X.principal+X.interest+X.fees)).add(Je);
    if(!Number.isSafeInteger(X.total)||X.total<=0||[X.principal,X.interest,X.fees].some(la=>!Number.isSafeInteger(la)||la<0)||Je.cmp(0)<0||X.nativeCurrency===X.principalCurrency&&!X.manualSettlement&&b.default.rat(X.nativeAmount).cmp(Xe)!==0)throw Error("Toplam ödeme = anapara + faiz + masraf olmalı.");
    let gt=Ae?.before??fe.remaining;
    const Tt=U.peek().finance,na=Ae&&Tt.events.find(la=>la.id==="payment:"+Ae.id),ta=na?.order??Number.MAX_SAFE_INTEGER;
    if(Tt.opening&&X.date>=Tt.opening.date){
      const la={
        ...Tt,events:Tt.events.filter(wn=>wn.id!==na?.id&&(wn.date<X.date||wn.date===X.date&&(wn.order??0)<ta))
      },Ta=b.default.state(la,X.date),Ni=Ta.debts[X.debtId]||Ta.cardDebt[fe.cardId||X.debtId];
      Ta.available&&Ni&&(gt=Ni.mul(100).round())
    }else fe.cardId||(gt=Wr(U.peek(),fe,X.date,Ae?.id).mul(100).round());
    if(X.manualSettlement&&(!X.early||X.principal!==gt))throw Error("Farklı kapama tutarı yalnızca tam kredi kapatmada kullanılabilir.");
    const Zt={
      ...Ae,...X,id:Ae?.id||X.id,voided:!1,before:gt,after:gt-X.principal,oldDue:Ae?.oldDue||fe.due||"",oldRate:Ae?.oldRate||fe.rate,oldValued:Ae?.oldValued||fe.valued,stableOrder:Ae?.stableOrder??Date.now()
    };
    if(Zt.after<0)throw Error("İlgili tarihte ödenen anapara kalan borcu aşıyor.");
    if(fe.remaining=Tt.opening&&X.date<Tt.opening.date?fe.remaining:fe.remaining+(Ae&&!Ae.voided?Ae.principal:0)-X.principal,fe.remaining<0)throw Error("Düzeltme sonraki anapara ödemelerini aşıyor.");
    if(fe.rate=X.rate,fe.valued=X.date,X.nextDue&&(fe.due=X.nextDue),fe.remaining===0&&(fe.due=""),ue.payments=[...(ue.payments||[]).filter(la=>la.id!==Zt.id),Zt],!m.valid(ue))throw Error("Ödeme bilgileri doğrulanamadı.");
    return ue
  },m.undoPayment=(be,X)=>{
    const ue=b.default.clone(be),Ge=(ue.payments||[]).find(Je=>Je.id===X);
    if(!Ge||Ge.voided)throw Error("Ödeme bulunamadı veya zaten geri alınmış.");
    const Ae=ue.debts.find(Je=>Je.id===Ge.debtId);
    if(!Ae)throw Error("Borç bulunamadı.");
    Ge.voided=!0;
    const fe=U.peek().finance.opening;
    return(!fe||Ge.date>=fe.date)&&(Ae.remaining+=Ge.principal),ue
  },m.deletePayment=(be,X)=>{
    const ue=be.payments?.find(Xe=>Xe.id===X);
    if(!ue||ue.voided)throw Error("Ödeme bulunamadı veya zaten silinmiş.");
    const Ge=m.undoPayment(be,X),Ae=Ge.payments.find(Xe=>Xe.id===X),fe=Ge.debts.find(Xe=>Xe.id===Ae.debtId);
    return be.payments.filter(Xe=>!Xe.voided&&Xe.debtId===Ae.debtId).sort((Xe,gt)=>Xe.date.localeCompare(gt.date)||(Xe.stableOrder||0)-(gt.stableOrder||0)).at(-1)?.id===X&&((!fe.due||Ae.nextDue&&fe.due===Ae.nextDue)&&(fe.due=Ae.oldDue||""),fe.rate===Ae.rate&&fe.valued===Ae.date&&(fe.rate=Ae.oldRate||fe.rate,fe.valued=Ae.oldValued||fe.valued)),Ae.deleted=!0,Ae.deletedAt=new Date().toISOString(),Ae.deletionReason="user-delete",Ge
  };
  const M=y.validRecord;
  y.validRecord=(be,X)=>M(Array.isArray(X)&&X.some(ue=>ue.id==="salary")&&(be.description===void 0||typeof be.description=="string"&&!be.description.trim())?{
    ...be,description:" "
  }:be,X);
  const ht=y.usdCents;
  y.usdCents=(be,X)=>be<0?-ht(-be,X):ht(be,X),D.calculate=(be,X)=>{
    const ue=Object.fromEntries(X.map(Je=>[Je.symbol,{
      ...Je,q:b.default.rat("0"),basis:b.default.rat("0"),real:b.default.rat("0")
    }])),Ge=U.peek().finance.opening;
    if(Ge)for(const Je of Ge.positions){
      const Xe=U.peek().finance.instruments.find(Tt=>Tt.id===Je.instrumentId);
      if(Xe?.kind!=="investment"||!ue[Xe.symbol])continue;
      const gt=ue[Xe.symbol];
      gt.q=gt.q.add(Je.quantity),gt.basis=gt.basis.add(b.default.pair(b.default.rat(Je.cost).add(Je.fee||"0"),Je.currency,Je.rate).USD)
    }
    for(const Je of[...be].filter(Xe=>!Ge||Xe.date>=Ge.date).map((Xe,gt)=>({
      ...Xe,index:gt
    })).sort((Xe,gt)=>Xe.date.localeCompare(gt.date)||(Xe.stableOrder??Xe.index)-(gt.stableOrder??gt.index))){
      const Xe=ue[Je.symbol];
      if(!Xe||!["buy","sell"].includes(Je.side)||!Number.isSafeInteger(Je.quantity)||Je.quantity<=0||!Number.isSafeInteger(Je.price)||Je.price<0||!Number.isSafeInteger(Je.fee)||Je.fee<0)throw Error("Geçersiz yatırım bilgisi.");
      let gt=b.default.rat(Je.nativePrice||Dt(Je.price)),Tt=b.default.rat(Je.nativeFee||Dt(Je.fee));
      if(Je.side==="buy"&&gt.cmp(0)===0)throw Error("Alış fiyatı sıfır olamaz.");
      if(Je.nativeCurrency==="TRY"){
        if(!Je.historicalRate)throw Error("İşlem tarihi kuru bekleniyor.");
        gt=gt.div(Je.historicalRate),Tt=Tt.div(Je.historicalRate)
      }
      const na=b.default.rat(String(Je.quantity)).div("100000000"),ta=na.mul(gt);
      if(Je.side==="buy")Xe.q=Xe.q.add(na),Xe.basis=Xe.basis.add(ta).add(Tt);
      else{
        if(na.cmp(Xe.q)>0)throw Error(Je.date+": elde bulunandan fazla satış yapılamaz.");
        if(Tt.cmp(ta)>0)throw Error("Komisyon satış tutarından büyük olamaz.");
        const Zt=na.cmp(Xe.q)===0?Xe.basis:Xe.basis.mul(na).div(Xe.q);
        Xe.real=Xe.real.add(ta.sub(Tt).sub(Zt)),Xe.basis=Xe.basis.sub(Zt),Xe.q=Xe.q.sub(na)
      }
    }
    const Ae=et(),fe=U.peek().finance;
    return Object.values(ue).map(Je=>{
      const Xe=fe.instruments.find(Ta=>Ta.kind==="investment"&&Ta.symbol===Je.symbol),gt=Ae.available&&!Ae.missingFx?Ae.positions.find(Ta=>Ta.id===Xe?.id):null,Tt=gt?.quantity||Je.q,na=gt?.cost.USD||Je.basis,ta=Xe&&b.default.quote(fe,Xe.id,b.default.today()),Zt=b.default.fxAt(fe,b.default.today()),la=gt?.value.USD||(ta&&(ta.currency==="USD"||Zt)?Tt.mul(ta.value).div(ta.currency==="USD"?"1":Zt.value):na);
      return{
        ...Je,quantity:Tt.mul("100000000").round(),cost:na.mul(100).round(),realized:Je.real.mul(100).round(),value:la.mul(100).round(),quote:Tt.cmp(0)>0?la.div(Tt).mul(100).round():0,average:Tt.cmp(0)>0?na.div(Tt).mul(100).round():0,provisional:gt?gt.kind==="cost":!ta
      }
    })
  };
  const Re={
    getItem:be=>{
      const X=d.keys[be];
      if(!X)throw Error("Bilinmeyen veri bölümü.");
      return JSON.stringify(He(X))
    },getData:be=>He(be),setItem:(be,X)=>H({
      [d.keys[be]]:JSON.parse(X)
    })
  };
  function He(be){
    const X=Se(),ue=b.default.clone(X.legacy[be]);
    if(be==="balance"&&X.finance.opening){
      const Ge=b.default.state(X.finance);
      for(const Ae of X.finance.cards){
        if(ue.debts.some(Je=>(Je.cardId||Je.id)===Ae.id))continue;
        const fe=Ge.cardDebt[Ae.id]||b.default.rat("0");
        ue.debts.push({
          id:Ae.id,cardId:Ae.id,virtualCard:!0,name:Ae.name,creditor:"",type:"card",assetId:"",initial:Math.max(fe.mul(100).round(),...X.legacy.balance.payments.filter(Je=>Je.cardId===Ae.id).map(Je=>Je.before),...[...X.finance.archive,...X.finance.events].filter(Je=>!Je.voided&&Je.type==="card-balance"&&Je.cardId===Ae.id).map(Je=>b.default.pair(Je.amount,Je.currency,Je.rate).TRY.mul(100).round())),remaining:fe.mul(100).round(),monthly:0,due:Ae.due||"",rate:b.default.rat(Ge.fx?.value||"1").mul("1000000").round(),valued:b.default.today(),nativeCurrency:"TRY"
        })
      }
      for(const Ae of ue.debts||[]){
        const fe=Ge.debts[Ae.id]||Ge.cardDebt[Ae.cardId||Ae.id];
        Ae.unresolvedBalance=fe===void 0,fe!==void 0&&(Ae.remaining=fe.mul(100).round());
        const Je=X.finance.cards.find(Tt=>Tt.id===Ae.cardId);
        Je&&(Ae.name=Je.name);
        const Xe=Ge.loanPlans[Ae.id],gt=Xe?.rows.find(Tt=>!Xe.paid.includes(Tt.id));
        Xe&&(Ae.monthly=gt?b.default.rat(gt.total).mul(100).round():0,Ae.due=gt?.date||"")
      }
    }
    return ue
  }
  async function ot(be){
    const X=U.peek().finance,ue=[...X.events,...X.archive].filter(fe=>fe.date>=be.date&&!fe.voided&&!fe.openingReference),Ge=ue.find(fe=>fe.legacyClosureMissing);
    if(Ge)throw Error((Ge.code||Ge.id)+": eski kapalı kaydın satış tarihi / tutarı bilinmiyor. Bu başlangıç tarihiyle kesin nakit üretilemez; kapanış bilgisini tamamlayın veya güncel başlangıç durumunu kullanın.");
    await re.fx(be.date);
    const Ae=[];
    for(const fe of ue.filter(Je=>!Je.rate))Ae.push({
      entity:{
        ...fe,rate:(await re.fx(fe.date)).value
      }
    });
    return U.change(fe=>De(Au(Ae.length?On(fe,Ae):fe,be,{
      catalog:k
    })))
  }
  async function Ft(be,X,ue=""){
    if(!b.default.date(be)||be>b.default.today())throw Error("Geçerli düzeltme tarihi seçin.");
    const Ge=await re.fx(be);
    return U.change(Ae=>{
      const fe=b.default.state(Ae.finance,be);
      if(!fe.available)throw Error("Önce başlangıç durumunu hazırlayın.");
      const Je=b.default.rat(X);
      if(Je.cmp(0)<0)throw Error("Nakit bakiyesi negatif olamaz.");
      const Xe=Je.sub(fe.cash);
      return De(On(Ae,[{
        entity:{
          id:"adjust:"+crypto.randomUUID(),type:"cash-adjust",date:be,amount:Xe.text(),currency:"TRY",rate:Ge.value,description:ue,balanceBefore:fe.cash.text(),balanceAfter:Je.text()
        }
      }]))
    })
  }
  function De(be){
    const X=S?.replayCommandId?.();
    return X&&(be.finance.appliedCommands||=[],be.finance.appliedCommands.includes(X)||be.finance.appliedCommands.push(X)),be
  }
  async function rt(be){
    return U.change(X=>De(On(X,be)))
  }
  const Nt=C.listen?.(be=>{
    if(document.querySelector("dialog[open]")){
      O=be;
      return
    }
    U.receive(be).catch(X=>I(X.message,!0))
  },be=>I("Sunucu bağlantısı bekleniyor; cihaz kayıtları korunuyor."));
  document.addEventListener("close",()=>{
    if(O&&!document.querySelector("dialog[open]")){
      const be=O;
      O=null,U.receive(be).catch(X=>I(X.message,!0))
    }
  },!0);
  let v=navigator.onLine===!1;
  window.addEventListener("offline",()=>{
    v||(v=!0,I("İnternet bağlantısı kesildi. Kayıtlar bu cihazda tutulacak."))
  }),window.addEventListener("online",()=>{
    v&&(v=!1,I("İnternet bağlantısı yeniden sağlandı.")),ne()
  });
  let Q=!1;
  async function ne(){
    if(!(w||Q||navigator.onLine===!1)){
      Q=!0;
      try{
        if(await U.sync(),Ee().conflict)return;
        for(const be of Ee().drafts)if(!be.paused)try{
          (be.kind==="form"?await S?.replayDraft?.(be):be.kind==="modal"?await S?.replayModal?.(be):await H(be.changes,{
            metadata:!1
          }))&&await U.clearDraft(be.id)
        }catch(X){
          if(navigator.onLine===!1||X.code==="offline-rate"||X instanceof TypeError)throw X;
          await U.pauseDraft(be.id,X.message),I("Bekleyen form inceleme gerektiriyor: "+X.message,!0)
        }
      }catch(be){
        I("Bekleyen kayıt henüz aktarılamadı: "+be.message,!0)
      }finally{
        Q=!1
      }
    }
  }
  const ie=new Map;
  async function ae(be){
    if(!b.default.date(be)||be>b.default.today())return;
    const X=we(be),ue=be+":"+Object.keys(X.positions||{}).sort().join(",")+(be===b.default.today()?":"+Math.floor(Date.now()/36e5):"");
    if(ie.has(ue))return ie.get(ue);
    const Ge=(async()=>{
      if(await re.fx(be),be<b.default.today()&&X.available){
        for(const[Ae,fe]of Object.entries(X.positions))if(fe.quantity.cmp(0)>0){
          const Je=U.peek().finance.instruments.find(Xe=>Xe.id===Ae);
          Je?.provider&&await re.price(Je,be)
        }
      }
    })().catch(Ae=>{
      ie.delete(ue),console.info("Rapor verisi için kayıtlı yedek kullanılacak",Ae.message)
    });
    return ie.set(ue,Ge),Ge
  }
  async function le(){
    const be=[...U.peek().finance.events,...U.peek().finance.archive].filter(ue=>!ue.voided&&!ue.rate&&ue.date<=b.default.today()),X={};
    for(const ue of[...new Set(be.map(Ge=>Ge.date))]){
      if(w||navigator.onLine===!1)return;
      try{
        X[ue]=(await re.fx(ue)).value
      }catch{}
    }
    Object.keys(X).length&&await U.change(ue=>{
      for(const Ge of[...ue.finance.events,...ue.finance.archive])!Ge.rate&&X[Ge.date]&&(Ge.rate=X[Ge.date]);
      return ue
    },{
      silent:!0
    })
  }
  function Be(){
    return{
      format:"coingos-mechanisms-v3",version:3,createdAt:new Date().toISOString(),state:Se(),debtAudit:Ru(Se()),device:U.exportPending()
    }
  }
  function Pe(be){
    const X=U.peek(),ue=be==="income"?X.legacy.income.records.map(Ge=>Ge.date):be==="expenses"?[...X.legacy.expenses.records.map(Ge=>Ge.date),...X.finance.events.filter(Ge=>["loan-pay","loan-manual-pay","loan-early","card-manual-pay","loan-open","refund"].includes(Ge.type)&&!Ge.voided).map(Ge=>Ge.date)]:[...X.finance.events,...X.finance.archive].filter(Ge=>!Ge.voided).map(Ge=>Ge.date).concat(X.finance.opening?[X.finance.opening.date]:[]);
    return[...new Set(ue.filter(Ge=>Ge<=b.default.today()).map(Ge=>Ge.slice(0,4)))].sort()
  }
  function Ke(be){
    const X=typeof be=="string"?JSON.parse(be):be,ue=X?.state?X:JSON.parse(X?.values?.["coingos.mechanisms.v3"]||"null");
    if(!ue||ue.version!==3||!$r(ue.state))throw Error("Finansal yedek doğrulanamadı. Mevcut kayıtlar değiştirilmedi.");
    return ue
  }
  async function Ye(be){
    const X=Ke(be),ue=X.state;
    if(ue.legacy.balance.debts.some(Ae=>U.peek().finance.deletedDebtIds?.includes(Ae.id))||[...ue.finance.events,...ue.finance.archive].some(Ae=>U.peek().finance.deletedDebtIds?.includes(Ae.debtId)))throw Error("Yedek daha önce silinen bir borç içeriyor. Mevcut kayıtlar değiştirilmedi.");
    const Ge=await U.change(Ae=>{
      const fe=b.default.clone(Ae),Je=(Xe,gt,Tt)=>{
        const na=new Map(Xe.map(ta=>[ta.id,ta]));
        for(const ta of gt){
          const Zt=na.get(ta.id);
          if(Zt&&JSON.stringify(Zt)!==JSON.stringify(ta))throw Error(Tt+": aynı kimlikte farklı kayıt var; üzerine yazılmadı ("+ta.id+").");
          Zt||na.set(ta.id,b.default.clone(ta))
        }
        return[...na.values()]
      };
      for(const Xe of Ls)for(const[gt,Tt]of Object.entries(ue.legacy[Xe]))if(Array.isArray(Tt))fe.legacy[Xe][gt]=Je(fe.legacy[Xe][gt]||[],Tt,Xe);
      else if(gt!=="version"){
        const na=fe.legacy[Xe][gt];
        if(na&&JSON.stringify(na)!==JSON.stringify(Tt))throw Error(Xe+": fiyat / ek bilgi çakışması.");
        fe.legacy[Xe][gt]=b.default.clone(Tt)
      }
      if(fe.finance.opening&&ue.finance.opening&&JSON.stringify(fe.finance.opening)!==JSON.stringify(ue.finance.opening))throw Error("Yedekteki başlangıç durumu mevcut durumdan farklı. Başlangıç Durumu üzerinden düzeltin.");
      fe.finance.opening||=b.default.clone(ue.finance.opening);
      for(const Xe of["instruments","cards","statements","loans","baskets","events","archive","observations","audit"])fe.finance[Xe]=Je(fe.finance[Xe],ue.finance[Xe],Xe);
      if(fe.finance.appliedCommands=[...new Set([...fe.finance.appliedCommands||[],...ue.finance.appliedCommands||[]])],!b.default.valid(fe.finance))throw Error("Birleştirilmiş finansal yedek doğrulanamadı.");
      return fe.finance.opening&&b.default.state(fe.finance),fe
    });
    return await U.mergeDrafts(X.device?.drafts||[]),Ge
  }
  const Lt=(be,X="TRY")=>(X==="TRY"?"₺":"$")+b.default.rat(Dt(be)).text(2).split(".")[0].replace(/\B(?=(\d{3})+(?!\d))/g,"."),Yt={
    openOpening:()=>{
      if(!w)return S?.opening()
    },headingText:be=>bn(be,globalThis.CoingosI18n?.language==="en"?"Exchange Rate":"Kur"),deleteAsset:(be,X)=>U.change(ue=>{
      if(X!==void 0&&ue.revision!==X)throw Error("Varlık kayıtları değişti. Silmeden önce yeniden kontrol edin.");
      return Wc(ue,be,{
        catalog:k
      })
    }),deletionSummary:Fn,ledgerDeletionSummary:(be,X)=>{
      const ue=U.peek().legacy[be].records.find(Ge=>Ge.id===X);
      if(!ue)throw Error("İşlem bulunamadı.");
      return Fn({
        description:ue.description,amount:Lt(b.default.rat(ue.nativeAmount||Dt(ue.amountKurus)).mul(100).round(),ue.nativeCurrency||"TRY"),label:"İşlem Tutarı",note:"Bu işlem silinecek. Nakit bakiyesi ve toplamlar kalan kayıtlardan yeniden hesaplanacak."
      })
    },deleteInvestment:(be,X)=>U.change(ue=>{
      if(X!==void 0&&ue.revision!==X)throw Error("Yatırım kayıtları değişti. Silmeden önce yeniden kontrol edin.");
      return Qc(ue,be,{
        catalog:k
      })
    }),deleteCryptoLot:(be,X,ue)=>U.change(Ge=>{
      if(ue!==void 0&&Ge.revision!==ue)throw Error("Kripto kaydı değişti. Silmeden önce yeniden kontrol edin.");
      return $c(Ge,be,X,{
        catalog:k
      })
    }),deleteDebt:(be,X,ue)=>U.change(Ge=>{
      if(ue!==void 0&&Ge.revision!==ue)throw Error("Borç kaydı değişti. Silmeden önce yeniden kontrol edin.");
      return ss(Ge,be,X)
    }),auditDebts:()=>Ru(Se()),nativeMoney:Lt,debtCurrency:be=>U.peek().legacy.balance.debts.find(X=>X.id===be)?.nativeCurrency||"TRY",P:b.default,store:U,history:re,get:Se,peek:U.peek,stateAt:we,status:Ee,facade:Re,commitLegacy:H,valued:et,priceFor:ct,position:yt,setOpening:ot,cashAdjustment:Ft,financeChanges:rt,notify:I,catalog:k,keys:d.keys,owner:g,decimal:ye,unitCents:Ce,tradeFields:q,entityId:be=>S?.replayEntityId?.(be)||(be==="crypto-sale"?S?.cryptoSaleEdit?.():null)||crypto.randomUUID(),tradeEdit:()=>S?.tradeEdit?.()||null,years:Pe,ensureReport:ae,backup:Be,parseBackup:Ke,importBackup:Ye,reload:async()=>{
      const be=await C.read();
      be&&await U.receive(be)
    },legacyChanged:be=>{
      U.block("Eski sürüm "+be+" kayıtlarını değiştirdi. İki sürümün verileri karşılaştırılmadan yeni kayıtlar ezilmeyecek.")
    },stop(){
      w=!0,Nt?.()
    },setUI(be){
      S=be
    },draft:be=>U.draft({
      changes:be
    }),queueForm:be=>U.draft({
      kind:"form",...be
    }),reconnect:ne,startBackground(){
      ae(b.default.today()),le().catch(be=>I("Geçmiş kurların tamamlanması bekliyor.",!0)),setTimeout(()=>{
        ne()
      },100)
    }
  };
  return Yt.busy=()=>j.size>0,Yt.prepareExpenses=be=>oh(be,Yt),Yt.expenseLinks=()=>{
    const be=U.peek(),X=new Set(be.legacy.expenses.records.map(ue=>"expenses:"+ue.id));
    return Ps(be.finance).filter(ue=>ue.kind==="expense"&&!X.has(ue.id)&&ue.value.TRY.cmp(0)!==0).map(ue=>{
      const Ge=ue.event,Ae=be.legacy.balance.debts.find(Tt=>Tt.id===Ge.debtId),fe=be.finance.cards.find(Tt=>Tt.id===Ge.cardId),Je=be.finance.loans.find(Tt=>Tt.id===Ge.debtId)?.plan||Ae?.loan?.plan,Xe=Ge.installmentId?Je?.rows.findIndex(Tt=>Tt.id===Ge.installmentId)??-1:-1,gt=ue.value.TRY.mul(100).round();
      return{
        id:ue.id,date:ue.date,category:ue.category,categoryLabel:y.categories.find(Tt=>Tt.id===ue.category)?.name||"Diğer",description:Ge.combinedCost&&ue.id===Ge.id?"Finansman Maliyeti":ue.description||(Ge.type==="loan-open"?"Kredi Kesintisi / Sigorta":Ge.type==="refund"?"İade":"Kredi Faiz / Masrafı"),debtName:Ae?.name||fe?.name||"",installmentNumber:Xe>=0?Xe+1:null,amountKurus:gt,expenseKurus:gt,rateMicros:b.default.rat(Ge.rate).mul("1000000").round(),source:"debt-payment"
      }
    })
  },Yt.cancelCryptoSale=be=>H({
    cryptoBook:h.removeSale(U.peek().legacy.cryptoBook,be)
  },{
    metadata:!1
  }),Yt.expectedDraft=be=>S?.expectedDraft(be),Yt.paymentEdit=()=>S?.paymentEdit?.()||null,Yt.updateInvestmentPrices=async()=>{
    await re.fx(b.default.today());
    const be=U.peek().finance,X=b.default.state(be);
    let ue=0;
    for(const Ge of be.instruments.filter(Ae=>Ae.kind==="investment"&&(!X.available||X.positions[Ae.id]?.quantity.cmp(0)>0))){
      if(!Ge.provider){
        let Ae=null;
        try{
          if(["THYAO","SPY"].includes(Ge.symbol)?Ae=await re.validateSecurity("yahoo",Ge.symbol==="THYAO"?"THYAO.IS":"SPY"):["XAU","XAU-GRAM","USD"].includes(Ge.symbol)&&(Ae={
            kind:"frankfurter",baseId:Ge.symbol==="USD"?"USD":"XAU",...Ge.symbol==="XAU-GRAM"?{
              unit:"gram"
            }:Ge.symbol==="XAU"?{
              unit:"ons"
            }:{}
          }),Ae)await rt([{
            collection:"instruments",entity:{
              ...Ge,provider:Ae
            },expected:Ge
          }]),Ge.provider=Ae;
          else{
            ue++;
            continue
          }
        }catch{
          ue++;
          continue
        }
      }
      try{
        await re.price(Ge,b.default.today(),!0)||ue++
      }catch{
        ue++
      }
    }
    if(ue)throw Error("Bazı fiyatlar alınamadı. Son geçerli fiyatlar veya maliyet yedeği korunuyor.")
  },Yt.market=d.market?ih(d.market,Yt):null,Yt
}