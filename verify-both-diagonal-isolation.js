// Exact finite availability/phase replay for isolated both-diagonal active4.
"use strict";
const V=[];
function gen(a){
  if(a.length===6){if(a[5]!==a[0])V.push(a);return;}
  for(let x=0;x<4;x++)if(!a.length||x!==a[a.length-1])gen([...a,x]);
}
gen([]);
const id=new Map(V.map((v,i)=>[v.join(""),i]));
const shift=V.map(v=>id.get([...v.slice(1),v[0]].join("")));
const flags=V.map(v=>Number(v.includes(2))+2*Number(v.includes(3)));
// 0=common endpoint missing E, 1=other missing F, 2=X=AC, 3=Y=BD.
// Only E/non-E changes; same unordered switch pair at adjacent slots forbidden.
function ok(a,b){
  const tr=[];
  for(let i=0;i<6;i++){
    if(a[i]===b[i])tr.push(-1);
    else if(a[i]&&b[i])return false;
    else tr.push(a[i]||b[i]);
  }
  for(let i=0;i<6;i++)if(tr[i]>=0&&tr[i]===tr[(i+1)%6])return false;
  return true;
}
const adj=V.map(a=>V.flatMap((b,j)=>ok(a,b)?[j]:[]));
const cache=new Map();
function comps(pat){
  const key=pat.join("");
  if(cache.has(key))return cache.get(key);
  const allowed=V.map(v=>v.every((x,i)=>x<2||x===pat[i]));
  const c=new Int32Array(V.length);c.fill(-1);
  const C=[],F=[];
  // Symmetric ok relation => connected components are exact reachability in
  // a phase interval (relaxation allowing arbitrary finite transitions).
  for(let i=0;i<V.length;i++)if(allowed[i]&&c[i]===-1){
    const k=C.length,Q=[i];let f=0;c[i]=k;
    for(let j=0;j<Q.length;j++){
      f|=flags[Q[j]];
      for(const w of adj[Q[j]])if(allowed[w]&&c[w]===-1){c[w]=k;Q.push(w);}
    }
    C.push(Q);F.push(f);
  }
  const res={c,C,F,key};cache.set(key,res);return res;
}
function links(A,B){
  return A.C.map(Q=>{
    const S=new Set();
    for(const v of Q)for(const w of adj[v])if(B.c[w]>=0)S.add(B.c[w]);
    return [...S];
  });
}
function solve(pats){
  const P=pats.map(comps),m=P.length;
  const L=P.slice(0,-1).map((A,i)=>links(A,P[i+1]));
  for(let k=0;k<P[0].C.length;k++){
    let arr=new Map([[k,new Set([P[0].F[k]])]]);
    for(let j=0;j<m-1;j++){
      const next=new Map();
      for(const [a,fs] of arr)for(const b of L[j][a]){
        if(!next.has(b))next.set(b,new Set());
        for(const f of fs)next.get(b).add(f|P[j+1].F[b]);
      }
      arr=next;
    }
    const goals=new Set(P[0].C[k].map(i=>shift[i]));
    for(const [a,fs] of arr)if(fs.has(3)){
      const u=P[m-1].C[a].find(v=>adj[v].some(w=>goals.has(w)));
      if(u!==undefined)return {start:k,end:a,last:V[u]};
    }
  }
  return null;
}
// One fixed limiting sector boundary is 0. Representatives b_j at multiples
// 15 preserve integer bins and weak order of the three remaining remainders
// modulo60. All four sector gaps are positive and strictly <180.
const seqSeen=new Set();
let representatives=0,tested=0,survive=0,examples=[];
for(let i=1;i<24;i++)for(let j=i+1;j<24;j++)for(let k=j+1;k<24;k++){
  const b=[0,15*i,15*j,15*k,360];
  if(b.slice(0,-1).some((v,l)=>b[l+1]-v>=180))continue;
  representatives++;
  const phases=[...new Set([0,60,...b.slice(1,-1).map(x=>x%60)])].sort((a,b)=>a-b);
  const pats=[];
  for(let l=0;l<phases.length-1;l++){
    // Work with doubled angles for exact midpoints.
    const t2=phases[l]+phases[l+1];
    const secs=Array.from({length:6},(_,s)=>
      b.findIndex((x,i)=>i<4&&2*x<=t2+120*s&&t2+120*s<2*b[i+1]));
    if(secs.some(s=>s<0))throw Error("sector lookup");
    // Tangent endpoints in opposite sectors: remaining opposite pair labels.
    // Tangents in A,C (even) => Y=BD; in B,D (odd) => X=AC.
    pats.push(secs.map((a,s)=>{
      const c=secs[(s+3)%6];
      return (a+2)%4===c?(a%2===0?3:2):0;
    }));
  }
  const key=pats.map(x=>x.join("")).join("/");
  if(seqSeen.has(key))continue;
  seqSeen.add(key);tested++;
  const ans=solve(pats);
  if(ans){survive++;examples.push({b,pats,ans});}
}
const result={states:V.length,representatives,distinctSequences:tested,distinctPatterns:cache.size,survivors:survive,examples};
console.log(JSON.stringify(result,null,2));
if(V.length!==732||tested!==208||cache.size!==18||survive!==0)throw Error("unexpected replay counts");
