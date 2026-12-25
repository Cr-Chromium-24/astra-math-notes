// Exact expanded phase replay for BOTH-diagonal p, low entire rim,
// hypothesized exactly one nonantipodal complementary endpoint pair.
// Label names E=0,F=1,X=2,Y=3. WLOG XE count1, YF count2, YE absent,
// one antipodal XE-YF pair. Other pair counts relaxed.
"use strict";
let V=[];
function go(a){if(a.length===6){if(a[5]!==a[0])V.push(a);return;}
  for(let x=0;x<4;x++)if(!a.length||x!==a[a.length-1])go([...a,x]);}
go([]);
const id=new Map(V.map((v,i)=>[v.join(""),i]));
const shift=V.map(v=>id.get([...v.slice(1),v[0]].join("")));
function tr(a,b){
  const T=[];let nXE=0,nYF=0,nP=0;
  for(let i=0;i<6;i++){
    let u=a[i],v=b[i];
    if(u===v){T.push(-1);continue;}
    let l=Math.min(u,v),h=Math.max(u,v);
    if(l>=2||(l===0&&h===3))return null; // no XY, no YE
    let k=l*4+h;T.push(k);
    if(k===2)nXE++; // XE=0,2
    if(k===7)nYF++; // YF=1,3
  }
  for(let i=0;i<6;i++){
    if(T[i]>=0&&T[i]===T[(i+1)%6])return null; // same pair at unit
    if(T[i]===2&&T[(i+3)%6]===7)nP++; // antipodal XE+YF (once)
  }
  if(nXE>1||nYF>2||nP>1)return null;
  return [nXE,nYF,nP];
}
const adj=V.map(a=>V.flatMap((b,j)=>{const r=tr(a,b);return r?[[j,...r]]:[];}));
const patCache=new Map();
function allowed(p){const k=p.join("");if(!patCache.has(k))patCache.set(k,V.map(v=>v.every((x,i)=>x<2||x===p[i])));return patCache.get(k);}
function pack(v,a,b,c){return (((v*2+a)*3+b)*2+c);}
function unpack(z){let c=z%2;z=(z-c)/2;let b=z%3;z=(z-b)/3;let a=z%2;return [(z-a)/2,a,b,c];}
function close(Q,allow){
  const seen=new Set(Q),aQ=Array.from(seen);
  for(let i=0;i<aQ.length;i++){
    const [v,a,b,c]=unpack(aQ[i]);
    for(const [w,x,y,z] of adj[v])if(allow[w]&&a+x<=1&&b+y<=2&&c+z<=1){
      const h=pack(w,a+x,b+y,c+z);
      if(!seen.has(h)){seen.add(h);aQ.push(h);}
    }
  }
  return aQ;
}
function solve(P){
  const A=P.map(allowed);
  for(let s=0;s<V.length;s++)if(A[0][s]){
    let Q=close([pack(s,0,0,0)],A[0]);
    for(let j=1;j<A.length;j++){
      const nq=new Set();
      for(const z0 of Q){
        const [v,a,b,c]=unpack(z0);
        for(const [w,x,y,z] of adj[v])if(A[j][w]&&a+x<=1&&b+y<=2&&c+z<=1)
          nq.add(pack(w,a+x,b+y,c+z));
      }
      Q=close([...nq],A[j]);if(!Q.length)break;
    }
    for(const z0 of Q){
      const [v,a,b,c]=unpack(z0);
      const k=tr(V[v],V[shift[s]]);
      if(k&&a+k[0]===1&&b+k[1]===2&&c+k[2]===1)return {s:V[s],last:V[v]};
    }
  }
  return null;
}
const seen=new Set();let representatives=0,num=0,surv=0,examples=[];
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
  const key=P.map(x=>x.join("")).join("/");
  if(seen.has(key))continue;
  seen.add(key);num++;
  const z=solve(P);
  if(z){surv++;examples.push({b,P,z});}
}
const result={states:V.length,representatives,distinctSequences:num,distinctPatterns:patCache.size,survivors:surv,examples};
console.log(JSON.stringify(result,null,2));
if(V.length!==732||num!==208||patCache.size!==18||surv!==0)throw Error("unexpected replay counts");
