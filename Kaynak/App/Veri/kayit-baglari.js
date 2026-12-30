var Fs=d=>String(d??"—").replace(/[&<>"']/g,g=>({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
})[g]);
function Fn({
  description:d,amount:g,label:k="Tutar",note:I=""
}){
  return'<div class="rules-delete-summary tx-field-wide"><div><span class="rules-delete-label">Açıklama</span><strong data-i18n-user>'+Fs(d||"—")+'</strong></div><div><span class="rules-delete-label">'+Fs(k)+"</span><strong data-i18n-user>"+Fs(g||"—")+"</strong></div></div>"+(I?'<p class="rules-delete-note balance-help tx-field-wide">'+Fs(I)+"</p>":"")
}
function Qc(d,g,{
  catalog:k
}
={}){
  if(!d.finance.instruments.find(S=>S.id===g&&S.kind==="investment"))throw Error("Silinecek yatırım varlığı bulunamadı.");
  const y=b.default.clone(d),h=y.finance,m=new Set,D=S=>(S.instrumentId||"investment:"+S.symbol)===g;
  for(const S of y.legacy.investments.trades.filter(D))m.add(S.id),m.add("investments:"+S.id);
  y.legacy.investments.trades=y.legacy.investments.trades.filter(S=>!D(S));
  const P=S=>S&&(S.instrumentId===g||m.has(S.id)||["relatedId","refundOf","sourceId"].some(O=>m.has(S[O])));
  let B=!0;
  for(;
  B;
  ){
    B=!1;
    for(const S of[...h.events,...h.archive])P(S)&&!m.has(S.id)&&(m.add(S.id),B=!0)
  }
  if(h.events=h.events.filter(S=>!P(S)),h.archive=h.archive.filter(S=>!P(S)),h.observations=h.observations.filter(S=>S.instrumentId!==g),h.opening){
    h.opening.positions=h.opening.positions.filter(S=>S.instrumentId!==g);
    for(const S of h.opening.groups||[]){
      const O=S.members||[],w=O.filter(se=>se.kind==="position"&&se.instrumentId===g);
      if(!w.length)continue;
      const V=O.reduce((se,ve)=>se.add(ve.weight||"0"),b.default.rat("0")),U=V.cmp(0)>0?w.reduce((se,ve)=>se.add(ve.weight||"0"),b.default.rat("0")).div(V):b.default.rat(String(w.length)).div(String(O.length));
      S.amount=b.default.rat(S.amount).mul(b.default.rat("1").sub(U)).text(),S.members=O.filter(se=>!w.includes(se))
    }
  }
  const C=S=>Array.isArray(S)?S.filter(O=>!P(O)).map(C):S&&typeof S=="object"?Object.fromEntries(Object.entries(S).map(([O,w])=>[O,C(w)])):S;
  h.audit=h.audit.filter(S=>!m.has(S.entityId)&&S.entityId!==g).map(C),y.audit=y.audit.filter(S=>!m.has(S.entityId)&&S.entityId!==g).map(C);
  const x={
    ...y,legacy:b.default.clone(d.legacy)
  },E=as(x,y.legacy,{
    catalog:k
  });
  if(!$r(E))throw Error("Silme sonrası kayıtlar doğrulanamadı.");
  return E
}