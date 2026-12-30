var b=ba(Ua(),1),Ls=["income","expenses","investments","crypto","cryptoBook","balance"],Dt=(d,g=100)=>b.default.rat(String(d)).div(String(g)).text(),hr=b.default.clone;
function Iu(d,g={}){
  const k=hr(d);
  for(const y of k.balance.debts||[])y.legacyOpeningOnly=!0,y.date=y.date||y.valued,y.historicalRate=y.historicalRate||Dt(y.rate,1e6),y.type==="card"&&(y.cardId||=y.id,y.cardBaseline||={
    date:y.valued,amount:Dt(y.remaining),rate:Dt(y.rate,1e6),includedPaymentIds:(k.balance.payments||[]).filter(h=>h.debtId===y.id&&h.date<=y.valued&&!h.voided).map(h=>h.id)
  });
  let I=0;
  for(const y of Ls)for(const h of["records","trades","lots","sales","assets","assetSales","debts","payments"])for(const m of k[y][h]||[])m.stableOrder??=I++;
  return{
    version:3,revision:0,legacy:k,finance:b.default.empty(),baseRevisions:{
      ...g
    },audit:[],rateDrafts:[]
  }
}
function $r(d){
  return d?.version===3&&Number.isInteger(d.revision)&&d.revision>=0&&Ls.every(g=>d.legacy?.[g]&&d.legacy[g].version===1)&&b.default.valid(d.finance)&&Array.isArray(d.audit)&&Array.isArray(d.rateDrafts)
}
var qa=d=>d.historicalRate||d.rateMicros&&Dt(d.rateMicros,1e6)||d.rate&&Dt(d.rate,1e6)||null;
function Os(d,g){
  const k=[],I=[],y=hr(d.cryptoBook.baskets||[]);
  let h=0;
  const m=(B,C,x={})=>{
    const E=x.instrumentId||C+":"+B;
    return I.some(S=>S.id===E)||I.push({
      id:E,symbol:B,name:x.name||B,kind:C,provider:x.provider||null,...x.valueCurrency?{
        valueCurrency:x.valueCurrency
      }:{}
    }),E
  },D=(B,C,x,E,S)=>k.push({
    id:B,type:C,date:x,order:S?.stableOrder??h++,currency:"TRY",rate:qa(S),estimated:!!S?.estimated,description:S?.description||"",...E
  });
  for(const B of["income","expenses"])for(const C of d[B].records||[])C.id.startsWith("demo-")||D(B+":"+C.id,C.refundOf?"refund":C.capitalized?"asset-improve":B==="income"?"income":"expense",C.date,{
    amount:C.nativeAmount||Dt(C.amountKurus),currency:C.nativeCurrency||"TRY",category:C.category,...C.assetId?{
      assetId:C.assetId
    }:{},...C.cardId?{
      cardId:C.cardId,cardPeriod:C.cardPeriod
    }:{},...C.statementId?{
      statementId:C.statementId
    }:{},...C.refundOf?{
      relatedId:C.refundOf
    }:{},legacySection:B,legacyId:C.id
  },C);
  for(const B of d.cryptoBook.lots||[]){
    const C=m(B.symbol,"crypto",B);
    D("crypto-buy:"+B.id,"buy",B.date,{
      instrumentId:C,lotId:B.id,price:B.price,quantity:B.quantity,fee:B.fee,currency:"USD",basketId:B.basketId,code:B.code,legacyStatus:B.status,legacyClosureMissing:B.status==="closed"&&!(d.cryptoBook.sales||[]).some(x=>x.lotId===B.id)
    },B)
  }
  for(const B of d.cryptoBook.sales||[]){
    const C=d.cryptoBook.lots.find(x=>x.id===B.lotId);
    if(!C)throw Error("Satışın bağlı alım kaydı bulunamadı.");
    D("crypto-sell:"+B.id,"sell",B.date,{
      instrumentId:m(C.symbol,"crypto",C),lotId:C.id,price:B.price,quantity:B.quantity,fee:B.fee,currency:"USD",code:C.code
    },B)
  }
  for(const B of["investments","crypto"])for(const C of d[B].trades||[]){
    if(C.id.startsWith("demo-"))continue;
    const x=g?.[B]?.find(E=>E.symbol===C.symbol)||{};
    D(B+":"+C.id,C.side,C.date,{
      instrumentId:m(C.symbol,B==="crypto"?"crypto":"investment",{
        ...x,...C
      }),lotId:B+":"+C.id,price:C.nativePrice||Dt(C.price),quantity:Dt(C.quantity,1e8),fee:C.nativeFee||Dt(C.fee),currency:C.nativeCurrency||"USD"
    },C)
  }
  const P=d.balance;
  for(const B of P.assets||[])D("asset-buy:"+B.id,"asset-buy",B.date,{
    assetId:B.id,name:B.name,amount:Dt(B.purchase),fee:Dt(B.acquisitionFees||0),rate:B.purchaseHistoricalRate||Dt(B.purchaseRate,1e6)
  },B),D("asset-value:"+B.id+":"+B.valued,"valuation",B.valued,{
    assetId:B.id,amount:Dt(B.value),rate:B.valuationHistoricalRate||Dt(B.rate,1e6)
  },B);
  for(const B of P.assetSales||[])D("asset-sale:"+B.id,"asset-sell",B.date,{
    assetId:B.assetId,amount:Dt(B.amount),fee:Dt(B.fee||0),rate:qa(B)
  },B);
  for(const B of P.debts||[]){
    if(B.type==="card"){
      const C=B.cardBaseline||{
        date:B.valued,amount:Dt(B.remaining),rate:Dt(B.rate,1e6)
      };
      D("legacy-card-balance:"+B.id,"card-balance",C.date,{
        cardId:B.cardId||B.id,amount:C.amount,rate:C.rate,order:Math.max(B.stableOrder||0,...(P.payments||[]).filter(x=>C.includedPaymentIds?.includes(x.id)).map(x=>x.stableOrder||0))+1
      },B);
      continue
    }
    D("debt-open:"+B.id,B.loan?"loan-open":"debt-open",B.date||B.valued,{
      debtId:B.id,amount:B.nativeInitial||Dt(B.initial),currency:B.nativeCurrency||"TRY",openingReference:!!B.legacyOpeningOnly,...B.loan?{
        net:B.loan.net,deductions:B.loan.deductions||"0",insurance:B.loan.insurance||"0"
      }:{}
    },B)
  }
  for(const B of P.debts||[])if(B.type!=="card")for(const C of B.balanceUpdates||[])D("debt-balance:"+B.id+":"+C.id,"debt-balance",C.date,{
    debtId:B.id,amount:C.amount,currency:B.nativeCurrency||"TRY",rate:C.rate,order:C.order,description:"Borç Bakiyesi Düzeltmesi"
  },B);
  for(const B of P.payments||[])if(!B.voided){
    const C=B.cardId?{
      cardId:B.cardId
    }:P.debts.find(x=>x.id===B.debtId&&x.type==="card");
    D("payment:"+B.id,C?"card-manual-pay":B.early?"loan-early":B.installmentId?"loan-pay":"loan-manual-pay",B.date,{
      debtId:B.debtId,...C?{
        cardId:C.cardId||C.id,cardPeriod:B.cardPeriod||void 0,closing:!!B.early,statementId:B.statementId||void 0,statementAllocations:B.statementAllocations||[]
      }:{},amount:B.nativeAmount||Dt(B.total),currency:B.nativeCurrency||"TRY",principal:B.nativePrincipal||Dt(B.principal),principalCurrency:B.principalCurrency||P.debts.find(x=>x.id===B.debtId)?.nativeCurrency||"TRY",interest:Dt(B.interest),fee:Dt(B.fees),allocationCurrency:B.allocationCurrency||B.nativeCurrency||"TRY",lateInterest:B.lateInterest||"0",latePaid:!!B.latePaid,estimated:!!B.allocationEstimated||!!B.estimated,allocationEstimated:!!B.allocationEstimated,combinedCost:!!B.combinedCost,manualSettlement:!!B.manualSettlement,...typeof B.includeInOpeningDebt=="boolean"?{
        includeInOpeningDebt:B.includeInOpeningDebt
      }:{},rate:qa(B),...B.installmentId?{
        installmentId:B.installmentId
      }:{},...B.replacementPlan?{
        replacementPlan:B.replacementPlan
      }:{}
    },B)
  }
  return{
    events:k,instruments:I,baskets:y
  }
}