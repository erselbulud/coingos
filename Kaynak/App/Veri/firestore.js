function Ml({
  owner:d,db:g,doc:k,getDoc:I,runTransaction:y,onSnapshot:h,serverTimestamp:m,isCurrent:D=()=>!0
}){
  const P=O=>k(g,"users",d,"data",O),B=P("mechanisms-v3"),C=new Map;
  let x=null;
  async function E(O){
    const w=O||await I(B);
    if(!w.exists())return null;
    const V=w.data();
    if(V.version!==3||!V.parts||!Number.isInteger(V.revision))throw Error("Finansal kayıt manifesti doğrulanamadı.");
    const U=Object.entries(V.parts),se=new Set;
    for(const[,Se]of U){
      if(!Array.isArray(Se)||Se.length>500)throw Error("Kayıt parçaları doğrulanamadı.");
      for(const ye of Se){
        if(typeof ye!="string"||!/^[a-f0-9]{64}$/.test(ye))throw Error("Kayıt kimliği geçersiz.");
        C.has(ye)||se.add(ye)
      }
    }
    const ve=[...se],$=12;
    for(let Se=0;
    Se<ve.length;
    Se+=$)await Promise.all(ve.slice(Se,Se+$).map(async ye=>{
      const Ce=await I(P("mechanisms-v3-"+ye)),q=Ce.exists()?Ce.data().data:void 0;
      if(typeof q!="string")throw Error("Finansal kaydın bir parçası okunamadı.");
      if(await Lu(q)!==ye)throw Error("Finansal kayıt doğrulanamadı.");
      C.set(ye,q)
    }));
    const re=Object.fromEntries(U.map(([Se,ye])=>[Se,JSON.parse(ye.map(Ce=>C.get(Ce)).join(""))])),Ee={
      ...re.meta,revision:V.revision,legacy:re.legacy,finance:re.finance,audit:re.audit,rateDrafts:re.rateDrafts
    };
    if(!$r(Ee))throw Error("Finansal kayıt doğrulanamadı; üzerine yazılmadı.");
    return x=V,Ee
  }
  async function S(O){
    if(!D())throw Error("Oturum değişti.");
    const w=O.state,V={
      meta:{
        version:3,baseRevisions:w.baseRevisions
      },legacy:w.legacy,finance:w.finance,audit:w.audit,rateDrafts:w.rateDrafts
    },U={},se=new Map;
    for(const[ve,$]of Object.entries(V)){
      const re=JSON.stringify($);
      U[ve]=[];
      for(let Ee=0;
      Ee<re.length;
      ){
        let Se=Math.min(Ee+18e4,re.length);
        Se<re.length&&re.charCodeAt(Se-1)>=55296&&re.charCodeAt(Se-1)<=56319&&Se--;
        const ye=re.slice(Ee,Se),Ce=await Lu(ye);
        U[ve].push(Ce),se.set(Ce,ye),Ee=Se
      }
    }
    if(se.size>450)throw Error("Tek işlemde desteklenen kayıt boyutu aşıldı. Cihazdaki kayıt korunuyor.");
    await y(g,async ve=>{
      const $=await ve.get(B),re=$.exists()?$.data():{
        revision:0,parts:{}
      };
      if(!D())throw Error("Oturum değişti.");
      if(re.lastOperation===O.id)return;
      if(re.revision!==O.expectedRevision){
        const Ce=Error("Finansal kayıtlar başka cihazda değişti. Cihazdaki kayıtlar korundu; sessizce ezilmedi.");
        throw Ce.conflict=!0,Ce
      }
      const Ee=await Promise.all(Object.keys(w.baseRevisions).map(Ce=>ve.get(P(Ce))));
      Object.keys(w.baseRevisions).forEach((Ce,q)=>{
        if((Ee[q].exists()?Ee[q].data().revision:0)!==w.baseRevisions[Ce]){
          const _=Error("Eski bir uygulama sürümü kayıtları değiştirdi. Yeni kayıtların üzerine yazılmadı; iki sürümün verileri birlikte incelenmeli.");
          throw _.conflict=!0,_
        }
      });
      const Se=new Set(Object.values(re.parts||{}).flat());
      let ye=0;
      for(const[Ce,q]of se)Se.has(Ce)||(ye+=new TextEncoder().encode(q).length);
      if(ye>9e6)throw Error("Tek seferlik bulut aktarım boyutu aşıldı. Cihazdaki kayıt ve bekleyen işlem korunuyor.");
      for(const[Ce,q]of se)Se.has(Ce)||ve.set(P("mechanisms-v3-"+Ce),{
        version:3,data:q
      });
      ve.set(B,{
        version:3,revision:w.revision,parts:U,lastOperation:O.id,updatedAt:m()
      })
    });
    for(const[ve,$]of se)C.set(ve,$);
    return x={
      version:3,revision:w.revision,parts:U,lastOperation:O.id
    },w
  }
  return{
    read:E,write:S,listen(O,w){
      return h(B,V=>{
        V.exists()&&!V.metadata?.hasPendingWrites&&V.data().revision!==(x?.revision||0)&&E(V).then(O,w)
      },w)
    }
  }
}