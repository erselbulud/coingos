function yI(t,e){
  let a=URL.createObjectURL(new Blob([JSON.stringify(e,null,2)],{
    type:"application/json"
  })),r=document.createElement("a");
  r.href=a,r.download=t,r.click(),setTimeout(()=>URL.revokeObjectURL(a),3e4)
}
document.getElementById("cloudBackup").addEventListener("click",()=>yI("PersBalance-yedek-"+new Date().toISOString().slice(0,10)+".json",{
  format:"finance-local-backup-v1",createdAt:new Date().toISOString(),values:{
    ...Object.fromEntries(Object.entries(Ci).map(([t,e])=>[t,JSON.stringify(window.RulesMechanisms?window.RulesMechanisms.peek().legacy[e]:JSON.parse(jn.get(e)||JSON.stringify(au(e))))])),...window.RulesMechanisms?{
      "coingos.mechanisms.v3":JSON.stringify(window.RulesMechanisms.backup())
    }:{}
  }
}));
var ki=document.createElement("dialog");
ki.className="cloud-import-dialog",ki.setAttribute("aria-label","Eski kayıtları aktar"),ki.innerHTML='<h2>Eski kayıtları aktar</h2><p>Eski tarayıcıdaki “Veri kontrolü / Yedek” dosyalarını veya Finance-Migrate.html ile alınan toplu yedeği seçin. Örnek veriler aktarılmaz. Aynı kayıt iki kez eklenmez; farklı içerikte aynı kimlik varsa üzerine yazılmaz.</p><input id="cloudImportFile" type="file" accept=".json,application/json"><pre id="cloudImportPreview"></pre><p id="cloudImportError" role="alert"></p><div><button id="cloudImportCancel">Vazgeç</button><button class="cloud-primary" id="cloudImportConfirm" disabled>Firebase’e aktar</button></div>',document.body.append(ki),document.getElementById("cloudImport").addEventListener("click",()=>{
  ji=null,document.getElementById("cloudImportFile").value="",document.getElementById("cloudImportPreview").textContent="",document.getElementById("cloudImportError").textContent="",document.getElementById("cloudImportConfirm").disabled=!0,ki.showModal()
}),ki.addEventListener("cancel",t=>{
  rn&&t.preventDefault()
}),document.getElementById("cloudImportCancel").addEventListener("click",()=>{
  rn||ki.close()
});
var OB={
  cryptoBook:"Kripto Alımları / Sepetler",income:"Gelirler",expenses:"Harcamalar",investments:"Yatırımlar",crypto:"Kripto",balance:"Varlıklar / Borçlar / Ödemeler"
};
document.getElementById("cloudImportFile").addEventListener("change",async t=>{
  let e=document.getElementById("cloudImportConfirm");
  e.disabled=!0,ji=null;
  try{
    let a=t.target.files[0];
    if(!a)return;
    if(a.size>8e6)throw Error("Yedek dosyası çok büyük.");
    let r=JSON.parse(await a.text());
    if(window.RulesMechanisms&&(r.format==="coingos-mechanisms-v3"||r.values?.["coingos.mechanisms.v3"])){
      window.RulesBackupImport=window.RulesMechanisms.parseBackup(r),ji={},document.getElementById("cloudImportError").textContent="",document.getElementById("cloudImportPreview").textContent="Finansal yedek doğrulandı. Başlangıç, bağlı işlemler, fiyat geçmişi ve denetim kayıtları mevcut veriler korunarak birleştirilecek.",e.disabled=!1;
      return
    }
    window.RulesBackupImport=null;
    let n=dI(r),i={};
    for(let[s,o]of Object.entries(n))i[s]=uI(s,window.FinanceStore.getData(s),o),tb(i[s]);
    ji=i,document.getElementById("cloudImportError").textContent="",document.getElementById("cloudImportPreview").textContent=Object.entries(i).map(([s,o])=>OB[s]+": "+QC(s,window.FinanceStore.getData(s))+" → "+QC(s,o)+" kayıt").join(`
`),e.disabled=!1
  }catch(a){
    document.getElementById("cloudImportError").textContent=Cn(a)
  }
}),document.getElementById("cloudImportConfirm").addEventListener("click",async()=>{
  if(!ji||rn)return;
  if(window.RulesMechanisms){
    try{
      window.RulesBackupImport?(await window.RulesMechanisms.importBackup(window.RulesBackupImport),window.RulesBackupImport=null):await window.RulesMechanisms.commitLegacy(ji,{
        metadata:!1
      }),ki.close(),Ia("Eski kayıtlar kaydedildi; kaynak tarayıcı verileri korunuyor.")
    }catch(i){
      document.getElementById("cloudImportError").textContent=i.message
    }
    return
  }
  let t=document.getElementById("cloudImportConfirm");
  t.disabled=!0;
  let e=ji,a=new Map(yn),r=Or,n=Object.fromEntries(Object.keys(ji).map(i=>[i,Um(ru,"users",Or,"data",i)]));
  rn++,Object.keys(e).forEach(i=>pl.add(i)),Ia("Eski kayıtlar Firebase’e aktarılıyor…");
  try{
    await DB(ru,async i=>{
      let s=await Promise.all(Object.keys(e).map(o=>i.get(n[o])));
      if(Or!==r)throw Error("Aktarım sırasında oturum değişti.");
      s.forEach((o,u)=>{
        let p=Object.keys(e)[u];
        if((o.exists()?o.data().revision:0)!==a.get(p))throw Error("Bulut verileri değişti. Önce sayfayı yenileyin; kayıtlarınızın üzerine yazılmadı.")
      }),Object.entries(e).forEach(([o,u])=>i.set(n[o],{
        version:1,revision:(a.get(o)||0)+1,data:JSON.stringify(u),updatedAt:Vm()
      }))
    });
    for(let[i,s]of Object.entries(e))jn.set(i,JSON.stringify(s)),yn.set(i,(a.get(i)||0)+1);
    ki.close(),nu(Object.keys(e)),Ia("Kayıtlar Firebase’e aktarıldı.")
  }catch(i){
    document.getElementById("cloudImportError").textContent=Cn(i),Ia("Aktarım tamamlanmadı. Eski tarayıcı kayıtları değiştirilmedi.",!0),t.disabled=!1
  }finally{
    rn--,Object.keys(e).forEach(i=>pl.delete(i)),Jn.size&&iu()
  }
}),Ia("Yükleniyor…"),setTimeout(()=>{
  document.documentElement.classList.contains("cloud-locked")&&!wr.hidden&&document.getElementById("cloudSignIn").hidden&&(wr.querySelector(".cloud-login-card>p").textContent="Yükleme beklenenden uzun sürüyor.",document.getElementById("cloudAuthError").textContent="Bağlantıyı kontrol edip yeniden deneyebilirsin.",vi.hidden=!1)
},15e3),Xv(kc,Tp).then(()=>tk(kc,async t=>{
  if(t&&Es&&Or===t.uid){
    eb(t);
    return
  }
  if(Ec.forEach(e=>e()),Ec=[],!t){
    Or=null,Es=!1,jn.clear(),yn.clear(),Jn.clear(),clearTimeout(LB),document.documentElement.classList.add("cloud-locked"),wr.hidden=!1,bi.hidden=!0,document.getElementById("cloudSignIn").hidden=!1,vi.hidden=!0,wr.querySelector(".cloud-login-card>p").textContent="Finansal kayıtlarına erişmek için Google hesabınla giriş yap.",document.getElementById("cloudAuthError").textContent="",Ia("Google hesabınla giriş yap."),XC&&location.reload();
    return
  }
  if(wr.hidden=!1,bi.hidden=!0,Es&&Or!==t.uid){
    document.documentElement.classList.add("cloud-locked"),location.reload();
    return
  }
  Or=t.uid,Ia("Firebase kayıtları yükleniyor…");
  try{
    await pI(),Es||(Es=!0,await gI(),XC=!0,fI()),document.documentElement.classList.remove("cloud-locked"),wr.hidden=!0,bi.hidden=!1,eb(t),Ia("Firebase bağlantısı açık.");
    for(let e of Object.values(Ci))Ec.push(YC(NB(e),a=>BI(e,a),a=>Ia(Cn(a),!0)))
  }catch(e){
    Es=!1,document.documentElement.classList.add("cloud-locked"),wr.hidden=!1,document.getElementById("cloudSignIn").hidden=!0,vi.hidden=!1,wr.querySelector(".cloud-login-card>p").textContent="Oturumun açık; finansal kayıtlar şu anda yüklenemedi.",document.getElementById("cloudAuthError").textContent=Cn(e),Ia(Cn(e),!0)
  }
})).catch(t=>{
  wr.hidden=!1,Ia(Cn(t),!0),document.getElementById("cloudAuthError").textContent=Cn(t)
}),window.addEventListener("beforeunload",t=>{
  rn&&(t.preventDefault(),t.returnValue="")
})