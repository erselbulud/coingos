function Hu(d,g){
  const Ii=defaultExpensePrompt(globalThis.FinanceCore.categories);
  const k=d.document,I=k.getElementById("bulkExpenseDialog"),y=I.querySelector(".expense-import-tools"),h="coingos.expense-json-prompt."+g,m=k.createElement("section");
  m.className="rules-expense-prompt",m.hidden=!0,m.innerHTML='<div class="rules-expense-prompt-head"><h3>Json Prompt</h3><div class="rules-expense-prompt-actions"><button type="button" class="tx-button tx-secondary" data-prompt-edit>Düzenle</button><button type="button" class="tx-button tx-secondary" data-prompt-reset hidden>Varsayılana Dön</button></div></div><textarea class="rules-expense-prompt-text" aria-label="Json Prompt metni" spellcheck="false" readonly></textarea><p class="tx-section-caption" data-prompt-status role="status" aria-live="polite"></p>';
  const D=k.createElement("button");
  D.type="button",D.className="tx-button tx-secondary",D.textContent="Json Prompt",D.setAttribute("aria-expanded","false");
  const P=k.createElement("div");
  P.className="rules-expense-prompt-trigger";
  const B=k.createElement("button");
  B.type="button",B.className="tx-button tx-secondary rules-expense-prompt-copy",B.setAttribute("aria-label","Promptu kopyala"),B.title="Promptu kopyala",B.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
  const C=k.createElement("span");
  C.className="rules-expense-prompt-copy-status",C.setAttribute("role","status"),C.setAttribute("aria-live","polite"),P.append(D,B,C),y.append(P),y.after(m);
  const x=m.querySelector("textarea"),E=m.querySelector("[data-prompt-status]"),S=m.querySelector("[data-prompt-edit]"),O=m.querySelector("[data-prompt-reset]"),w=()=>{
    try{
      return localStorage.getItem(h)||Ii
    }catch{
      return Ii
    }
  },V=()=>{
    x.value=w(),x.readOnly=!0,S.textContent="Düzenle",O.hidden=x.value===Ii,E.textContent=""
  };
  D.onclick=()=>{
    m.hidden=!m.hidden,D.setAttribute("aria-expanded",String(!m.hidden)),m.hidden||V()
  },S.onclick=()=>{
    if(x.readOnly){
      x.readOnly=!1,S.textContent="Kaydet",x.focus();
      return
    }
    const U=x.value.trim();
    try{
      !U||U===Ii?localStorage.removeItem(h):localStorage.setItem(h,U),V(),E.textContent="Prompt kaydedildi."
    }catch{
      E.textContent="Prompt kaydedilemedi. Tarayıcı depolamasını kontrol et."
    }
  },O.onclick=()=>{
    try{
      localStorage.removeItem(h),V(),E.textContent="Varsayılan prompt geri yüklendi."
    }catch{
      E.textContent="Varsayılan prompt geri yüklenemedi."
    }
  },B.onclick=async()=>{
    try{
      await navigator.clipboard.writeText(x.readOnly?w():x.value),C.textContent="Prompt kopyalandı.",E.textContent=C.textContent
    }catch{
      C.textContent="Kopyalama engellendi. Metni seçip elle kopyalayabilirsin.",E.textContent=C.textContent
    }
  },I.addEventListener("close",()=>{
    m.hidden=!0,D.setAttribute("aria-expanded","false")
  }),V()
}