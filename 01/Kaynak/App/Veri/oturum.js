async function pI(){
  if(window.RulesMechanisms)return;
  const t=Or,e=Object.values(Ci);
  let a;
  a=await window.RulesRuntime.initializeMechanisms({
    owner:t,db:ru,doc:Um,getDoc:KC,runTransaction:DB,onSnapshot:YC,serverTimestamp:Vm,isCurrent:()=>Or===t,async loadLegacy(){
      if(navigator.onLine===!1)throw Error("Bu hesap için cihazda çevrimdışı kayıt yok.");
      return await ab(),{
        legacy:Object.fromEntries(e.map(n=>[n,JSON.parse(jn.get(n))])),baseRevisions:Object.fromEntries(yn)
      }
    },keys:Ci,catalog:xB,notify:Ia,Finance:SB,Portfolio:IB,Balance:AB,CryptoBook:wB,market:window.CryptoMarket,onChange:()=>setTimeout(()=>{
      a&&window.RulesMechanisms===a&&nu(e)
    },0)
  }),window.RulesMechanisms=a,window.FinanceStore=a.facade,a.market&&(window.CryptoMarket=a.market);
  const r=window.RulesRuntime.createUI(a);
  a.setUI(r),r.decorateViews(Aa),Ec.push(()=>a.stop())
}
function fI(){
  const t=window.RulesMechanisms;
  setTimeout(()=>{
    !t||window.RulesMechanisms!==t||Or!==t.owner||(t.startBackground(),window.CoingosCurrency?.state().currency==="TRY"&&window.CoingosCurrency.refresh())
  },0)
}
async function gI(){
  Dc||(Dc=Ir({
    views:Aa,accountControl:bi,globals:{
      FinanceNotify:window.FinanceNotify,CryptoMarket:window.CryptoMarket,CryptoBook:wB,FinanceCore:SB,PortfolioCore:IB,BalanceCore:AB,FinanceStore:window.FinanceStore,CloudCatalog:xB,ids:Object.values(Ci)
    },canNavigate:()=>!rn&&!document.querySelector("dialog[open]"),onBlocked:()=>Ia(rn?"Kayıt tamamlanıyor; ardından sayfa değiştirebilirsiniz.":"Sayfa değiştirmek için açık formu kapatın."),onError:t=>Ia(Cn(t),!0)
  }),window.PersBalanceRouter=Dc,Dc.start())
}
var vi=document.createElement("button");
vi.type="button",vi.className="cloud-primary",vi.textContent="Yeniden dene",vi.hidden=!0,vi.addEventListener("click",()=>location.reload()),wr.querySelector(".cloud-login-card").append(vi),document.getElementById("cloudSignIn").addEventListener("click",async()=>{
  let t=document.getElementById("cloudSignIn");
  t.disabled=!0,document.getElementById("cloudAuthError").textContent="";
  try{
    let e=new Hh;
    e.setCustomParameters({
      prompt:"select_account"
    }),await Ak(kc,e)
  }catch(e){
    document.getElementById("cloudAuthError").textContent=Cn(e)
  }finally{
    t.disabled=!1
  }
}),document.getElementById("cloudSignOut").addEventListener("click",async()=>{
  if(rn){
    Ia("Kayıt işlemi tamamlandıktan sonra çıkış yapın.",!0);
    return
  }
  if(document.querySelector("dialog[open]")){
    Ia("Önce açık formu kapatın.",!0);
    return
  }
  await ak(kc)
}),document.getElementById("cloudReload").addEventListener("click",async()=>{
  if(rn||document.querySelector("dialog[open]")){
    Ia("Kaydedilmemiş formu korumak için önce formu kapatın.",!0);
    return
  }
  if(Jn.size){
    iu();
    return
  }
  try{
    await ab(),nu(Object.values(Ci)),document.getElementById("cloudReload").hidden=!0,Ia("Kayıtlar güncellendi.")
  }catch(t){
    Ia(Cn(t),!0)
  }
});