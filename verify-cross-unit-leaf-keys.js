'use strict';

// Exact and finite abstract contact screen for the sole cross-unit key edge.
// Requires no packages or geometric search. Run via Node or import run().
function run() {
  const pairs = [];
  for (let i=0;i<5;i++) for (let j=i+1;j<5;j++) pairs.push([i,j]);
  const idx = (i,j) => pairs.findIndex(([x,y]) => x===i && y===j);
  const u=idx(0,1), v=idx(1,2), knownNonunits=(1<<u)|(1<<v);
  const pc = n => {let p=0; for(;n;n&=n-1) p++; return p;};
  const mustBeCompatible = [[u,v],[v,u]];

  // Same-shore unit graphs are path forests. A distinct high point
  // cannot be a common unit neighbor of its two universal keys 0,1.
  const allowedInternal=new Uint8Array(1024);
  for(let m=0;m<1024;m++){
    if(m&knownNonunits) continue;
    const nbr=[0,0,0,0,0], p=[0,1,2,3,4];
    let ok=true;
    const root=i=>p[i]===i?i:root(p[i]);
    for(let k=0;k<10;k++) if(m>>k&1){
      const [i,j]=pairs[k];
      if(root(i)===root(j)){ok=false;break;}
      p[root(i)]=root(j);
      nbr[i]|=1<<j; nbr[j]|=1<<i;
    }
    if(ok && nbr.every(n=>pc(n)<=2&&(n&3)!==3)) allowedInternal[m]=1;
  }

  // Labels A: a,a',x,r,s. Labels B: b,b',y,t,u.
  // Prescribed cross units (a,b),(x,y); the 7 listed cross pairs are nonunits.
  const forced=1|(1<<12);
  const noCrossUnits=new Set([1,5,6,10,11,2,7]);
  const free=[];
  for(let i=0;i<25;i++) if(!(forced>>i&1)&&!noCrossUnits.has(i)) free.push(i);

  // Can additional internal unit edges hit all leftover incompatible-choice
  // clauses? Branch only when one still-unhit clause requires an edge.
  // All allowedInternal conditions are hereditary on edge deletion.
  function covers(ma,mb,clauses,solutions){
    for(const [i,j] of clauses){
      if((ma>>i&1)||(mb>>j&1)) continue;
      const na=ma|(1<<i), nb=mb|(1<<j);
      if(allowedInternal[na]) covers(na,mb,clauses,solutions);
      if(allowedInternal[nb]) covers(ma,nb,clauses,solutions);
      return;
    }
    solutions.add(ma+1024*mb);
  }

  const counts=[0,0,0,0], result=[];
  let internalWitnesses=0;
  for(let p=0;p<(1<<free.length);p++){
    let mask=forced;
    for(let i=0;i<free.length;i++) if(p>>i&1) mask|=1<<free[i];
    const a=Array.from({length:5},(_,i)=>mask>>(5*i)&31);
    const b=Array.from({length:5},(_,j)=>a.reduce((t,m,i)=>t+((m>>j&1)<<i),0));
    if(a.concat(b).some(m=>pc(m)>2||(m&3)===3)) continue;
    // If removing a mandatory pin a' or b' leaves an isolated small-shore
    // pin, pair it with a same-ring nonunit partner among the other three.
    // At least three opposite pins survive and contain a nonunit pair.
    if(a.some((m,i)=>!m&&i!==1)||b.some((m,i)=>!m&&i!==1)) continue;
    counts[0]++;
    const g=a.concat(b).map((m,i)=>[0,1,2,3,4].filter(j=>m>>j&1)
                             .map(j=>j+(i<5?5:0)));
    const seen=new Set();
    let allowed=true;
    for(let i=0;i<10;i++) if(!seen.has(i)){
      const q=[i]; seen.add(i);
      for(let j=0;j<q.length;j++) for(const k of g[q[j]]) if(!seen.has(k)){
        q.push(k);seen.add(k);
      }
      if(q.every(k=>g[k].length===2)?q.length!==6:q.length>5){
        allowed=false;break;
      }
    }
    if(!allowed) continue;
    counts[1]++;

    // Any candidate pair-pair with no cross unit edge, except the two exact
    // required compatible choices, must include at least one internal edge.
    let ma=0,mb=0;
    const clauses=[];
    for(let i=0;i<10;i++){
      const [f,h]=pairs[i], hit=a[f]|a[h];
      for(let j=0;j<10;j++){
        const [s,t]=pairs[j];
        if((hit>>s&1)||(hit>>t&1)) continue;
        if(mustBeCompatible.some(([k,l])=>k===i&&l===j)) continue;
        if(knownNonunits>>i&1) mb|=1<<j;
        else if(knownNonunits>>j&1) ma|=1<<i;
        else clauses.push([i,j]);
      }
    }
    if(!allowedInternal[ma]||!allowedInternal[mb]) continue;
    counts[2]++;
    const solutions=new Set();
    covers(ma,mb,clauses,solutions);
    if(!solutions.size) continue;
    counts[3]++; internalWitnesses+=solutions.size;

    // a'=1 and b'=6 are either endpoints of an alternating P4 or antipodal
    // on a cross C6. Both force equality of their unit direction labels.
    function distance(i,j){
      const q=[[i,0]], seen=new Set([i]);
      for(let k=0;k<q.length;k++){
        const [w,d]=q[k];if(w===j)return d;
        for(const s of g[w])if(!seen.has(s)){seen.add(s);q.push([s,d+1]);}
      }
      return -1;
    }
    const comp=[1], found=new Set(comp);
    for(let j=0;j<comp.length;j++)for(const w of g[comp[j]])if(!found.has(w)){
      comp.push(w);found.add(w);
    }
    const P4=comp.length===4&&g[1].length===1&&g[6].length===1;
    const C6=comp.length===6&&comp.every(w=>g[w].length===2);
    if(distance(1,6)!==3||(!P4&&!C6))throw Error("direction mismatch");
    result.push(a);
  }
  const expected=[[17,8,20,10,5],[9,16,12,18,5],[17,8,20,5,10],
                  [1,24,4,18,10],[9,16,12,5,18],[1,24,4,10,18]];
  if(JSON.stringify(result)!==JSON.stringify(expected) ||
     String(counts)!=="1806,821,55,6"||internalWitnesses!==57)
    throw Error("replay mismatch");
  return {freeCrossBits:free.length,counts,internalWitnesses,result};
}
if(typeof module!=="undefined")module.exports={run};
if(typeof require!=="undefined"&&require.main===module)
  console.log(JSON.stringify(run()));
