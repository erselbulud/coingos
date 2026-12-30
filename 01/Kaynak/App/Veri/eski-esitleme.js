function NB(t){
  if(!Or)throw Error("Önce giriş yapın.");
  return Um(ru,"users",Or,"data",t)
}
function tb(t){
  if(new TextEncoder().encode(JSON.stringify(t)).length>85e4)throw Error("Bu veri bölümünün kayıt boyutu sınırına ulaşıldı. Mevcut kayıtlar değiştirilmedi.")
}
async function mI(t,e){
  let a=Ci[t];
  if(!a||!Or||!Es)throw Error("Bulut bağlantısı henüz hazır değil.");
  let r;
  try{
    r=JSON.parse(e)
  }catch{
    throw Error("Kaydedilecek veri okunamadı.")
  }
  if(!TB(a,r))throw Error("Kayıt doğrulanamadı: "+a);
  if(tb(r),pl.has(a))throw Error("Bu bölümde bir kayıt işlemi sürüyor. Tamamlanmasını bekleyin.");
  let n=yn.get(a)||0,i=Or;
  pl.add(a),rn++,Ia("Buluta kaydediliyor…");
  try{
    return await DB(ru,async s=>{
      let o=NB(a),u=await s.get(o);
      if(Or!==i)throw Error("Oturum değişti.");
      let p=u.exists()?u.data().revision:0;
      if(p!==n)throw Error("Bu kayıtlar başka bir sekme veya cihazda değişti. Sayfayı yenileyin; kayıtların üzerine yazılmadı.");
      s.set(o,{
        version:1,revision:p+1,data:JSON.stringify(r),updatedAt:Vm()
      })
    }),jn.set(a,JSON.stringify(r)),yn.set(a,n+1),nu([a]),Ia("Firebase’e kaydedildi."),!0
  }catch(s){
    throw Ia(Cn(s),!0),Error(Cn(s))
  }finally{
    pl.delete(a),rn--,Jn.size&&iu()
  }
}
window.FinanceStore={
  getItem:t=>{
    let e=Ci[t];
    if(!e)throw Error("Bilinmeyen veri bölümü.");
    return jn.get(e)??JSON.stringify(au(e))
  },setItem:mI,getData:t=>JSON.parse(jn.get(t)||JSON.stringify(au(t)))
};
async function ab(){
  if(window.RulesMechanisms){
    await window.RulesMechanisms.reload();
    return
  }
  await Promise.all(Object.values(Ci).map(async t=>{
    let e=await KC(NB(t));
    if(!e.exists()){
      jn.set(t,JSON.stringify(au(t))),yn.set(t,0);
      return
    }
    let a=e.data(),r;
    try{
      r=JSON.parse(a.data)
    }catch{
      throw Error("Bulut kaydı okunamadı: "+t)
    }
    if(!Number.isInteger(a.revision)||a.revision<1||!TB(t,r))throw Error("Bulut kaydı doğrulanamadı: "+t);
    jn.set(t,JSON.stringify(r)),yn.set(t,a.revision)
  }))
}
var Jn=new Map,LB;
function nu(t){
  window.dispatchEvent(new CustomEvent("finance:store-update",{
    detail:{
      ids:t
    }
  }))
}
function iu(){
  if(!Jn.size)return;
  if(rn||document.querySelector("dialog[open]")){
    Ia("Güncel kayıtlar var. Açık form kapandığında ekrana yansıyacak."),document.getElementById("cloudReload").hidden=!1;
    return
  }
  let t=[];
  for(let[e,a]of Jn)!a.removed&&a.revision<=(yn.get(e)||0)||(jn.set(e,a.raw),yn.set(e,a.revision),t.push(e));
  Jn.clear(),document.getElementById("cloudReload").hidden=!0,t.length&&(nu(t),Ia("Kayıtlar güncellendi."))
}
function BI(t,e){
  if(window.RulesMechanisms){
    const a=window.RulesMechanisms.peek().baseRevisions[t]||0;
    e.exists()&&e.data().revision>a&&window.RulesMechanisms.legacyChanged(t);
    return
  }
  if(!(e.metadata.hasPendingWrites||e.metadata.fromCache===!0||pl.has(t))){
    if(!e.exists())yn.get(t)>0&&Jn.set(t,{
      revision:0,raw:JSON.stringify(au(t)),removed:!0
    });
    else{
      let a=e.data();
      if(a.revision<=(yn.get(t)||0))return;
      let r;
      try{
        r=JSON.parse(a.data)
      }catch{
        Ia("Güncel kayıt okunamadı: "+OB[t],!0);
        return
      }
      if(!Number.isInteger(a.revision)||!TB(t,r)){
        Ia("Güncel kayıt doğrulanamadı: "+OB[t],!0);
        return
      }
      Jn.set(t,{
        revision:a.revision,raw:JSON.stringify(r)
      })
    }
    clearTimeout(LB),LB=setTimeout(iu,30)
  }
}
document.addEventListener("close",()=>{
  Jn.size&&iu()
},!0);
var Dc;