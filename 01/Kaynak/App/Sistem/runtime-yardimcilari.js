var Pr=Object.create,Rn=Object.defineProperty,Rs=Object.getOwnPropertyDescriptor,Nl=Object.getOwnPropertyNames,Ns=Object.getPrototypeOf,Ll=Object.prototype.hasOwnProperty,Sr=(d,g)=>function(){
  try{
    return g||(0,d[Nl(d)[0]])((g={
      exports:{}
    }).exports,g),g.exports
  }catch(I){
    throw g=0,I
  }
},Ol=(d,g)=>{
  for(var k in g)Rn(d,k,{
    get:g[k],enumerable:!0
  })
},ti=(d,g,k,I)=>{
  if(g&&typeof g=="object"||typeof g=="function")for(let y of Nl(g))!Ll.call(d,y)&&y!==k&&Rn(d,y,{
    get:()=>g[y],enumerable:!(I=Rs(g,y))||I.enumerable
  });
  return d
},ba=(d,g,k)=>(k=d!=null?Pr(Ns(d)):{},ti(g||!d||!d.__esModule?Rn(k,"default",{
  value:d,enumerable:!0
}):k,d)),va=d=>ti(Rn({},"__esModule",{
  value:!0
}),d),