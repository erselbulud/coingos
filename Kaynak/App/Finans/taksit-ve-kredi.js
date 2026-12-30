var _r=d=>{
  const g=String(d??"").trim().replace(/\s/g,"");
  if(!g)throw Error("Taksit dağılımını tamamlayın.");
  const k=b.default.rat(g.includes(",")?g.replace(/\./g,"").replace(",","."):g);
  if(k.cmp(0)<0||k.cmp(k.text(2))!==0)throw Error("Taksit tutarları negatif olamaz ve en fazla iki ondalık içerebilir.");
  return k.text()
};
function un(d,{
  gross:g,months:k,firstDate:I,borrowingDate:y,locked:h=[]
}
={}){
  if(!Array.isArray(d)||!d.length||d.length>600||d.some(C=>!C||typeof C!="object"||Array.isArray(C)))throw Error("Ödeme planı 1 ile 600 taksit içermeli.");
  if(k&&d.length!==k)throw Error("Ödeme planındaki taksit sayısı vadeyle eşleşmiyor.");
  const m=new Set;
  let D=b.default.rat(g),P="";
  const B=d.map((C,x)=>{
    const E=String(C.id||x+1),S=C.date,O=_r(C.total),w=_r(C.principal),V=_r(C.interest),U=_r(C.fee??C.tax??C.fund_tax??"0");
    if(m.has(E)||!b.default.date(S)||S<y||P&&S<=P)throw Error("Taksit tarihleri geçerli ve sıralı olmalı.");
    if(m.add(E),P=S,b.default.rat(O).cmp(b.default.rat(w).add(V).add(U))!==0)throw Error("Taksit tutarı anapara, faiz ve fon/vergi toplamıyla eşleşmeli.");
    if(D=D.sub(w),D.cmp(0)<0)throw Error("Plan anaparayı aşıyor.");
    const se=h.find(ve=>ve.id===E);
    if(se&&(se.allocationEstimated?["date","total"]:["date","principal","interest","fee","total"]).some(ve=>ve==="date"?se[ve]!==S:b.default.rat(se[ve]||"0").cmp({
      principal:w,interest:V,fee:U,total:O
    }
    [ve])!==0))throw Error("Ödenmiş taksitlerin dağılımı burada değiştirilemez. Ödeme kaydını düzenleyin.");
    return{
      id:E,date:S,total:O,principal:w,interest:V,fee:U,remaining:D.text()
    }
  });
  if(D.cmp(0)!==0)throw Error("Taksitlerin anapara toplamı kredi tutarına eşit olmalı.");
  if(I&&B[0].date!==I)throw Error("İlk ödeme tarihi planın ilk tarihiyle eşleşmeli.");
  if(h.some(C=>!B.some(x=>x.id===C.id)))throw Error("Ödenmiş taksitler plandan çıkarılamaz.");
  return{
    model:"bank",rows:B
  }
}
function xu(d,g){
  let k;
  try{
    k=JSON.parse(d)
  }catch{
    throw Error("Ödeme planı geçerli bir JSON dosyası olmalı.")
  }
  const I=Array.isArray(k)?k:k?.installments;
  if(!Array.isArray(I)||I.some(h=>!h||typeof h!="object"||Array.isArray(h)))throw Error("JSON içinde installments listesi bulunmalı.");
  const y=I.map((h,m)=>{
    if(h.status!==void 0&&!["unpaid","paid","Ödenmedi","Ödendi"].includes(h.status))throw Error("Taksit durumu geçersiz.");
    if(["paid","Ödendi"].includes(h.status))throw Error("JSON dosyası ödeme kaydı oluşturmaz. Ödemeleri Ödeme Yap ile kaydedin.");
    const D=_r(h.principal),P=_r(h.interest),B=_r(h.tax??h.fund_tax??h.fee??"0");
    return{
      id:String(h.id||h.no||m+1),date:h.date,total:h.total===void 0?b.default.rat(D).add(P).add(B).text():_r(h.total),principal:D,interest:P,fee:B
    }
  });
  return un(y,g)
}
function ns({
  gross:d,monthly:g,months:k,firstDate:I,borrowingDate:y,locked:h=[]
}){
  const m=b.default.rat(_r(d)),D=b.default.rat(_r(g));
  if(m.cmp(0)<=0||D.cmp(0)<=0||!Number.isInteger(k)||k<1||k>600||!b.default.date(I)||I<y)throw Error("Kredi tutarı, aylık ödeme, vade ve ilk ödeme tarihini kontrol edin.");
  if(D.mul(String(k)).cmp(m)<0)throw Error("Toplam taksit tutarı kredi anaparasından az olamaz.");
  const P=Number(m.text()),B=Number(D.text());
  let C=0,x=Math.max(1,B/P),E=0;
  if(D.mul(String(k)).cmp(m)>0){
    const V=U=>B*-Math.expm1(-k*Math.log1p(U))/U;
    for(;
    V(x)>P;
    )x*=2;
    for(let U=0;
    U<120;
    U++){
      const se=(C+x)/2;
      V(se)>P?C=se:x=se
    }
    E=(C+x)/2
  }
  const S=b.default.rat(E.toFixed(18));
  let O=m;
  const w=Array.from({
    length:k
  },(V,U)=>{
    let se=U===k-1?D.sub(O):b.default.rat(O.mul(S).text(2)),ve=U===k-1?O:D.sub(se);
    if(ve.cmp(O)>0&&(ve=O,se=D.sub(ve)),ve.cmp(0)<0||se.cmp(0)<0)throw Error("Bu bilgilerle geçerli bir tahmini plan oluşturulamıyor. Banka planını girin.");
    return O=O.sub(ve),{
      id:String(U+1),date:b.default.addMonths(I,U),total:D.text(),principal:ve.text(),interest:se.text(),fee:"0",remaining:O.text(),estimated:!0,combinedCost:!0
    }
  });
  return un(w,{
    gross:d,months:k,firstDate:I,borrowingDate:y,locked:h
  }),{
    model:"payment-estimate",estimated:!0,combinedCost:!0,method:"level-payment-implied-cost",effectiveMonthlyRate:S.text(),rows:w
  }
}