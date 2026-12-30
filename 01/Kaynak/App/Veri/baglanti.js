var oI=ti(cr(),1),{
  CryptoBook:wB,keys:Ci,empty:au,valid:TB,merge:uI,canonical:tA,parseBackup:dI,count:QC,Finance:SB,Portfolio:IB,Balance:AB,catalog:xB
}
=oI.default,cI=globalThis.COINGOS_FIREBASE_CONFIG;

/*
 * CoinGos · GitHub kaynağı
 * Kendi Firebase web ayarlarınızı uygulama betiğinden önce
 * globalThis.COINGOS_FIREBASE_CONFIG üzerinden sağlayın.
 * Firebase yönetici bilgilerini tarayıcı koduna eklemeyin.
 */
if(!cI || !["apiKey","authDomain","projectId","appId"].every(
  name => typeof cI[name] === "string" && cI[name].trim().length > 0
)){
  const notice=document.createElement("main");
  notice.className="cloud-gate";
  notice.innerHTML=`<section class="cloud-login-card">
    <img src="coingos-logo.png" alt="">
    <h1>CoinGos</h1>
    <p>Bu kopyada Firebase bağlantısı kapalı. Google ile giriş ve bulut eşitleme için kendi Firebase web ayarlarınızı ekleyin.</p>
    <small>Kaynak kodu · V56</small>
  </section>`;
  document.body.prepend(notice);
  return;
}

var $C=Qu(cI),kc=TE($C),ru=tI($C),Or=null,Es=!1,XC=!1,rn=0,Ec=[],ji=null,jn=new Map,yn=new Map,pl=new Set;
window.CryptoMarket=bn.default.create(),window.CryptoBook=wB,window.FinanceNotify=(t,e=!1)=>Ia(t,e),window.FinanceCore=SB,window.PortfolioCore=IB,window.BalanceCore=AB,window.CloudCatalog=xB;
