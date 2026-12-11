// Exact all-pairs replay for the pinned coarse odd-cycle 12-trigger.
"use strict";
const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x);
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c+b*d];
const U=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const c=[[0,0],[1,0],[2,0],[2,1],[1,2],[0,3],[-1,3],[-1,2],[-1,1]];
const V=c.map(a=>mul([1,1],a)), y=[[0,0],...U], P=V.flatMap(a=>y.map(b=>[...a,...b]));
const assert=(x,m)=>{if(!x)throw Error(m)};
function unit(i,j){
const [x,y,p,q]=add(P[i],neg(P[j]));
const A=12*x+6*y+10*p+5*q,B=-q,C=6*y+5*q,D=2*p+q;
return A*B+C*D===0&&A*A+33*B*B+3*C*C+11*D*D===144;
}
const E=[],T=[];
for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(unit(i,j)){
E.push([j,i]);for(let k=0;k<j;k++)if(unit(i,k)&&unit(j,k))T.push([k,j,i]);
}
const q=([a,b])=>a*a+a*b+b*b, res=([a,b])=>((a+2*b)%3+3)%3;
const cycle=(i,j)=>[1,8].includes((i-j+9)%9);
assert(P.length===63&&new Set(P.map(v=>v.join())).size===63,"unique exact vertices");
assert(E.length===126&&T.length===54,"induced edge / triangle census");
for(let i=0;i<9;i++)for(let j=0;j<i;j++){
  assert((q(add(c[i],neg(c[j])))===1)===cycle(i,j),"induced coarse 9-cycle");
  const X=E.filter(([a,b])=>Math.floor(a/7)===j&&Math.floor(b/7)===i);
  assert(X.length===(cycle(i,j)?2:0),"exact shifted inter-column edges");
  if(X.length){
    for(const [a,b] of X)assert(res(y[a%7])===res(y[b%7]),"matching spoke residues");
    assert(new Set(X.map(([a])=>res(y[a%7]))).size===2,"opposite-sign spokes");
  }
}

const scale=(k,a)=>a.map(v=>k*v);
const shift=(a,b)=>add(a,neg(b));
const mλ=([a,b,c,d])=>[...mul([0,1],[a,b]),...mul([0,1],[c,d])];
const it=([a,b,c,d])=>[...mul([-1,2],[a,b]),...mul([-1,2],[c,d])];
const key=p=>p.join(","),zero=[0,0,0,0], at=(a,b)=>a.every((v,i)=>v===b[i]);
const moves=U.flatMap(u=>{const t=mul([1,1],u);return [[...u,0,0],[0,0,...u],[...t,...neg(t)]];});
const inLine=([a,u],c)=>{
 const b=shift(c,a),j=u.findIndex(x=>x!==0),k=b[j]/u[j];
 return Number.isInteger(k)&&at(b,scale(k,u));
};
function meet([a,u],[b,v],d){
 const e=shift(add(b,d),a), w=neg(v);
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const det=u[i]*w[j]-u[j]*w[i];if(det===0)continue;
  const n=(e[i]*w[j]-e[j]*w[i])/det,m=(u[i]*e[j]-u[j]*e[i])/det;
  return Number.isInteger(n)&&Number.isInteger(m)&&at(add(scale(n,u),scale(m,w)),e);
 }
 assert(at(u,v)||at(u,neg(v)),"parallel equal-length periods");
 return inLine([zero,u],e);
}
function role(e){
 const p=P[e[0]],d=shift(P[e[1]],p),step=it(d),lam=mλ(d),c=add(p,lam);
 return [[0,c,step],[1,p,step],[1,add(p,d),step],
     [2,add(c,d),step],[2,shift(c,d),step],[2,shift(p,d),step],[2,add(p,scale(2,d)),step]];
}
const R=E.map(role);
const W=["100100","100100","101010","101010","001001","010101","101010","010010","101010"].map(x=>[...x].map(Number));
const bit=i=>W[Math.floor(i/7)][i%7-1], G=E.flatMap(([a,b],i)=>a%7&&b%7&&!bit(a)&&!bit(b)?[i]:[]);
const roleRows=[[],[],[]];
for(let i=0;i<P.length;i++)roleRows[i%7?(bit(i)?2:1):0].push([P[i],zero,"point"+i]);
for(let i of G)for(const [k,p,u] of R[i])roleRows[k].push([p,u,"edge"+i]);
function params([a,u],[b,v],d) {
 const e=shift(add(b,d),a), w=neg(v);
 if(at(u,zero)&&at(v,zero))return at(a,add(b,d))?[0,0,false]:null;
 if(at(u,zero)){const j=v.findIndex(x=>x!==0),m=-e[j]/v[j];return Number.isInteger(m)&&at(e,scale(-m,v))?[0,m,false]:null;}
 if(at(v,zero)){const j=u.findIndex(x=>x!==0),n=e[j]/u[j];return Number.isInteger(n)&&at(e,scale(n,u))?[n,0,false]:null;}
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const det=u[i]*w[j]-u[j]*w[i];if(det===0)continue;
  const n=(e[i]*w[j]-e[j]*w[i])/det,m=(u[i]*e[j]-u[j]*e[i])/det;
  return Number.isInteger(n)&&Number.isInteger(m)&&at(add(scale(n,u),scale(m,w)),e)?[n,m,false]:null;
 }
 const j=v.findIndex(x=>x!==0),m=-e[j]/v[j];
 return Number.isInteger(m)&&at(e,scale(-m,v))?[0,m,true]:null;
}

