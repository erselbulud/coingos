async function dp({
  owner:d,initial:g,remote:k,local:I=Nu(),notify:y=()=>{},onChange:h=()=>{},online:m=()=>navigator.onLine!==!1
}){
  let D=await I.read(d),P=D?.token||null,B=b.default.clone(g),C=b.default.clone(g),x=D?.queue||[],E=D?.drafts||[],S=null,O=!1,w=Promise.resolve();
  if(x.length){
    const Fe=x.findIndex(J=>J.state.revision===g.revision&&JSON.stringify(J.state)===JSON.stringify(g));
    Fe>=0?(x=x.slice(Fe+1),B=x.length?b.default.clone(D.state):b.default.clone(g)):D.server.revision!==g.revision?(B=D.state,S="Başka cihazdaki değişiklikle bekleyen cihaz kaydı çakışıyor."):B=D.state
  }
  if(D&&(!$r(D.state)||!$r(D.server)||!Array.isArray(x)||!Array.isArray(E)||x.some(Fe=>!$r(Fe.state)||!Number.isInteger(Fe.expectedRevision)||!Fe.id)))throw Error("Cihaz kayıtları doğrulanamadı; üzerine yazılmadı.");
  let V=D?.recovery||[],U=x.length>0,se=!1,ve=Promise.resolve();
  const $=()=>{
    const Fe=ve.then(async()=>{
      const J=crypto.randomUUID();
      await I.write(d,b.default.clone({
        token:J,state:B,server:C,queue:x,drafts:E,conflict:S,recovery:V
      }),P),P=J
    });
    return ve=Fe.catch(()=>{}),Fe
  };
  async function re(){
    if(!(O||S||!m()||!x.length)){
      O=!0;
      try{
        for(;
        x.length;
        ){
          const Fe=x[0];
          try{
            await k.write(Fe)
          }catch(G){
            G.conflict&&(S=G.message),U=!0,(G.conflict||!se)&&(y(G.conflict?G.message:"Bağlantı kesildi. Veriler bu cihazda korunuyor; aktarım bekliyor.",!!G.conflict),se=!0),await $();
            break
          }
          const J=C;
          C=b.default.clone(Fe.state),x.shift();
          try{
            await $()
          }catch{
            C=J,x.unshift(Fe),y("Sunucu kaydı alındı; cihaz onayı bekliyor. Yeniden denemede işlem tekrarlanmaz.",!0);
            break
          }
        }
        !x.length&&U&&(U=!1,se=!1,y("Bağlantı sağlandı; bekleyen kayıtlar senkronize edildi."))
      }finally{
        O=!1,h()
      }
    }
  }
  function Ee(Fe,{
    silent:J=!1
  }
  ={}){
    const G=async()=>{
      if(S)throw Error(S);
      const Ne=B,_e=await Fe(b.default.clone(B));
      if(!$r(_e))throw Error("Kayıt yapısı doğrulanamadı.");
      _e.revision=B.revision+1;
      const we={
        id:crypto.randomUUID(),expectedRevision:B.revision,state:_e
      };
      B=_e,x.push(we);
      try{
        await $()
      }catch(yt){
        throw B=Ne,x.pop(),yt
      }
      const et=m();
      return et||(U=!0,!J&&!se&&(se=!0,y("Veriler bu cihazda kaydedildi, sunucuya aktarım bekliyor."))),h(),et&&re(),!0
    },ke=w.then(G);
    return w=ke.catch(()=>{}),ke
  }
  async function Se(Fe){
    if(!(Fe.revision<=C.revision)){
      if(x.length){
        if(O)return;
        S="Başka cihazda değişen kayıtlarla bekleyen işlemler çakışıyor. Cihazdaki kayıt korunuyor.",C=b.default.clone(Fe),await $(),y(S,!0),h();
        return
      }
      B=b.default.clone(Fe),C=b.default.clone(Fe),await $(),h()
    }
  }
  async function ye(Fe){
    E.push({
      id:crypto.randomUUID(),at:Date.now(),...b.default.clone(Fe)
    });
    try{
      await $()
    }catch(J){
      throw E.pop(),J
    }
    return y("Veriler bu cihazda kaydedildi, sunucuya aktarım bekliyor."),h(),!0
  }
  async function Ce(Fe){
    const J=E;
    E=E.filter(G=>G.id!==Fe);
    try{
      await $()
    }catch(G){
      throw E=J,G
    }
  }
  async function q(Fe){
    const J=E,G=new Map(E.map(ke=>[ke.id,ke]));
    for(const ke of Fe||[]){
      if(!ke.id||!["form","modal"].includes(ke.kind))throw Error("Yedekteki bekleyen form doğrulanamadı.");
      if(G.has(ke.id)&&JSON.stringify(G.get(ke.id))!==JSON.stringify(ke))throw Error("Bekleyen form kimliği çakışıyor; üzerine yazılmadı.");
      G.set(ke.id,b.default.clone(ke))
    }
    E=[...G.values()];
    try{
      await $()
    }catch(ke){
      throw E=J,ke
    }
    h()
  }
  async function _(Fe,J){
    const G=E.find(ke=>ke.id===Fe);
    G&&(G.paused=!0,G.reason=J,await $(),h())
  }
  async function j(Fe,J){
    const G=b.default.clone(E),ke=E.find(Ne=>Ne.id===Fe);
    if(!ke)throw Error("Taslak bulunamadı.");
    ke.expected=b.default.clone(J),ke.paused=!1,delete ke.reason;
    try{
      await $()
    }catch(Ne){
      throw E=G,Ne
    }
    h()
  }
  async function H(){
    if(O)throw Error("Aktarım sürüyor.");
    const Fe={
      state:B,queue:x,conflict:S,recovery:V
    };
    V=[...V,{
      at:Date.now(),state:b.default.clone(B),queue:b.default.clone(x),drafts:b.default.clone(E),reason:S
    }],x=[],S=null,B=b.default.clone(C);
    try{
      await $()
    }catch(J){
      throw{
        state:B,queue:x,conflict:S,recovery:V
      }
      =Fe,J
    }
    h()
  }
  async function oe(Fe){
    S=Fe,await $(),y(Fe,!0),h()
  }
  try{
    await $()
  }catch{
    y("Cihaz yedeği açılamadı. Kayıt sırasında başarılı cihaz kaydı ayrıca doğrulanacak.",!0)
  }
  return{
    get:()=>b.default.clone(B),peek:()=>B,change:Ee,sync:re,receive:Se,draft:ye,clearDraft:Ce,mergeDrafts:q,pauseDraft:_,resumeDraft:j,useServer:H,block:oe,status:()=>({
      pending:x.length,drafts:b.default.clone(E),conflict:S,syncing:O
    }),exportPending:()=>b.default.clone({
      state:B,server:C,queue:x,drafts:E,recovery:V
    })
  }
}