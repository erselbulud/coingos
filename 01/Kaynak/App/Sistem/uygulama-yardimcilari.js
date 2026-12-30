var Pr=Object.create,Rn=Object.defineProperty,Rs=Object.getOwnPropertyDescriptor,Nl=Object.getOwnPropertyNames,Ns=Object.getPrototypeOf,Ll=Object.prototype.hasOwnProperty,Sr=(t,e)=>()=>{
  try{
    return e||t((e={
      exports:{}
    }).exports,e),e.exports
  }catch(a){
    throw e=0,a
  }
},Ol=(t,e,a,r)=>{
  if(e&&typeof e=="object"||typeof e=="function")for(let n of Nl(e))!Ll.call(t,n)&&n!==a&&Rn(t,n,{
    get:()=>e[n],enumerable:!(r=Rs(e,n))||r.enumerable
  });
  return t
},ti=(t,e,a)=>(a=t!=null?Pr(Ns(t)):{},Ol(e||!t||!t.__esModule?Rn(a,"default",{
  value:t,enumerable:!0
}):a,t)),