"use strict";
// Exact finite replay for the equal-60 full-site separation theorem.
// All geometry is encoded in small integer coordinates; no floating-point trigonometry.
const mod=x=>(x%6+6)%6;
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const permutations=a=>a.length===0?[[]]:a.flatMap((v,i)=>permutations(a.filter((_,k)=>i!==k)).map(p=>[v,...p]));
const P=permutations([0,1,2,3,4,5]); assert(P.length===720,"permutations");
const special=[[-1,-1],[-1,0],[0,0],[0,1],[1,1]], all=[...special,[1,-1]];
const labels=(j,s,u,v)=>[mod(j+(s<0?-1:0)),mod(j+3+(s<0?u-1:v))];
const sameSet=(A,B)=>A.length===B.length&&A.every(x=>B.includes(x));
function run(unit) {
  // sqrt(3) case: physical (x sqrt(3)/2,y/2), unit case: (x/2,y sqrt(3)/2).
  let V=unit?[[2,0],[1,1],[-1,1],[-2,0],[-1,-1],[1,-1]]:[[1,1],[0,2],[-1,1],[-1,-1],[0,-2],[1,-1]];
  const [wx,wy]=unit?[1,3]:[3,1], phases=unit?special:all;
  const unitPairs=[],conflicts=[];
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const a=V[i],b=V[j],dx=a[0]-b[0]-2,dy=a[1]-b[1];
    if(wx*dx*dx+wy*dy*dy!==4)continue;
    const g1=-dx*a[1]+dy*a[0],g2=dx*b[1]-dy*b[0];
    const q1=4-(wx*dx*a[0]+wy*dy*a[1]),q2=4+(wx*dx*b[0]+wy*dy*b[1]);
    unitPairs.push([i,j,g1,g2,q1,q2]);
    for(const s of [-1,1])for(const t of [-1,1])if((g1?g1*s:q1)*(g2?g2*t:q2)<0)conflicts.push([i,s,j,t]);
  }
  assert(unitPairs.length===(unit?15:6),"unit pairs");
  assert(conflicts.length===(unit?8:12),"half-arc conflict cuts");
  const entries=[], survivors=[];
  // A relative permutation pi maps q's own normalized labels to p's.
  for(const [u,v] of phases)for(const [w,z] of phases){
    // Quadrant order (p in,q in),(p in,q out),(p out,q in),(p out,q out).
    const ap=(unit?[0,1,3+u,4+v]:[-1,0,2+u,3+v]).map(mod),bp=[2,5+z,1,4+w].map(mod);
    const am=[5,4,2+v,1+u].map(mod),bm=(unit?[3,w,4,1+z]:[2,5+w,3,z]).map(mod);
    let onlyArcs=0,onlyQuadrants=0,both=0,allIncludingNear=0;
    for(const pi of P){
      const arcs=conflicts.every(([i,s,j,t])=>labels(i,s,u,v).every(x=>labels(j,t,w,z).every(y=>x!==pi[y])));
      const quadrants=[[ap,bp],[am,bm]].every(([a,b])=>a.every((x,i)=>b.every((y,j)=>i===j||x!==pi[y])));
      onlyArcs+=Number(arcs);onlyQuadrants+=Number(quadrants);both+=Number(arcs&&quadrants);
      if(!(arcs&&quadrants))continue;
      const survivor={p:[u,v],q:[w,z],pi}; survivors.push(survivor);
      if(!unit){allIncludingNear++;continue;}
      // For each special state, recover all compatible original inside bits
      // e and outer start/end bits v0>=u0; u=u0-e, v=v0-e.
      for(const e of [0,1])for(const f of [0,1]){
        const valid=(U,W,E)=>[0,1].includes(U+E)&&[0,1].includes(W+E)&&U<=W;
        if(!valid(u,v,e)||!valid(w,z,f))continue;
        const nearP=[5,0,1].map(i=>mod(i-e)),nearQ=[2,3,4].map(i=>pi[mod(i-f)]);
        if(sameSet(nearP,nearQ))allIncludingNear++;
      }
    }
    entries.push({p:[u,v],q:[w,z],onlyArcs,onlyQuadrants,both,allIncludingNear});
  }
  const totals=entries.reduce((a,e)=>[a[0]+e.onlyArcs,a[1]+e.onlyQuadrants,a[2]+e.both,a[3]+e.allIncludingNear],[0,0,0,0]);
  assert(totals[3]===0,"unexpected surviving pattern");
  assert(survivors.length===(unit?1:0),"survivor count");
  if(unit)assert(JSON.stringify(survivors[0])===JSON.stringify({p:[0,0],q:[0,0],pi:[4,3,0,5,2,1]}),"unit survivor");
  return {distance:unit?"1":"sqrt(3)",unitPairs,conflicts,phasePairs:entries.length,permutations:P.length,assignments:entries.length*P.length,totals,survivors,entries};
}
const results=[run(false),run(true)];
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));