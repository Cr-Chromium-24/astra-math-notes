// Exact single-high-unit-neighbor BOTH-diagonal isolation replay.
// Mark sole other high q as slot0 AT WRAP (not initial time).
// Uses ONLY color-name exchange X<->Y for sequence symmetry,
// and E<->F for start-state symmetry. No spatial reflection quotient.
"use strict";
const rot=(a,i)=>[...a.slice(i),...a.slice(0,i)];
const key=P=>P.map(x=>x.join("")).join("/");
const base=new Map();let representatives=0;
for(let i=1;i<24;i++)for(let j=i+1;j<24;j++)for(let k=j+1;k<24;k++){
  const b=[0,i*15,j*15,k*15,360];
  if(b.slice(0,-1).some((x,i)=>b[i+1]-x>=180))continue;
  representatives++;
  const ev=[...new Set([0,60,...b.slice(1,-1).map(x=>x%60)])].sort((a,b)=>a-b),P=[];
  for(let l=0;l<ev.length-1;l++){
    const t2=ev[l]+ev[l+1];
    const secs=Array.from({length:6},(_,s)=>b.findIndex((x,i)=>i<4&&2*x<=t2+120*s&&t2+120*s<2*b[i+1]));
    if(secs.some(s=>s<0))throw Error("sector lookup");
    P.push(secs.map((a,s)=>(a+2)%4===secs[(s+3)%6]?(a%2===0?3:2):0));
  }
  base.set(key(P),P);
}
// Mark event t_q at any availability boundary OR strictly inside any interval.
// Starting immediately after it, old-period wrap shifts slots left by one.
// Rotate starting slots arbitrarily so high q is slot0 at NEW wrap.
// For inner=1 the initial/last copies of the split interval both have
// positive length (actual split position is irrelevant).
const marked=new Map();
for(const P of base.values())for(let k=0;k<P.length;k++)for(const inner of [0,1]){
  const Q=[...P.slice(k),...P.slice(0,k+inner).map(x=>rot(x,1))];
  for(let j=0;j<6;j++){const R=Q.map(x=>rot(x,j));marked.set(key(R),R);}
}
const canonical=new Map();
for(const P of marked.values()){
  const Q=P.map(a=>a.map(x=>x===2?3:x===3?2:0));
  const R=key(P)<=key(Q)?P:Q;
  canonical.set(key(R),R);
}
const PList=Array.from(canonical.values());
const V=[];
function go(a){if(a.length===6){if(a[5]!==a[0])V.push(a);return;}
  for(let x=0;x<4;x++)if(!a.length||x!==a[a.length-1])go([...a,x]);}