const a2=[..."01010101010001010100000000110002323232301012323010110"].map(Number);
const a3=[1,0,2,1];
assert(a2.length===roleRows[1].length,"guard formula for every row");
const name=(i,n)=>(a2[i]&1)^((a2[i]>>1)&(n&1));
const has=([a,u],p)=>at(u,zero)?at(a,p):inLine([a,u],p);
for(let k=0;k<3;k++)for(let l=0;l<k;l++)
 for(const a of roleRows[k])for(const b of roleRows[l])
   assert(params(a,b,zero)===null,"opposite roles coincide");
for(const a of roleRows[0])for(const b of roleRows[0])for(const d of moves)
 assert(params(a,b,d)===null,"same-6 unit neighbours");
let guardChecks=0;
for(let i=0;i<a2.length;i++)for(let j=0;j<=i;j++)for(const d of [zero,...moves]){
 const x=params(roleRows[1][i],roleRows[1][j],d);if(x===null)continue;
 const [n,m,parallel]=x;
 assert((name(i,n)^name(j,m))===Number(!at(d,zero)),"literal guard colour constraint");
 if(parallel)assert((a2[i]>>1)===(a2[j]>>1),"guard on every point of parallel shift");
 guardChecks++;
}
assert(guardChecks===185,"expected finite guard equation count");
for(const d of moves)if(roleRows[2].some(a=>roleRows[2].some(b=>params(a,b,d)!==null)))
 assert(d.reduce((s,v,i)=>s+a3[i]*v,0)%3!==0,"literal B colour constraint");
function hasBadTriangle(pair,single){
 for(const a of roleRows[pair])for(const b of roleRows[pair])for(const d of moves){
  const x=params(a,b,d);if(x===null)continue;
  const d2=mλ(d), [n,m,parallel]=x;
  for(const c of roleRows[single]){
   if(parallel?params(a,c,d2)!==null:has(c,shift(add(a[0],scale(n,a[1])),d2)))return true;
  }
 }
 return false;
}
assert(!hasBadTriangle(2,0),"forbidden 6BB triangle in full carrier");
assert(!hasBadTriangle(1,2),"forbidden GGB triangle in full carrier");
assert(G.length===11,"exact core's active 12 edges");
console.log("PASS: complete infinite forced-role carrier of the pinned 63-site C9 has an ordinary M coloring; 185 guard conditions exact.");

const lineEq=([a,u],[b,v])=>!at(v,zero)&&(at(u,v)||at(u,neg(v)))&&has([b,v],a);
const misses=[];let tryCount=0;
for(const a of roleRows[1])for(const b of roleRows[1])for(const d of moves){
 const x=params(a,b,d);if(x===null)continue;tryCount++;
 const [n,m,par]=x,t=it(d),p=add(a[0],scale(n,a[1])),r=shift(p,mλ(d));
 if(par&&!(at(a[1],t)||at(a[1],neg(t))))misses.push({type:"infinitely many new parallel rails",a,b,d,n,m});
 else {
   const q=shift(p,d),D=neg(d), chk=[[0,r],[1,p],[1,q],[2,add(r,D)],[2,shift(r,D)],[2,shift(p,D)],[2,add(p,scale(2,D))]];
   for(const [k,w] of chk)if(!roleRows[k].some(s=>lineEq([w,t],s)))misses.push({type:"new role line",k,p,q,w,t,n,m});
 }
}
console.log({tryCount,misses:misses.length,first:misses.at(0)});

const forced=[], conflicts=[], added=[];
for(const a of roleRows[0])for(const b of roleRows[0])for(const d of moves){
 const D=scale(2,d), x=params(a,b,D);if(x===null)continue;
 const [n,m,par]=x,s=add(a[0],scale(n,a[1])),mid=shift(s,d);
 const needs=[[1,mid],...[1,2,4,5].map(k=>{
  let v=d;for(let i=0;i<k;i++)v=mλ(v);return [2,add(mid,v)];})];
 for(const [k,w] of needs){
  const nr=[w,par?a[1]:zero];forced.push([k,nr]);
  for(let l=0;l<3;l++)if(l!==k)for(const rr of roleRows[l])if(params(nr,rr,zero)!==null)conflicts.push({k,l,nr,rr});
  if(!roleRows[k].some(r=>par?lineEq(nr,r):has(r,w)))added.push({k,nr});
 }
}
console.log({diam:{needs:forced.length,conf:conflicts.length,added:added.length,first:conflicts[0]??added[0]}});


const pb=[-1,2,0,3], qb=[0,0,-1,5], r6=[1,1,-2,4];
assert(forced.some(([k,v])=>k===2&&has(v,pb)),"new B by actual diameter");
assert(roleRows[2].some(row=>has(row,qb))&&roleRows[0].some(row=>has(row,r6)),"old B and 6");
assert([shift(pb,qb),shift(qb,r6),shift(r6,pb)].every(d=>moves.some(e=>at(e,d))),"genuine 6BB triangle");
console.log("PASS: authentic diameter bridge kills this selected infinite carrier by its new 6BB triangle.");
