Ua=Sr({
  "work/mechanisms/finance-core.cjs"(d,g){
    (function(k){
      "use strict";
      const I=(J,G)=>{
        for(J=J<0n?-J:J,G=G<0n?-G:G;
        G;
        ){
          const ke=J%G;
          J=G,G=ke
        }
        return J||1n
      };
      class y{
        constructor(G=0n,ke=1n){
          if(G=BigInt(G),ke=BigInt(ke),!ke)throw Error("Sıfıra bölünemez.");
          ke<0n&&(G=-G,ke=-ke);
          const Ne=I(G,ke);
          this.n=G/Ne,this.d=ke/Ne
        }
        add(G){
          return G=h(G),new y(this.n*G.d+G.n*this.d,this.d*G.d)
        }
        sub(G){
          return G=h(G),this.add(new y(-G.n,G.d))
        }
        mul(G){
          return G=h(G),new y(this.n*G.n,this.d*G.d)
        }
        div(G){
          return G=h(G),new y(this.n*G.d,this.d*G.n)
        }
        cmp(G){
          G=h(G);
          const ke=this.n*G.d-G.n*this.d;
          return ke<0n?-1:ke>0n?1:0
        }
        round(){
          const G=this.n<0n?-this.n:this.n;
          return Number((G*2n+this.d)/(2n*this.d))*(this.n<0n?-1:1)
        }
        text(G=18){
          const ke=this.n<0n?"-":"",Ne=this.n<0n?-this.n:this.n,_e=10n**BigInt(G),we=(Ne*_e+this.d/2n)/this.d;
          return ke+we/_e+(we%_e?"."+String(we%_e).padStart(G,"0").replace(/0+$/,""):"")
        }
      }
      function h(J){
        if(J instanceof y)return J;
        if(typeof J=="bigint")return new y(J);
        if(typeof J=="number"&&!Number.isSafeInteger(J))throw Error("Ondalık tutarı metin olarak girin.");
        const G=/^(-?)(\d{1,18})(?:\.(\d{1,18}))?$/.exec(String(J));
        if(!G)throw Error("Geçerli bir tutar girin (en fazla 18 ondalık).");
        return new y(BigInt((G[1]||"")+G[2]+(G[3]||"")),10n**BigInt(G[3]?.length||0))
      }
      const m=()=>h("0"),D=J=>JSON.parse(JSON.stringify(J)),P=J=>/^\d{4}-\d{2}-\d{2}$/.test(J)&&!isNaN(Date.parse(J))&&new Date(J+"T12:00:00Z").toISOString().slice(0,10)===J;
      function B(){
        return new Intl.DateTimeFormat("en-CA",{
          timeZone:"Europe/Istanbul",year:"numeric",month:"2-digit",day:"2-digit"
        }).format(new Date)
      }
      function C(J,G,ke){
        if(!["TRY","USD"].includes(G))throw Error("Para birimi TL veya USD olmalı.");
        const Ne=h(J),_e=h(ke);
        if(_e.cmp(0)<=0)throw Error("Bu tarihin USD/TL kuru bulunamadı.");
        return G==="TRY"?{
          TRY:Ne,USD:Ne.div(_e)
        }:{
          TRY:Ne.mul(_e),USD:Ne
        }
      }
      const x=(J,G)=>({
        TRY:J.TRY.add(G.TRY),USD:J.USD.add(G.USD)
      }),E=(J,G)=>({
        TRY:J.TRY.sub(G.TRY),USD:J.USD.sub(G.USD)
      }),S=(J,G)=>({
        TRY:J.TRY.mul(G),USD:J.USD.mul(G)
      }),O=()=>({
        TRY:m(),USD:m()
      }),w=["income","expense","refund","buy","sell","asset-buy","asset-sell","asset-improve","valuation","debt-open","debt-balance","debt-pay","loan-open","loan-pay","loan-manual-pay","loan-early","card-balance","card-pay","card-manual-pay","cash-adjust"];
      function V(){
        return{
          version:2,opening:null,instruments:[],cards:[],statements:[],loans:[],baskets:[],events:[],archive:[],observations:[],audit:[],migration:null
        }
      }
      function U(J){
        try{
          if(J?.version!==2)return!1;
          for(const G of["deletedDebtIds","debtDeletionReplayIds"])if(J[G]!==void 0&&(!Array.isArray(J[G])||J[G].some(ke=>typeof ke!="string"||!ke)))return!1;
          for(const G of["instruments","cards","statements","loans","baskets","events","archive","observations","audit"])if(!Array.isArray(J[G]))return!1;
          for(const G of["instruments","cards","statements","loans","baskets","events"])if(J[G].some(ke=>typeof ke.id!="string"||!ke.id||ke.id.length>160)||new Set(J[G].map(ke=>ke.id)).size!==J[G].length)return!1;
          if(J.opening){
            if(J.opening.groups!==void 0){
              if(!Array.isArray(J.opening.groups)||new Set(J.opening.groups.map(G=>G.id)).size!==J.opening.groups.length)return!1;
              for(const G of J.opening.groups){
                if(!["crypto","gold","property","movable","securities","currency","other"].includes(G.id)||h(G.amount).cmp(0)<0||!Array.isArray(G.members)||!Number.isFinite(G.recordedAt))return!1;
                C(G.amount,G.currency,G.rate);
                for(const ke of G.members)if(!["asset","position"].includes(ke.kind)||h(ke.weight||"0").cmp(0)<0||ke.kind==="position"&&h(ke.quantity).cmp(0)<=0)return!1
              }
            }
            if(J.opening.receivables?.length||!P(J.opening.date)||h(J.opening.cash).cmp(0)<0)return!1;
            for(const G of["positions","assets","debts","receivables"])if(!Array.isArray(J.opening[G]))return!1;
            for(const G of J.opening.assets){
              if(!G.name?.trim()||h(G.cost).cmp(0)<=0||h(G.value).cmp(0)<0||!P(G.date)||G.date>J.opening.date||!P(G.valued||J.opening.date)||(G.valued||J.opening.date)>J.opening.date)return!1;
              C(G.cost,G.currency||"TRY",G.rate)
            }
            for(const G of[...J.opening.debts,...J.opening.receivables])if(!G.id||!G.name?.trim()||h(G.amount).cmp(0)<0||G.currency!==void 0&&!["TRY","USD"].includes(G.currency))return!1;
            for(const G of J.opening.positions){
              if(!P(G.date)||G.date>J.opening.date||h(G.quantity).cmp(0)<=0||h(G.cost).cmp(0)<=0||h(G.fee||"0").cmp(0)<0||!J.instruments.some(ke=>ke.id===G.instrumentId))return!1;
              C(G.cost,G.currency,G.rate)
            }
          }
          for(const G of J.loans)if(!G.id||!G.name?.trim()||!G.plan||!Array.isArray(G.plan.rows)||G.plan.rows.some(ke=>!ke.id||!P(ke.date)||h(ke.principal).cmp(0)<0||h(ke.interest).cmp(0)<0||h(ke.fee||"0").cmp(0)<0)||G.openingPaidThrough!==void 0&&(!Number.isInteger(G.openingPaidThrough)||G.openingPaidThrough<0||G.openingPaidThrough>G.plan.rows.length)||G.basisAmount!==void 0&&G.plan.rows.slice(G.openingPaidThrough||0).reduce((ke,Ne)=>ke.add(Ne.principal),m()).cmp(G.basisAmount)!==0)return!1;
          for(const G of J.archive)if(!G.id||!P(G.date)||!w.includes(G.type))return!1;
          for(const G of J.instruments)if(!G.id||!G.name?.trim()||!["crypto","investment"].includes(G.kind))return!1;
          for(const G of J.cards)if(!G.name?.trim()||h(G.limit||"0").cmp(0)<0||G.due!==void 0&&!P(G.due)||G.cutDay!==void 0&&(!Number.isInteger(G.cutDay)||G.cutDay<1||G.cutDay>31))return!1;
          for(const G of J.statements)if(!J.cards.some(ke=>ke.id===G.cardId)||!/^\d{4}-(0[1-9]|1[0-2])$/.test(G.period)||!P(G.due)||G.amount!==void 0&&h(G.amount).cmp(0)<0)return!1;
          for(const G of J.baskets)if(!G.name?.trim())return!1;
          for(const G of J.observations)if(!G.id||!P(G.date)||G.date>B()||!["fx","price"].includes(G.kind)||h(G.value).cmp(0)<0||G.kind==="fx"&&h(G.value).cmp(0)===0)return!1;
          for(const G of J.events)if(!G.voided){
            if(G.lateInterest!==void 0&&h(G.lateInterest).cmp(0)<0||G.allocationCurrency!==void 0&&!["TRY","USD"].includes(G.allocationCurrency)||G.manualSettlement&&G.type!=="loan-early"&&!(G.type==="card-manual-pay"&&G.closing)||G.type==="expense"&&!["housing","food","transport","shopping","entertainment","health","personal-care","bills","education","financing-cost","other"].includes(G.category)||G.type==="income"&&!["salary","freelance","rent","business","interest","dividend","bonus","commission","overtime","bonds","royalty","pension","crypto-income","other"].includes(G.category)||!G.id||!w.includes(G.type)||!P(G.date)||G.date>B())return!1;
            if(G.amount!==void 0){
              const ke=h(G.amount);
              if(G.type!=="cash-adjust"&&ke.cmp(0)<0||["income","expense","debt-open","debt-pay","loan-open","loan-pay","loan-early","lend","collect","card-pay","refund"].includes(G.type)&&ke.cmp(0)===0)return!1
            }
            if(["buy","sell","dividend-reinvest"].includes(G.type)&&(!P(G.date)||h(G.quantity).cmp(0)<=0||h(G.fee||"0").cmp(0)<0||h(G.price).cmp(0)<0||G.type!=="sell"&&h(G.price).cmp(0)===0||!J.instruments.some(ke=>ke.id===G.instrumentId))||!G.rate)return!1;
            G.rate!==void 0&&C("1",G.currency||"TRY",G.rate)
          }
          return!0
        }catch{
          return!1
        }
      }
      function se(J,G){
        const[ke,Ne,_e]=J.split("-").map(Number),we=new Date(Date.UTC(ke,Ne-1+G,1)),et=new Date(Date.UTC(we.getUTCFullYear(),we.getUTCMonth()+1,0)).getUTCDate();
        return[we.getUTCFullYear(),String(we.getUTCMonth()+1).padStart(2,"0"),String(Math.min(_e,et)).padStart(2,"0")].join("-")
      }
      function ve({
        gross:J,net:G,deductions:ke="0",insurance:Ne="0",months:_e,firstDate:we,monthlyRate:et,payment:yt,total:ct,bankPlan:Bt
      }){
        const M=h(J),ht=h(G),Re=h(ke),He=h(Ne);
        if(M.cmp(0)<=0||ht.cmp(0)<0||Re.cmp(0)<0||He.cmp(0)<0||M.sub(ht).cmp(Re.add(He))!==0)throw Error("Brüt kredi = net tahsilat + kesintiler + sigorta olmalı.");
        if(Bt){
          if(!Array.isArray(Bt)||!Bt.length)throw Error("Banka planı boş.");
          let Q=M;
          const ne=Bt.map((ie,ae)=>{
            if(!P(ie.date))throw Error("Plan tarihi geçersiz.");
            const le=h(String(ie.principal)),Be=h(String(ie.interest)),Pe=h(String(ie.fee||"0"));
            if(le.cmp(0)<0||Be.cmp(0)<0||Pe.cmp(0)<0)throw Error("Plan tutarları negatif olamaz.");
            if(Q=Q.sub(le),Q.cmp(0)<0)throw Error("Plan anaparayı aşıyor.");
            return{
              id:String(ae+1),date:ie.date,principal:le.text(),interest:Be.text(),fee:Pe.text(),total:le.add(Be).add(Pe).text()
            }
          });
          if(Q.cmp(0)!==0)throw Error("Banka planının anaparası brüt krediyle eşleşmiyor.");
          return{
            model:"bank",rows:ne
          }
        }
        if(!Number.isInteger(_e)||_e<1||_e>600||!P(we))throw Error("Vade ve ilk taksit tarihi gerekli.");
        if(et===void 0||et==="")throw Error("Banka planı veya aylık faiz oranı gerekli. Sadece toplam geri ödemeden kesin banka dağılımı çıkarılamaz.");
        let ot=Number(h(et).text())/100;
        const Ft=Number(M.text());
        let De=yt?Number(h(yt).text()):ct?Number(h(ct).text())/_e:null;
        if(ot<0||!Number.isFinite(ot))throw Error("Faiz oranı geçersiz.");
        if(!ot&&De&&De*_e>Ft+.01)throw Error("Sıfır faiz ile toplam geri ödeme uyuşmuyor. Faiz oranını veya banka planını girin.");
        De||(De=ot?Ft*ot/(1-(1+ot)**-_e):Ft/_e);
        let rt=M;
        const Nt=h(ot.toFixed(18)),v=[];
        for(let Q=0;
        Q<_e;
        Q++){
          const ne=h(rt.mul(Nt).text(2)),ie=Q===_e-1?rt:h(De.toFixed(2)).sub(ne);
          if(ie.cmp(0)<=0||ie.cmp(rt)>0)throw Error("Taksit ve faiz bilgileri uyumsuz. Banka planını girin.");
          rt=rt.sub(ie),v.push({
            id:String(Q+1),date:se(we,Q),principal:ie.text(),interest:ne.text(),fee:"0",total:ie.add(ne).text()
          })
        }
        return{
          model:"equal-estimate",rows:v
        }
      }
      function $(J){
        return[...J].sort((G,ke)=>G.date.localeCompare(ke.date)||(G.order??G.createdAt??0)-(ke.order??ke.createdAt??0)||G.id.localeCompare(ke.id))
      }
      function re(J,G=B(),{
        validateCash:ke=!0
      }
      ={}){
        if(!U(J))throw Error("Finansal kayıt yapısı doğrulanamadı.");
        const Ne=J.opening;
        if(!Ne||G<Ne.date)return{
          available:!1,date:G
        };
        const _e={
          loanPlans:Object.fromEntries(J.loans.map(M=>[M.id,(M.effectiveDate||Ne.date)<=G?{
            ...D(M.plan),paid:[...new Set([...M.plan.rows.slice(0,M.openingPaidThrough||0).map(ht=>ht.id),...J.archive.filter(ht=>!ht.voided&&ht.date<Ne.date&&ht.debtId===M.id&&ht.installmentId&&["loan-pay","loan-manual-pay"].includes(ht.type)).map(ht=>ht.installmentId)])]
          }:{
            rows:[],paid:[],model:"not-yet-recorded"
          }])),available:!0,date:G,cash:h(Ne.cash),positions:{},assets:{},debts:{},receivables:{},flows:[],sales:[],expenses:[],incomes:[],adjustments:[],estimated:!1
        };
        for(const M of Ne.positions){
          const ht=x(C(M.cost,M.currency,M.rate),C(M.fee||"0",M.currency,M.rate)),Re=_e.positions[M.instrumentId]||{
            quantity:m(),cost:O(),baskets:{}
          };
          Re.baskets||={},Re.lots||={};
          const He=M.lotId||M.id||"opening:"+M.instrumentId+":"+Object.keys(Re.lots).length;
          Re.lots[He]={
            id:He,date:M.date,basketId:M.basketId||"",quantity:h(M.quantity),code:M.code||"",opening:!0
          },Re.baskets[M.basketId||""]=(Re.baskets[M.basketId||""]||m()).add(M.quantity),_e.positions[M.instrumentId]={
            ...Re,basisDate:Ne.date,quantity:Re.quantity.add(M.quantity),cost:x(Re.cost,ht)
          },_e.estimated||=!!M.estimated
        }
        for(const M of Ne.assets)_e.assets[M.id]={
          ...D(M),cost:C(M.cost,M.currency||"TRY",M.rate),value:h(M.value),currency:M.valueCurrency||M.currency||"TRY",valued:M.valued||Ne.date,sold:!1
        },_e.estimated||=!!M.estimated;
        _e.debtCurrencies={};
        for(const M of Ne.debts)_e.debts[M.id]=h(M.amount),_e.debtCurrencies[M.id]=M.currency||"TRY";
        for(const M of Ne.receivables)_e.receivables[M.id]=h(M.amount);
        const we=(M,ht)=>{
          const Re=Error(M.date+" · "+(M.description||M.id)+": "+ht);
          throw Re.eventId=M.id,Re
        },et=(M,ht)=>{
          _e.cash=_e.cash.add(ht),_e.flows.push({
            id:M.id,date:M.date,amount:ht,historical:C(ht,"TRY",M.rate),type:M.type
          }),ke&&_e.cash.cmp(0)<0&&!J.debtDeletionReplayIds?.includes(M.id)&&we(M,"Ana nakit bakiyesi yetersiz. Başlangıç bakiyesini veya ilgili önceki işlemi düzeltin.")
        },yt=(M,ht,Re=coingosExpenseCategory(M))=>_e.expenses.push({
          id:M.id,date:M.date,category:Re,amount:ht,description:M.description||"",estimated:!!M.estimated
        }),ct=(M,ht)=>_e.incomes.push({
          id:M.id,date:M.date,category:M.category||"other",amount:ht,estimated:!!M.estimated
        }),Bt=$(J.events.filter(M=>!M.voided&&M.date>=Ne.date&&M.date<=G));
        for(const M of Bt){
          let ht=M.amount!==void 0?C(M.amount,M.currency||"TRY",M.rate):O();
          switch(M.amount!==void 0&&h(M.amount).cmp(0)<0&&M.type!=="cash-adjust"&&we(M,"Tutar negatif olamaz."),_e.estimated||=!!M.estimated,M.type){
            case"income":M.date>B()&&we(M,"Gelecek tarihli gelir kaydedilemez."),ct(M,ht),et(M,ht.TRY);
            break;
            case"expense":if(yt(M,ht),M.cardId&&!J.cards.some(Re=>Re.id===M.cardId)&&we(M,"Kart bulunamadı."),M.statementId){
              const Re=J.statements.find(He=>He.id===M.statementId);
              (!Re||!J.cards.some(He=>He.id===Re.cardId))&&we(M,"Kart ekstresi bulunamadı.")
            }else M.cardId||et(M,m().sub(ht.TRY));
            break;
            case"refund":{
              const Re=J.events.find(rt=>rt.id===M.relatedId)||J.archive.find(rt=>rt.id===M.relatedId);
              (!Re||Re.voided||!["expense","loan-open"].includes(Re.type)||M.date<Re.date)&&we(M,"İade asıl giderle ve sonraki bir tarihle bağlı olmalı.");
              const He=$([...new Map([...J.archive,...J.events].map(rt=>[rt.id,rt])).values()].filter(rt=>!rt.voided)),ot=He.findIndex(rt=>rt.id===M.id),Ft=Re.type==="loan-open"?h(Re.insurance||"0"):h(Re.amount);
              He.slice(0,ot+1).filter(rt=>rt.type==="refund"&&rt.relatedId===M.relatedId).reduce((rt,Nt)=>rt.add(C(Nt.amount,Nt.currency,Nt.rate)[Re.currency||"TRY"]),m()).cmp(Ft)>0&&we(M,"Toplam iade asıl tutarı aşıyor."),yt(M,S(ht,-1),coingosExpenseCategory(Re)),!Re.statementId&&!Re.cardId&&et(M,ht.TRY);
              break
            }
            case"buy":case"dividend-reinvest":{
              const Re=h(M.quantity),He=h(M.price),ot=h(M.fee||"0");
              (Re.cmp(0)<=0||He.cmp(0)<=0||ot.cmp(0)<0)&&we(M,"Alış miktarı/fiyatı pozitif, komisyon sıfır veya pozitif olmalı."),J.instruments.some(Nt=>Nt.id===M.instrumentId)||we(M,"Yatırım tanımı bulunamadı.");
              const Ft=C(Re.mul(He).add(ot),M.currency,M.rate),De=_e.positions[M.instrumentId]||{
                quantity:m(),cost:O(),baskets:{}
              };
              De.baskets||={},De.lots||={};
              const rt=M.lotId||M.id;
              De.lots[rt]&&we(M,"Aynı alım iki kez miktara eklenemez."),De.lots[rt]={
                id:rt,date:M.date,basketId:M.basketId||"",quantity:Re,code:M.code||""
              },De.baskets[M.basketId||""]=(De.baskets[M.basketId||""]||m()).add(Re),De.quantity.cmp(0)===0&&(De.basisDate=M.date),De.quantity=De.quantity.add(Re),De.cost=x(De.cost,Ft),_e.positions[M.instrumentId]=De,M.type==="dividend-reinvest"?ct(M,Ft):et(M,m().sub(Ft.TRY));
              break
            }
            case"sell":{
              const Re=_e.positions[M.instrumentId],He=h(M.quantity),ot=h(M.price),Ft=h(M.fee||"0");
              (!Re||He.cmp(0)<=0||He.cmp(Re.quantity)>0)&&we(M,"İşlem tarihinde elde bulunandan fazla satış yapılamaz."),(ot.cmp(0)<0||Ft.cmp(0)<0)&&we(M,"Satış fiyatı ve komisyon negatif olamaz.");
              const De=C(He.mul(ot).sub(Ft),M.currency,M.rate);
              De.TRY.cmp(0)<0&&we(M,"Komisyon satış tutarını aşıyor.");
              const rt=He.cmp(Re.quantity)===0?Re.cost:S(Re.cost,He.div(Re.quantity));
              let Nt=He;
              const v=[],Q=Object.values(Re.lots||{}).filter(ne=>ne.quantity.cmp(0)>0&&ne.date<=M.date).sort((ne,ie)=>(ne.id===M.lotId?-1:ie.id===M.lotId?1:0)||ne.date.localeCompare(ie.date)||ne.id.localeCompare(ie.id));
              for(const ne of Q){
                if(Nt.cmp(0)===0)break;
                const ie=ne.quantity.cmp(Nt)>0?Nt:ne.quantity;
                ne.quantity=ne.quantity.sub(ie),Nt=Nt.sub(ie),v.push({
                  lotId:ne.id,quantity:ie.text(),basketId:ne.basketId
                })
              }
              Nt.cmp(0)>0&&we(M,"Alım satırları ile toplam miktar uyuşmuyor."),Re.baskets={};
              for(const ne of Object.values(Re.lots||{}))Re.baskets[ne.basketId]=(Re.baskets[ne.basketId]||m()).add(ne.quantity);
              Re.quantity=Re.quantity.sub(He),Re.cost=E(Re.cost,rt),_e.sales.push({
                id:M.id,date:M.date,instrumentId:M.instrumentId,net:De,cost:rt,allocations:v,realized:E(De,rt)
              }),et(M,De.TRY);
              break
            }
            case"asset-buy":{
              _e.assets[M.assetId]&&we(M,"Bu varlık zaten kayıtlı.");
              const Re=x(ht,C(M.fee||"0",M.currency,M.rate));
              Re.TRY.cmp(0)<=0&&we(M,"Alış maliyeti gerekli."),_e.assets[M.assetId]={
                id:M.assetId,name:M.name,cost:Re,value:h(M.amount),currency:M.currency,valued:M.date,sold:!1,date:M.date
              },et(M,m().sub(Re.TRY));
              break
            }
            case"asset-sell":{
              const Re=_e.assets[M.assetId];
              (!Re||Re.sold)&&we(M,"Satılabilecek varlık bulunamadı.");
              const He=E(ht,C(M.fee||"0",M.currency,M.rate));
              He.TRY.cmp(0)<0&&we(M,"Komisyon satış tutarını aşıyor."),Re.sold=!0,_e.sales.push({
                id:M.id,date:M.date,assetId:M.assetId,net:He,cost:Re.cost,realized:E(He,Re.cost)
              }),et(M,He.TRY);
              break
            }
            case"asset-improve":{
              const Re=_e.assets[M.assetId];
              (!Re||Re.sold)&&we(M,"Varlık bulunamadı."),Re.cost=x(Re.cost,ht),et(M,m().sub(ht.TRY));
              break
            }
            case"valuation":{
              const Re=_e.assets[M.assetId];
              (!Re||Re.sold)&&we(M,"Değerlenecek varlık bulunamadı."),Re.value=h(M.amount),Re.currency=M.currency,Re.valued=M.date;
              break
            }
            case"cash-adjust":et(M,ht.TRY),_e.adjustments.push({
              id:M.id,date:M.date,amount:ht
            });
            break;
            case"debt-open":_e.debtCurrencies[M.debtId]&&_e.debtCurrencies[M.debtId]!==M.currency&&we(M,"Borç para birimi değiştirilemez."),_e.debtCurrencies[M.debtId]=M.currency||"TRY",_e.debts[M.debtId]=(_e.debts[M.debtId]||m()).add(M.amount),et(M,ht.TRY);
            break;
            case"debt-balance":{
              _e.debts[M.debtId]===void 0&&we(M,"Borç bulunamadı.");
              const Re=_e.debtCurrencies[M.debtId]||"TRY";
              (M.currency||"TRY")!==Re&&we(M,"Borç para birimi değiştirilemez.");
              const He=_e.debts[M.debtId].sub(M.amount);
              _e.debts[M.debtId]=h(M.amount),_e.adjustments.push({
                id:M.id,date:M.date,amount:C(He,Re,M.rate)
              });
              break
            }
            case"debt-pay":case"loan-pay":case"loan-manual-pay":case"loan-early":{
              if(M.type==="loan-pay"){
                const ne=_e.loanPlans[M.debtId];
                (!ne||!ne.rows.some(ae=>ae.id===M.installmentId))&&we(M,"Ödeme planında taksit bulunamadı."),ne.paid.includes(M.installmentId)&&we(M,"Bu taksit daha önce ödendi.");
                const ie=ne.rows.find(ae=>ae.id===M.installmentId);
                (h(M.principal).cmp(ie.principal)!==0||h(M.interest||"0").cmp(ie.interest)!==0||h(M.fee||"0").cmp(ie.fee||"0")!==0)&&we(M,"Taksit dağılımı banka planıyla eşleşmiyor. Farklı ödeme için Manuel Ödeme veya Erken Ödeme seçin."),ne.paid.push(M.installmentId)
              }
              const Re=_e.debtCurrencies[M.debtId]||"TRY",He=M.currency||"TRY";
              M.principalCurrency&&M.principalCurrency!==Re&&we(M,"Anapara para birimi borçla eşleşmiyor."),He!==Re&&M.principalCurrency===void 0&&we(M,"Farklı para biriminde ödeme için kapatılan anaparayı belirtin.");
              const ot=h(M.type==="debt-pay"?M.principal??M.amount:M.principal),Ft=C(ot,Re,M.rate),De=M.allocationCurrency||He,rt=C(M.lateInterest||"0",De,M.rate),Nt=ht.TRY.sub(C(h(M.interest||"0").add(M.fee||"0"),De,M.rate).TRY).sub(rt.TRY),v=_e.debts[M.debtId];
              if((!v||ot.cmp(0)<0||ot.cmp(v)>0)&&we(M,"Ödenen anapara kalan borcu aşıyor."),M.manualSettlement&&(M.type!=="loan-early"||ot.cmp(v)!==0)&&we(M,"Farklı kapama tutarı yalnızca tam kredi kapatmada kullanılabilir."),_e.debts[M.debtId]=v.sub(ot),M.type!=="debt-pay"){
                const ne=C(M.interest||"0",De,M.rate),ie=C(M.fee||"0",De,M.rate);
                (He===Re&&!M.manualSettlement&&Ft.TRY.add(ne.TRY).add(ie.TRY).add(rt.TRY).cmp(ht.TRY)!==0||Nt.cmp(0)<0)&&we(M,"Ödeme, anapara + faiz + masraf ile eşleşmiyor."),yt(M,x(ne,ie)),rt.TRY.cmp(0)>0&&yt({
                  ...M,id:M.id+":late"
                },rt),M.type==="loan-early"&&(_e.debts[M.debtId].cmp(0)>0&&!M.replacementPlan&&we(M,"Kısmi erken ödeme için bankanın güncel kalan planını girin."),M.replacementPlan&&M.replacementPlan.rows.reduce((ae,le)=>ae.add(le.principal),m()).cmp(_e.debts[M.debtId])!==0&&we(M,"Kalan planın anapara toplamı kalan borçla eşleşmiyor."),M.replacementPlan?.rows.some(ae=>!P(ae.date)||ae.date<=M.date||h(ae.principal).cmp(0)<0||h(ae.interest||"0").cmp(0)<0||h(ae.fee||"0").cmp(0)<0)&&we(M,"Yeni banka planında tarih veya tutar geçersiz."),_e.loanPlans[M.debtId]=M.replacementPlan?{
                  ...D(M.replacementPlan),paid:[]
                }:{
                  rows:[],paid:[],model:"closed"
                }),_e.debts[M.debtId].cmp(0)===0&&(_e.loanPlans[M.debtId]={
                  rows:[],paid:[],model:"closed"
                })
              }
              const Q=Ft.TRY.sub(Nt);
              Q.cmp(0)!==0&&_e.adjustments.push({
                id:M.id,date:M.date,amount:C(Q,"TRY",M.rate)
              }),et(M,m().sub(ht.TRY));
              break
            }
            case"loan-open":{
              _e.debts[M.debtId]&&we(M,"Kredi zaten tanımlı.");
              const Re=C(M.net,M.currency,M.rate),He=C(M.deductions||"0",M.currency,M.rate),ot=C(M.insurance||"0",M.currency,M.rate);
              Re.TRY.add(He.TRY).add(ot.TRY).cmp(ht.TRY)!==0&&we(M,"Brüt/net kredi ve kesintiler eşleşmiyor."),_e.debtCurrencies[M.debtId]=M.currency||"TRY",_e.debts[M.debtId]=h(M.amount),et(M,Re.TRY),yt(M,x(He,ot));
              break
            }
            case"card-manual-pay":{
              J.cards.some(rt=>rt.id===M.cardId)||we(M,"Kart bulunamadı.");
              const Re=C(M.principal,M.principalCurrency||M.currency,M.rate),He=C(h(M.interest||"0").add(M.fee||"0"),M.allocationCurrency||M.currency,M.rate),ot=C(M.lateInterest||"0",M.allocationCurrency||M.currency,M.rate);
              (Re.TRY.cmp(0)<0||ht.TRY.cmp(He.TRY.add(ot.TRY))<0||M.currency===(M.principalCurrency||M.currency)&&!M.manualSettlement&&Re.TRY.add(He.TRY).add(ot.TRY).cmp(ht.TRY)!==0)&&we(M,"Eski kart ödemesinin dağılımı eşleşmiyor.");
              const Ft=M.statementAllocations||[];
              (M.statementId&&Ft.length||new Set(Ft.map(rt=>rt.id)).size!==Ft.length||Ft.reduce((rt,Nt)=>rt.add(Nt.principal),m()).cmp(Re.TRY)>0)&&we(M,"Ekstre ödeme dağılımı anaparayı aşıyor.");
              for(const rt of Ft){
                const Nt=Ee(J,rt.id,M.date,M.id);
                (Nt.cardId!==M.cardId||h(rt.principal).cmp(0)<0||h(rt.principal).cmp(Nt.remaining)>0)&&we(M,"Ödeme kalan ekstre borcunu aşıyor.")
              }
              if(M.statementId){
                const rt=Ee(J,M.statementId,M.date,M.id);
                (rt.cardId!==M.cardId||Re.TRY.cmp(rt.remaining)>0)&&we(M,"Ödeme kalan ekstre borcunu aşıyor.")
              }
              const De=Re.TRY.sub(ht.TRY.sub(He.TRY).sub(ot.TRY));
              De.cmp(0)!==0&&_e.adjustments.push({
                id:M.id,date:M.date,amount:C(De,"TRY",M.rate)
              }),et(M,m().sub(ht.TRY)),yt(M,He),ot.TRY.cmp(0)>0&&yt({
                ...M,id:M.id+":late"
              },ot);
              break
            }
            case"card-balance":J.cards.some(Re=>Re.id===M.cardId)||we(M,"Kart bulunamadı.");
            break;
            case"card-pay":{
              const Re=J.statements.find(ot=>ot.id===M.statementId);
              Re||we(M,"Ekstre bulunamadı.");
              const He=Ee(J,Re.id,M.date,M.id);
              ht.TRY.cmp(He.remaining)>0&&we(M,"Ödeme kalan ekstre borcunu aşıyor."),et(M,m().sub(ht.TRY));
              break
            }
            case"lend":{
              const Re=_e.receivables[M.receivableId]||m();
              _e.receivables[M.receivableId]=Re.add(ht.TRY),et(M,m().sub(ht.TRY));
              break
            }
            case"collect":{
              const Re=_e.receivables[M.receivableId],He=C(M.principal,M.currency,M.rate);
              (!Re||He.TRY.cmp(Re)>0||He.TRY.cmp(0)<0||He.TRY.cmp(ht.TRY)>0)&&we(M,"Alacak tahsilatı kalan anaparayı aşıyor."),_e.receivables[M.receivableId]=Re.sub(He.TRY),ct(M,E(ht,He)),et(M,ht.TRY);
              break
            }
            case"receivable-writeoff":{
              const Re=_e.receivables[M.receivableId];
              (!Re||ht.TRY.cmp(Re)>0)&&we(M,"Alacak kapanışı kalan tutarı aşıyor."),_e.receivables[M.receivableId]=Re.sub(ht.TRY),_e.adjustments.push({
                id:M.id,date:M.date,amount:S(ht,-1)
              });
              break
            }
          }
        }
        _e.cardDebt={};
        for(const M of J.cards){
          const ht=Ne.debts.find(De=>De.id===M.id),Re=Bt.filter(De=>De.type==="card-balance"&&De.cardId===M.id),He=Re.at(-1);
          let ot=He?C(He.amount,He.currency,He.rate).TRY:h(ht?.amount||"0"),Ft=He?.date||Ne.date;
          for(const De of Bt){
            if(He?Bt.indexOf(De)<=Bt.indexOf(He):De.date<Ft)continue;
            if(De.type==="card-manual-pay"&&De.cardId===M.id){
              const Nt=C(De.principal,De.principalCurrency||De.currency,De.rate).TRY;
              De.manualSettlement&&(!De.closing||Nt.cmp(ot)!==0)&&we(De,"Farklı kapama tutarı yalnızca tam kredi kapatmada kullanılabilir."),ot=ot.sub(Nt)
            }
            De.type==="expense"&&De.cardId===M.id&&(ot=ot.add(C(De.amount,De.currency,De.rate).TRY));
            const rt=J.statements.find(Nt=>Nt.id===De.statementId);
            if(rt?.cardId===M.id&&(De.type==="expense"&&!rt.coveredByBalance&&(ot=ot.add(C(De.amount,De.currency,De.rate).TRY)),De.type==="card-pay"&&(ot=ot.sub(C(De.amount,De.currency,De.rate).TRY))),De.type==="refund"){
              const Nt=J.events.find(v=>v.id===De.relatedId);
              (Nt?.cardId===M.id||J.statements.find(v=>v.id===Nt?.statementId)?.cardId===M.id)&&(ot=ot.sub(C(De.amount,De.currency,De.rate).TRY))
            }
          }
          if(ot.cmp(0)<0)throw Error(M.name+": kart bakiyesi negatif. Toplam borç bildirimi veya ödemeleri kontrol edin.");
          _e.cardDebt[M.id]=ot,delete _e.debts[M.id]
        }
        for(const[M,ht]of Object.entries(_e.loanPlans))_e.debts[M]?.cmp(0)===0&&(_e.loanPlans[M]={
          ...ht,rows:[],model:"closed"
        });
        return _e.estimated||=Object.entries(_e.loanPlans).some(([M,ht])=>ht.estimated&&_e.debts[M]?.cmp(0)>0),_e
      }
      function Ee(J,G,ke=B(),Ne){
        const _e=J.statements.find(Bt=>Bt.id===G);
        if(!_e)throw Error("Ekstre bulunamadı.");
        let we=m(),et=m();
        const yt=new Map(J.archive.map(Bt=>[Bt.id,Bt]));
        for(const Bt of J.events)yt.set(Bt.id,Bt);
        let ct=$([...yt.values()]);
        if(Ne){
          const Bt=ct.findIndex(M=>M.id===Ne);
          Bt>=0&&(ct=ct.slice(0,Bt))
        }
        for(const Bt of ct.filter(M=>!M.voided&&M.date<=ke)){
          if(Bt.statementId===G&&Bt.type==="expense"&&(we=we.add(C(Bt.amount,Bt.currency,Bt.rate).TRY)),Bt.statementId===G&&Bt.type==="card-pay"&&(et=et.add(C(Bt.amount,Bt.currency,Bt.rate).TRY)),Bt.type==="card-manual-pay"){
            Bt.statementId===G&&(et=et.add(C(Bt.principal,Bt.principalCurrency||Bt.currency,Bt.rate).TRY));
            for(const M of Bt.statementAllocations||[])M.id===G&&(et=et.add(M.principal))
          }
          Bt.type==="refund"&&[...J.events,...J.archive].find(ht=>ht.id===Bt.relatedId)?.statementId===G&&(we=we.sub(C(Bt.amount,Bt.currency,Bt.rate).TRY))
        }
        return _e.amount!==void 0&&(we=h(_e.amount).sub(ct.filter(Bt=>!Bt.voided&&Bt.type==="refund"&&Bt.date<=ke&&[...J.events,...J.archive].find(M=>M.id===Bt.relatedId)?.statementId===G).reduce((Bt,M)=>Bt.add(C(M.amount,M.currency,M.rate).TRY),m()))),{
          ..._e,total:we,paid:et,remaining:we.sub(et)
        }
      }
      function Se(J,G,ke){
        const Ne=J.instruments.find(we=>we.id===G)?.provider,_e=Ne?JSON.stringify(Object.entries(Ne).sort(([we],[et])=>we.localeCompare(et))):"";
        return J.observations.filter(we=>we.kind==="price"&&we.instrumentId===G&&we.date<=ke&&(we.providerKey?we.providerKey===_e:!we.source||we.source==="Manuel"||we.verifiedIdentity||Ne?.kind==="gate"&&we.source==="Gate "+Ne.pair||Ne?.kind==="frankfurter"&&we.source==="Frankfurter "+Ne.baseId)&&h(we.value).cmp(0)>=0).sort((we,et)=>we.date.localeCompare(et.date)||(we.recordedAt||0)-(et.recordedAt||0)).at(-1)
      }
      function ye(J,G){
        const ke=Ne=>Ne.requestedDate||(/^fx:\d{4}-\d{2}-\d{2}$/.test(Ne.id||"")?Ne.id.slice(3):Ne.date);
        return J.observations.filter(Ne=>Ne.kind==="fx"&&Ne.date<=G&&ke(Ne)<=G).sort((Ne,_e)=>ke(Ne).localeCompare(ke(_e))||Ne.date.localeCompare(_e.date)||(Ne.recordedAt||0)-(_e.recordedAt||0)).at(-1)
      }
      function Ce(J,G=B()){
        const ke=re(J,G);
        if(!ke.available)return ke;
        const Ne=ye(J,G);
        if(!Ne)return{
          ...ke,missingFx:!0
        };
        const _e=h(Ne.value);
        let we=O(),et=O();
        const yt=Object.entries(ke.positions).map(([He,ot])=>{
          const Ft=Se(J,He,G),De=J.instruments.find(Nt=>Nt.id===He)?.valueCurrency||J.opening.positions.find(Nt=>Nt.instrumentId===He)?.currency||$(J.events).find(Nt=>Nt.instrumentId===He&&Nt.type==="buy")?.currency||"USD",rt=Ft?C(ot.quantity.mul(Ft.value),Ft.currency,_e):C(ot.cost[De],De,_e);
          return we=x(we,rt),et=x(et,ot.cost),{
            id:He,...ot,value:rt,open:E(rt,ot.cost),quote:Ft,kind:Ft?Ft.date===G?"market":"last-known":"cost"
          }
        }),ct=Da().apply(J,ke,yt,_e,G,{
          rat:h,pair:C,plus:x,minus:E,times:S,nil:O,quote:Se
        });
        we=yt.reduce((He,ot)=>x(He,ot.value),O());
        for(const[He,ot]of Object.entries(ct.groupValues))["property","movable"].includes(He)||(we=x(we,ot));
        let Bt=m();
        for(const He of Object.values(ke.assets))He.sold||(Bt=Bt.add(He.currency==="TRY"?He.value:He.value.mul(_e)));
        for(const He of["property","movable"])ct.groupValues[He]&&(Bt=Bt.add(ct.groupValues[He].TRY));
        const M=Object.entries(ke.debts).reduce((He,[ot,Ft])=>He.add(ke.debtCurrencies[ot]==="USD"?Ft.mul(_e):Ft),m()).add(Object.values(ke.cardDebt).reduce((He,ot)=>He.add(ot),m())),ht=Object.values(ke.receivables).reduce((He,ot)=>He.add(ot),m()),Re=ke.cash.add(we.TRY).add(Bt).add(ht).sub(M);
        return{
          ...ke,positions:yt,investment:we,cost:et,groupValues:ct.groupValues,manualGroupValue:ct.manual,provisional:yt.some(He=>He.quantity.cmp(0)>0&&He.kind==="cost"),open:E(we,et),assetsTotal:Bt,debtTotal:M,receivableTotal:ht,net:{
            TRY:Re,USD:Re.div(_e)
          },fx:Ne
        }
      }
      function q(J,G,ke){
        const Ne=new Map(J.archive.map(yt=>[yt.id,yt]));
        for(const yt of J.events)yt.date<_(J)&&Ne.set(yt.id,yt);
        const _e={},we=[];
        let et=[...Ne.values()].some(yt=>yt.legacyClosureMissing&&yt.date<=ke);
        for(const yt of $([...Ne.values()].filter(ct=>!ct.voided&&ct.date<_(J)&&ct.date<=ke&&["buy","sell","dividend-reinvest"].includes(ct.type)))){
          if(!yt.rate){
            et=!0;
            continue
          }
          const ct=_e[yt.instrumentId]||{
            quantity:m(),cost:O(),lots:{}
          },Bt=h(yt.quantity),M=h(yt.fee||"0");
          if(yt.type!=="sell")ct.quantity=ct.quantity.add(Bt),ct.cost=x(ct.cost,C(Bt.mul(yt.price).add(M),yt.currency,yt.rate)),ct.lots[yt.lotId||yt.id]={
            id:yt.lotId||yt.id,date:yt.date,quantity:Bt
          };
          else if(Bt.cmp(ct.quantity)>0)et=!0;
          else{
            const ht=S(ct.cost,Bt.div(ct.quantity)),Re=C(Bt.mul(yt.price).sub(M),yt.currency,yt.rate);
            let He=Bt;
            const ot=[];
            for(const Ft of Object.values(ct.lots).filter(De=>De.quantity.cmp(0)>0).sort((De,rt)=>(De.id===yt.lotId?-1:rt.id===yt.lotId?1:0)||De.date.localeCompare(rt.date)||De.id.localeCompare(rt.id))){
              if(He.cmp(0)===0)break;
              const De=Ft.quantity.cmp(He)>0?He:Ft.quantity;
              Ft.quantity=Ft.quantity.sub(De),He=He.sub(De),ot.push({
                lotId:Ft.id,quantity:De.text()
              })
            }
            ct.quantity=ct.quantity.sub(Bt),ct.cost=E(ct.cost,ht),yt.date>=G&&we.push({
              id:yt.id,date:yt.date,instrumentId:yt.instrumentId,realized:E(Re,ht),net:Re,cost:ht,allocations:ot
            })
          }
          _e[yt.instrumentId]=ct
        }
        return{
          sales:we,incomplete:et&&G<_(J)
        }
      }
      function _(J){
        return J.opening?.date||"9999-12-31"
      }
      function j(J,G,ke){
        const Ne=Ce(J,ke),_e=new Date(G+"T12:00:00Z");
        _e.setUTCDate(_e.getUTCDate()-1);
        const we=_e.toISOString().slice(0,10);
        let et=Ce(J,we),yt=O(),ct=O(),Bt=m(),M=O(),ht=O();
        const Re=new Map(J.archive.map(v=>[v.id,v]));
        for(const v of J.events)Re.set(v.id,v);
        const He=$([...Re.values()].filter(v=>!v.voided&&!v.openingReference&&v.date>=G&&v.date<=ke)),ot={};
        for(const v of He){
          if(["income","dividend-reinvest"].includes(v.type)){
            const Q=v.type==="income"?C(v.amount,v.currency,v.rate):C(h(v.quantity).mul(v.price).add(v.fee||"0").text(),v.currency,v.rate);
            yt=x(yt,Q)
          }
          if(v.type==="expense"){
            const Q=C(v.amount,v.currency,v.rate);
            ct=x(ct,Q),ot[v.category]=x(ot[v.category]||O(),Q)
          }
          if(v.type==="refund"){
            const Q=[...J.events,...J.archive].find(ne=>ne.id===v.relatedId);
            if(Q){
              const ne=S(C(v.amount,v.currency,v.rate),-1);
              ct=x(ct,ne),ot[coingosExpenseCategory(Q)]=x(ot[coingosExpenseCategory(Q)]||O(),ne)
            }
          }
          if(["loan-pay","loan-manual-pay","loan-early","card-manual-pay"].includes(v.type)){
            const Q=C(h(v.interest||"0").add(v.fee||"0").add(v.lateInterest||"0"),v.allocationCurrency||v.currency,v.rate);
            ct=x(ct,Q),ot["financing-cost"]=x(ot["financing-cost"]||O(),Q)
          }
          if(v.type==="loan-open"){
            const Q=C(h(v.deductions||"0").add(v.insurance||"0"),v.currency,v.rate);
            ct=x(ct,Q),ot["financing-cost"]=x(ot["financing-cost"]||O(),Q)
          }
          v.type==="collect"&&(yt=x(yt,C(h(v.amount).sub(v.principal).text(),v.currency,v.rate)))
        }
        if(Ne.available&&!Ne.missingFx){
          for(const v of Ne.flows)v.date>=G&&v.date<=ke&&(Bt=Bt.add(v.amount),M=x(M,v.historical));
          for(const v of Ne.sales)v.date>=G&&v.date<=ke&&v.instrumentId&&(ht=x(ht,v.realized))
        }
        let Ft=et.available&&!et.missingFx?et.open:null;
        if(J.opening&&G===J.opening.date){
          const v={
            ...J,events:[],openingGroupSnapshot:!0
          },Q=Ce(v,G);
          et=Q,Ft=Q.open||O()
        }
        const De=Ne.available&&!Ne.missingFx&&Ft?x(ht,E(Ne.open,Ft)):null;
        let rt=null;
        if(et.available&&!et.missingFx&&Ne.available&&!Ne.missingFx&&De){
          const v=fe=>fe.cash.add(fe.receivableTotal).sub(Object.entries(fe.debts).reduce((Je,[Xe,gt])=>Je.add(fe.debtCurrencies[Xe]==="USD"?gt.mul(fe.fx.value):gt),m())),Q=fe=>({
            TRY:fe.assetsTotal,USD:fe.assetsTotal.div(fe.fx.value)
          });
          let ne=E(Q(Ne),Q(et)),ie=O(),ae=O(),le=O();
          for(const fe of He){
            if(fe.date<_(J))continue;
            const Je=fe.amount!==void 0?C(fe.amount,fe.currency,fe.rate):O();
            if(fe.type==="asset-buy"&&(ne=E(ne,x(Je,C(fe.fee||"0",fe.currency,fe.rate)))),fe.type==="asset-improve"&&(ne=E(ne,Je)),fe.type==="asset-sell"&&(ne=x(ne,E(Je,C(fe.fee||"0",fe.currency,fe.rate)))),fe.type==="cash-adjust"&&(ie=x(ie,Je)),["debt-balance","debt-pay","loan-pay","loan-manual-pay","loan-early","card-manual-pay"].includes(fe.type)){
              const Xe=Ne.adjustments.find(gt=>gt.id===fe.id);
              Xe&&(ie=x(ie,Xe.amount))
            }
            fe.type==="receivable-writeoff"&&(ie=E(ie,Je)),fe.type==="expense"&&(fe.statementId||fe.cardId)&&(ae=x(ae,Je)),fe.type==="refund"&&(Xe=>Xe?.statementId||Xe?.cardId)([...J.events,...J.archive].find(Xe=>Xe.id===fe.relatedId))&&(ae=E(ae,Je)),fe.type==="card-pay"&&(le=x(le,Je)),fe.type==="card-manual-pay"&&(le=x(le,C(fe.principal,fe.principalCurrency||fe.currency,fe.rate)))
          }
          const Be=fe=>Object.values(fe.cardDebt).reduce((Je,Xe)=>Je.add(Xe),m()),Pe={
            TRY:Be(Ne).sub(Be(et)),USD:Be(Ne).div(Ne.fx.value).sub(Be(et).div(et.fx.value))
          },Ke=E(E(ae,le),Pe);
          let Ye=m();
          for(const fe of He){
            if(fe.date<_(J))continue;
            const Je=fe.amount!==void 0?C(fe.amount,fe.currency,fe.rate):O();
            let Xe=m();
            switch(fe.type){
              case"income":case"cash-adjust":Xe=Je.USD;
              break;
              case"debt-balance":Xe=Ne.adjustments.find(gt=>gt.id===fe.id)?.amount.USD||m();
              break;
              case"expense":!fe.statementId&&!fe.cardId&&(Xe=m().sub(Je.USD));
              break;
              case"refund":(gt=>gt?.statementId||gt?.cardId)([...J.events,...J.archive].find(gt=>gt.id===fe.relatedId))||(Xe=Je.USD);
              break;
              case"buy":Xe=m().sub(C(h(fe.quantity).mul(fe.price).add(fe.fee||"0"),fe.currency,fe.rate).USD);
              break;
              case"sell":Xe=C(h(fe.quantity).mul(fe.price).sub(fe.fee||"0"),fe.currency,fe.rate).USD;
              break;
              case"asset-buy":Xe=m().sub(x(Je,C(fe.fee||"0",fe.currency,fe.rate)).USD);
              break;
              case"asset-sell":Xe=E(Je,C(fe.fee||"0",fe.currency,fe.rate)).USD;
              break;
              case"asset-improve":case"card-pay":case"card-manual-pay":case"receivable-writeoff":Xe=m().sub(Je.USD);
              break;
              case"loan-open":Xe=m().sub(C(h(fe.deductions||"0").add(fe.insurance||"0"),fe.currency,fe.rate).USD);
              break;
              case"loan-pay":case"loan-manual-pay":case"loan-early":Xe=m().sub(C(h(fe.interest||"0").add(fe.fee||"0").add(fe.lateInterest||"0"),fe.allocationCurrency||fe.currency,fe.rate).USD).add(Ne.adjustments.find(gt=>gt.id===fe.id)?.amount.USD||m());
              break;
              case"collect":Xe=C(h(fe.amount).sub(fe.principal),fe.currency,fe.rate).USD;
              break
            }
            Ye=Ye.add(Xe)
          }
          const Lt=fe=>Object.entries(fe.debts).filter(([Je])=>fe.debtCurrencies[Je]==="USD").reduce((Je,[,Xe])=>Je.add(Xe),m()),Xt=He.filter(fe=>fe.date>=_(J)&&(Ne.debtCurrencies[fe.debtId]||et.debtCurrencies[fe.debtId])==="USD").reduce((fe,Je)=>["debt-open","loan-open"].includes(Je.type)?fe.add(C(Je.amount,"USD",Je.rate).TRY):["debt-pay","loan-pay","loan-manual-pay","loan-early"].includes(Je.type)?fe.sub(C(Je.principal??Je.amount,"USD",Je.rate).TRY):Je.type==="debt-balance"?fe.sub(Ne.adjustments.find(Xe=>Xe.id===Je.id)?.amount.TRY||m()):fe,m()),Yt=Lt(Ne).mul(Ne.fx.value).sub(Lt(et).mul(et.fx.value)).sub(Xt),be={
            TRY:m().sub(Yt),USD:v(Ne).div(Ne.fx.value).sub(v(et).div(et.fx.value)).sub(Ye)
          },X=E(Ne.net,et.net),ue=x(x(x(E(yt,ct),De),ne),x(ie,Ke)),Ge=be,Ae=E(X,x(ue,Ge));
          rt={
            delta:X,investmentResult:De,physical:ne,adjustments:ie,timing:Ke,fx:Ge,unexplained:Ae
          }
        }
        const Nt=q(J,G,ke);
        for(const v of Nt.sales)ht=x(ht,v.realized);
        return{
          investmentProvisional:!!Ne.provisional||!!et.provisional,archiveIncomplete:Nt.incomplete,archiveSales:Nt.sales,start:G,end:ke,state:Ne,income:yt,expense:ct,categories:ot,cashFlow:Bt,cashFlowPair:M,realized:ht,investmentResult:De,bridge:rt
        }
      }
      function H(J,G,{
        check:ke=!0
      }
      ={}){
        const Ne=D(J),{
          collection:_e="events",entity:we,expected:et=null,action:yt="put"
        }
        =G;
        if(!["events","opening","instruments","cards","statements","loans","baskets","observations"].includes(_e))throw Error("Kayıt bölümü geçersiz.");
        const ct=_e==="opening"?Ne.opening:Ne[_e].find(M=>M.id===we.id)||(_e==="events"?Ne.archive.find(M=>M.id===we.id):null);
        if(JSON.stringify(ct||null)!==JSON.stringify(et))throw Error("Bu kayıt başka bir yerde değişmiş. Yeni değerle karşılaştırmadan üzerine yazılmadı.");
        const Bt=G.at||Date.now();
        if(_e==="opening")Ne.opening=D(we);
        else{
          const M=Ne[_e].findIndex(Re=>Re.id===we.id),ht=yt==="void"?{
            ...ct,voided:!0
          }:D(we);
          _e==="events"&&ht.order===void 0&&(ht.order=ct?.order??Math.max(0,...Ne.events.map(Re=>Re.order||0),...Ne.archive.map(Re=>Re.order||0))+1),_e==="events"&&(Ne.archive=Ne.archive.filter(Re=>Re.id!==we.id)),M<0?Ne[_e].push(ht):Ne[_e][M]=ht
        }
        if(Ne.audit.push({
          id:G.id,at:Bt,collection:_e,entityId:we.id||"opening",old:ct||null,new:_e==="opening"?Ne.opening:Ne[_e].find(M=>M.id===we.id)
        }),ke&&!U(Ne))throw Error("Eksik veya geçersiz kayıt bilgisi.");
        if(ke&&Ne.opening){
          if(Ne.events.some(M=>!M.voided&&M.date>B())&&Ne.events.find(ht=>!ht.voided&&ht.date>B()).type==="income")throw Error("Gelecek tarihli gelir kaydedilemez.");
          re(Ne,B())
        }
        return Ne
      }
      function oe(J,G){
        let ke=J;
        for(const Ne of G)ke=H(ke,Ne,{
          check:!1
        });
        if(!U(ke))throw Error("Eksik veya geçersiz kayıt bilgisi.");
        return ke.opening&&re(ke,B()),ke
      }
      const Fe={
        applyBatch:oe,R:y,rat:h,pair:C,plus:x,minus:E,times:S,nil:O,empty:V,valid:U,date:P,today:B,amortize:ve,addMonths:se,state:re,statement:Ee,quote:Se,fxAt:ye,valued:Ce,report:j,apply:H,sorted:$,clone:D,types:w
      };
      typeof g<"u"&&g.exports?g.exports=Fe:k.PersonalFinance=Fe
    })(globalThis)
  }
})