go([]);
const id=new Map(V.map((v,i)=>[v.join(""),i]));
const shift=V.map(v=>id.get(rot(v,1).join("")));
const eswap=V.map(v=>id.get(v.map(x=>x===0?1:x===1?0:x).join("")));
function stat(a,b,high=false){
  const T=[],n=[0,0,0,0];let k=0,l=0;
  for(let i=0;i<6;i++){
    const x=a[i],y=b[i];
    if(x===y||(high&&i===0)){T.push(-1);continue;} // exclude marked HIGH slot from low counts
    if(x>=2&&y>=2)return null; // no low XY switch
    const z=Math.min(x,y)*4+Math.max(x,y);T.push(z);
    if(z===2)n[0]++; // XE
    if(z===7)n[1]++; // YF
    if(z===6)n[2]++; // XF
    if(z===3)n[3]++; // YE
  }
  for(let i=0;i<6;i++){
    if(T[i]>=0&&T[i]===T[(i+1)%6])return null; // no identical low switch pairs at unit
    if(T[i]===2&&T[(i+3)%6]===7)k++;
    if(T[i]===6&&T[(i+3)%6]===3)l++;
  }
  const sp=(T[1]===2&&T[5]===7)||(T[1]===7&&T[5]===2)||
           (T[1]===6&&T[5]===3)||(T[1]===3&&T[5]===6);
  return [n[0],n[1],k,n[2],n[3],l,Number(sp)];
}
// With zero nonantipodal pairs so far, each complementary type family:
// none, only first 1/2/≥3, only second 1/2/≥3, or both single antipodal.
const fstate=[[0,0,0],[1,0,0],[2,0,0],[3,0,0],[0,1,0],[0,2,0],[0,3,0],[1,1,1]];
function update(s,a,b,k){
  const z=fstate[s],u=z[0]+a,v=z[1]+b,w=z[2]+k;
  if(u*v!==w)return -1;
  if(u&&v)return u===1&&v===1?7:-1;
  if(u)return Math.min(u,3);
  if(v)return 3+Math.min(v,3);
  return 0;
}
const trCache=new Map();
function trkey(r){
  const k=r.slice(0,6).join(",");
  if(!trCache.has(k)){
    const m=new Int8Array(64);m.fill(-1);
    for(let i=0;i<64;i++){
      const a=update(i>>3,r[0],r[1],r[2]),b=update(i&7,r[3],r[4],r[5]);
      if(a>=0&&b>=0)m[i]=a*8+b;
    }
    trCache.set(k,m);
  }
  return trCache.get(k);
}
const adj=V.map(a=>V.flatMap((b,j)=>{const r=stat(a,b);return r?[[j,trkey(r)]]:[];}));
const pc=new Map();
function Pinfo(P){
  const k=P.join("");if(pc.has(k))return pc.get(k);
  const A=V.map(v=>v.every((x,i)=>x<2||x===P[i]));
  const ls=V.flatMap((_,i)=>A[i]?[i]:[]);
  const links=V.map((_,i)=>adj[i].filter(([w])=>A[w]));
  const z={A,ls,links};pc.set(k,z);return z;
}
function add(M,Q,z,bits){
  if(bits===0n)return;
  const old=M.get(z)??0n,nn=old|bits;
  if(nn!==old){M.set(z,nn);Q.push(z);}
}
function closure(M,Q,P){
  const sent=new Map();
  for(let k=0;k<Q.length;k++){
    const z=Q[k],bits=M.get(z),d=bits&~(sent.get(z)??0n);
    if(d===0n)continue;
    sent.set(z,bits);
    const v=z>>6,c=z&63;
    for(const [w,m] of P.links[v])if(m[c]>=0)add(M,Q,w*64+m[c],d);
  }
}
function check(c,r){
  if(!r)return false;
  const a=fstate[c>>3],b=fstate[c&7];
  const A=a[0]+r[0],B=a[1]+r[1],K=a[2]+r[2];
  const C=b[0]+r[3],D=b[1]+r[4],L=b[2]+r[5];
  const T=A*B-K+C*D-L;
  return A+C>0&&B+D>0&&(T===0||(T===1&&r[6]));
}
const bit=V.map((_,i)=>1n<<BigInt(i));
function solve(P){
  const A=P.map(Pinfo);let M=new Map(),Q=[];
  // E/F exchange preserves ALL availability and count/mark conditions.
  const S=A[0].ls.filter(s=>s<=eswap[s]);
  for(const s of S)add(M,Q,s*64,bit[s]);
  closure(M,Q,A[0]);
  for(let j=1;j<A.length;j++){
    const next=new Map(),L=[];
    for(const [z,bits] of M){
      const v=z>>6,c=z&63;
      for(const [w,m] of A[j].links[v])if(m[c]>=0)add(next,L,w*64+m[c],bits);
    }
    M=next;Q=L;closure(M,Q,A[j]);if(!M.size)return null;
  }
  for(const [z,bits] of M){
    const v=z>>6,c=z&63;
    for(const s of S)if((bits&bit[s])&&check(c,stat(V[v],V[shift[s]],true)))
      return {start:V[s],last:V[v],counts:[fstate[c>>3],fstate[c&7]],wrap:stat(V[v],V[shift[s]],true)};
  }
  return null;
}
let examples=[],count=0,surv=0;
for(const P of PList){
  const z=solve(P);count++;
  if(z){surv++;if(examples.length<3)examples.push({P,z});}
}
const result={states:V.length,representatives,baseSequences:base.size,markedSequences:marked.size,canonical:canonical.size,tested:count,survivors:surv,examples};
console.log(JSON.stringify(result,null,2));
if(V.length!==732||representatives!==891||base.size!==208||marked.size!==2016||canonical.size!==1008||count!==1008||surv!==0)throw Error("unexpected replay counts");
