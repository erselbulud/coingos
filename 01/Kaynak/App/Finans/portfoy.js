Da=Sr((t,e)=>{
  (function(a){
    "use strict";
    let r=100000000n;
    function n(o,u){
      return Number((BigInt(o)*BigInt(u)+r/2n)/r)
    }
    function i(o,u){
      let p=Object.fromEntries(u.map(c=>[c.symbol,{
        ...c,quantity:0,cost:0,realized:0
      }]));
      return[...o].map((c,R)=>({
        ...c,order:R
      })).sort((c,R)=>c.date.localeCompare(R.date)||c.order-R.order).forEach(c=>{
        let R=p[c.symbol];
        if(!R||!["buy","sell"].includes(c.side)||!Number.isSafeInteger(c.quantity)||c.quantity<=0||!Number.isSafeInteger(c.price)||c.price<=0||!Number.isSafeInteger(c.fee)||c.fee<0)throw Error("Geçersiz işlem bilgisi.");
        let F=n(c.quantity,c.price);
        if(F>1e12)throw Error("İşlem tutarı bu taslak için çok büyük.");
        if(c.side==="buy")R.quantity+=c.quantity,R.cost+=F+c.fee;
        else{
          if(c.quantity>R.quantity)throw Error(c.symbol+": satış miktarı, işlem tarihinde eldeki miktarı aşıyor.");
          if(c.fee>F)throw Error("Komisyon satış tutarından büyük olamaz.");
          let Y=c.quantity===R.quantity?R.cost:Number((BigInt(R.cost)*BigInt(c.quantity)+BigInt(R.quantity)/2n)/BigInt(R.quantity));
          R.realized+=F-c.fee-Y,R.cost-=Y,R.quantity-=c.quantity
        }
        if(!Number.isSafeInteger(R.quantity)||!Number.isSafeInteger(R.cost))throw Error("Portföy tutarı izin verilen aralığı aşıyor.")
      }),Object.values(p).map(c=>({
        ...c,value:n(c.quantity,c.quote),average:c.quantity?Number((BigInt(c.cost)*r+BigInt(c.quantity)/2n)/BigInt(c.quantity)):0
      }))
    }
    let s={
      valueCents:n,calculate:i
    };
    typeof e<"u"&&e.exports?e.exports=s:a.PortfolioCore=s
  })(globalThis)
})