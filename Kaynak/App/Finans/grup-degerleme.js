Da=Sr({
  "work/mechanisms/group-valuations.cjs"(d){
    d.apply=function(g,k,I,y,h,m){
      const{
        rat:D,pair:P,plus:B,minus:C,times:x,nil:E,quote:S
      }
      =m,O={},w=g.opening.groups||[],V=new Map(I.map(se=>[se.id,se.value]));
      let U=!1;
      for(const se of w){
        const ve=D(se.amount),$=se.members||[],re=$.reduce((Ee,Se)=>Ee.add(Se.weight||"0"),D("0"));
        if(!$.length){
          O[se.id]=P(ve,se.currency,y),U||=ve.cmp(0)>0;
          continue
        }
        for(const Ee of $){
          const Se=re.cmp(0)>0?ve.mul(Ee.weight||"0").div(re):ve.div(String($.length));
          if(Ee.kind==="position"){
            const ye=I.find(J=>J.id===Ee.instrumentId),Ce=ye?.lots?.[Ee.lotId];
            if(!ye||!Ce||Ce.quantity.cmp(0)<=0||ye.quantity.cmp(0)<=0)continue;
            const q=S(g,ye.id,h);
            if(!g.openingGroupSnapshot&&q&&(q.date>g.opening.date||q.date===g.opening.date&&(q.recordedAt||0)>se.recordedAt))continue;
            const j=Ce.quantity.cmp(Ee.quantity)>0?D(Ee.quantity):Ce.quantity,H=j.div(Ee.quantity),oe=x(V.get(ye.id),j.div(ye.quantity)),Fe=P(P(Se,se.currency,se.rate)[Ee.nativeCurrency||se.currency].mul(H),Ee.nativeCurrency||se.currency,y);
            ye.value=B(C(ye.value,oe),Fe),ye.open=C(ye.value,ye.cost),ye.groupAllocated=!0,ye.kind="group",U=!0
          }else if(Ee.kind==="asset"){
            const ye=k.assets[Ee.id];
            if(!ye||ye.sold||g.events.some(q=>!q.voided&&q.type==="valuation"&&q.assetId===Ee.id&&q.date>=g.opening.date&&q.date<=h&&!Ee.valuationBaseline?.some(_=>_.id===q.id&&_.amount===q.amount&&_.rate===q.rate)))continue;
            ye.value=P(Se,se.currency,y).TRY,ye.currency="TRY",ye.valued=g.opening.date,ye.groupAllocated=!0,U=!0
          }
        }
      }
      return{
        groupValues:O,manual:U
      }
    }
  }
})