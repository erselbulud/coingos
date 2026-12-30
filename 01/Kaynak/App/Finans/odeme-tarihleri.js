function Ai(d,g,k){
  const I=new Date(Date.UTC(d,g,0)).getUTCDate();
  return`${d
  }-${String(g).padStart(2,"0")
  }-${String(Math.min(k,I)).padStart(2,"0")
  }`
}
function ph(d){
  if(!b.default.date(d))return"";
  const g=new Date(d+"T12:00:00Z");
  return g.setUTCDate(g.getUTCDate()+10),g.toISOString().slice(0,10)
}
function Ms(d,g){
  const k=Number(g);
  if(!b.default.date(d)||!Number.isInteger(k)||k<1||k>31)return"";
  let[I,y]=d.split("-").map(Number),h=Ai(I,y,k);
  return d>h&&(y++,y>12&&(I++,y=1),h=Ai(I,y,k)),h
}
function os(d,g){
  const k=Ms(d,g);
  if(!k)return"";
  let[I,y]=k.split("-").map(Number);
  return y--,y<1&&(I--,y=12),Ai(I,y,Number(g))
}
function fh(d,g){
  if(!d?.due||!b.default.date(g))return d?.due||"";
  const k=d.duePeriod||os(d.due,d.cutDay);
  if(!k)return d.due;
  const[I,y]=k.split("-").map(Number),[h,m]=g.split("-").map(Number),D=(h-I)*12+m-y,P=d.due.split("-").map(Number),B=P[0]*12+P[1]-1+D,C=Math.floor(B/12),x=B%12+1;
  return Ai(C,x,P[2])
}
function Vu(d,g,k){
  if(!g?.cutDay)return g?.due||"";
  const I=qu(d,g.id,k),y=I.find(h=>h.remaining.cmp(0)>0)||I.find(h=>h.id>=k)||I.at(-1);
  return y?fh(g,y.id):g.due||""
}