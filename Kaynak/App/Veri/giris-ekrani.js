var nn=document.createElement("div");
nn.className="cloud-status",nn.hidden=!0,nn.setAttribute("role","status"),nn.setAttribute("aria-live","polite"),nn.setAttribute("aria-atomic","true");
var ZC=document.createElement("span"),fl=document.createElement("button");
fl.type="button",fl.className="cloud-status-close",fl.setAttribute("aria-label","Durum mesajını kapat"),fl.textContent="×",nn.append(ZC,fl);
var RB;
fl.addEventListener("click",()=>{
  clearTimeout(RB),nn.hidden=!0
});
var wr=document.createElement("section");
wr.className="cloud-gate",wr.hidden=!1,wr.innerHTML='<div class="cloud-login-card"><img src="coingos-logo.png" alt="PersBalance"><h1>PersBalance</h1><p>Finansal kayıtlarına erişmek için Google hesabınla giriş yap.</p><button class="cloud-primary" id="cloudSignIn">Google ile giriş yap</button><p id="cloudAuthError" role="alert"></p><small>Veriler kullanıcı hesabına özel saklanır.</small></div>',wr.querySelector("#cloudSignIn").hidden=!0,wr.querySelector(".cloud-login-card>p").textContent="Kayıtlar yükleniyor…";
var bi=document.createElement("div");
bi.className="cloud-account",bi.hidden=!0,bi.innerHTML='<button type="button" class="cloud-account-trigger" id="cloudAccountTrigger" aria-label="Kullanıcı menüsü" aria-haspopup="menu" aria-expanded="false" aria-controls="cloudAccountMenu"><span id="cloudAvatar" class="cloud-avatar"></span></button><div id="cloudAccountMenu" class="cloud-account-menu" role="menu" aria-label="Kullanıcı işlemleri" hidden><div class="cloud-account-identity"><strong id="cloudDisplayName"></strong><span id="cloudIdentity"></span></div><button type="button" role="menuitem" id="cloudReload" hidden>Güncel veriyi yükle</button><button type="button" role="menuitem" id="cloudImport">Eski kayıtları aktar</button><button type="button" role="menuitem" id="cloudBackup">Yedek indir</button><button type="button" role="menuitem" id="cloudSignOut">Çıkış yap</button></div>';
var{
  close:hI
}
=window.RulesRuntime.installAccountMenu(bi);
function eb(t){
  document.getElementById("cloudDisplayName").textContent=t.displayName||"Google hesabı",document.getElementById("cloudIdentity").textContent=t.email||"";
  let e=document.getElementById("cloudAvatar");
  e.replaceChildren();
  let a=document.createElement("span");
  a.className="cloud-avatar-initials",a.textContent=(t.displayName||t.email||"G").trim().split(/\s+/).slice(0,2).map(r=>r[0]).join("").toLocaleUpperCase("tr-TR"),e.append(a);
  try{
    let r=new URL(t.photoURL);
    if(r.protocol==="https:"&&(r.hostname==="googleusercontent.com"||r.hostname.endsWith(".googleusercontent.com")||r.hostname==="ggpht.com"||r.hostname.endsWith(".ggpht.com"))){
      let n=document.createElement("img");
      n.src=r.href,n.alt="",n.referrerPolicy="no-referrer",n.addEventListener("error",()=>{
        n.remove(),a.hidden=!1
      },{
        once:!0
      }),a.hidden=!0,e.append(n)
    }
  }catch{}
  hI()
}
document.body.prepend(wr,nn),document.querySelector(".sidebar").append(bi),document.documentElement.classList.add("cloud-locked");
function Ia(t,e=!1){
  if(!e&&["Yükleniyor…","Firebase kayıtları yükleniyor…","Firebase bağlantısı açık.","Senkronizasyon tamamlandı.","Buluta kaydediliyor…","Firebase’e kaydedildi.","Kayıtlar güncellendi."].includes(t))return;
  clearTimeout(RB),ZC.textContent=t,nn.hidden=!t,nn.classList.toggle("cloud-error",e),nn.setAttribute("role",e?"alert":"status"),nn.setAttribute("aria-live",e?"assertive":"polite");
  let a=t.endsWith("…");
  t&&(RB=setTimeout(()=>{
    nn.hidden=!0
  },2e3))
}
function Cn(t){
  return t.code==="auth/popup-closed-by-user"?"Giriş penceresi kapatıldı.":t.code==="auth/unauthorized-domain"?"Bu adres Firebase Authentication izinli alanlarına eklenmemiş.":t.code==="permission-denied"?"Veritabanı erişimi reddedildi. Kullanıcı kurallarını kontrol edin.":t.code==="unavailable"||t.code==="auth/network-request-failed"?"İnternet bağlantısı kurulamadı; işlem buluta kaydedilmedi.":t.message||"İşlem tamamlanamadı."
}