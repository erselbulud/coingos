function Nu(){
  let d;
  const g=()=>d||(d=new Promise((k,I)=>{
    const y=indexedDB.open("coingos-mechanisms-v3",1);
    y.onupgradeneeded=()=>y.result.createObjectStore("accounts"),y.onsuccess=()=>k(y.result),y.onerror=()=>I(y.error)
  }));
  return{
    async read(k){
      const I=await g();
      return new Promise((y,h)=>{
        const m=I.transaction("accounts","readonly"),D=m.objectStore("accounts").get(k);
        D.onsuccess=()=>y(D.result||null),D.onerror=()=>h(D.error)
      })
    },async write(k,I,y){
      const h=await g();
      return new Promise((m,D)=>{
        const P=h.transaction("accounts","readwrite"),B=P.objectStore("accounts"),C=B.get(k);
        let x=!1;
        C.onsuccess=()=>{
          if(y!==void 0&&(C.result?.token||null)!==y){
            x=!0,P.abort();
            return
          }
          B.put(I,k)
        },P.oncomplete=()=>m(),P.onerror=()=>D(P.error),P.onabort=()=>D(Error(x?"Bu cihazda başka sekme kayıtları değiştirdi. Yenileyin; kayıtlar ezilmedi.":"Cihazda kalıcı kayıt oluşturulamadı."))
      })
    }
  }
}
var Lu=async d=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(d)))).map(g=>g.toString(16).padStart(2,"0")).join("");