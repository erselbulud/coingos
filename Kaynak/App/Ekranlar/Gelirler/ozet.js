function Jl(d){
  const g=d.incomeCycle;
  if(!g||!d.incomeCycleData)return;
  const k=d.incomeCycleData[g.index];
  k&&(g.card.querySelector(".stat-label").textContent=li(k.title),g.card.querySelector(".stat-value").textContent=k.value,g.card.querySelector(".stat-note").textContent=k.noteKey?k.notePrefix+" · "+li(k.noteKey):li(k.note),g.arcs.forEach((I,y)=>I.classList.toggle("is-active",y===g.index)),g.pointer.style.transform=`rotate(${g.steps*120
  }deg)`)
}
function Wl(d){
  const g=document.createElementNS(Mn,"svg");
  g.setAttribute("viewBox","0 0 24 24"),g.setAttribute("aria-hidden","true");
  const k=[],I=10.5;
  for(let m=0;
  m<3;
  m++){
    const D=-90+m*120,P=(D-45.6)*Math.PI/180,B=(D+45.6)*Math.PI/180,C=V=>[(12+I*Math.cos(V)).toFixed(3),(12+I*Math.sin(V)).toFixed(3)],[x,E]=C(P),[S,O]=C(B),w=document.createElementNS(Mn,"path");
    w.setAttribute("d",`M ${x
    } ${E
    } A ${I
    } ${I
    } 0 0 1 ${S
    } ${O
    }`),w.setAttribute("class","rules-income-arc"),g.append(w),k.push(w)
  }
  const y=document.createElementNS(Mn,"g"),h=document.createElementNS(Mn,"path");
  return y.setAttribute("class","rules-income-pointer"),h.setAttribute("d","M 12 6.8 L 12 9"),y.append(h),g.append(y),d.append(g),{
    pointer:y,arcs:k
  }
}