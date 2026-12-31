'use strict';
// Independent finite cross-check for axial shell reductions. Run: node <this-file.js>
function eq(test, name) { if (!test) throw Error(name); }
function mod(n,d=3) { return ((n%d)+d)%d; }
function gcd(a,b) { a=Math.abs(a); b=Math.abs(b); while(b) [a,b]=[b,a%b]; return a; }
const F=[0,1,2];
const xy=F.flatMap(x=>F.map(y=>[x,y]));
const xyz=xy.flatMap(([x,y])=>F.map(z=>[x,y,z]));
const dot=(p,q)=>mod(p.reduce((s,x,i)=>s+x*q[i],0));
const pencil=[[1,0],[0,1],[1,1],[1,2]];
let concurrent=0, nonconcurrent=0, nonzeroProfiles=0;
for(const b0 of F) for(const b1 of F) for(const b2 of F) for(const b3 of F) {
  const b=[b0,b1,b2,b3], sets=xy.map(t=>pencil.map((p,i)=>mod(b[i]+dot(p,t))===0));
  const all=sets.filter(row=>row.every(Boolean)).length;
  const covered=sets.filter(row=>row.some(Boolean)).length;
  if(all) {
    concurrent++;
    eq(all===1 && covered===9,'concurrent incidence');
    for(let i=0;i<4;i++) eq(sets.filter(row=>row[i] && row.filter(Boolean).length===1).length===2,'singleton row');
    if(b.some(Boolean)) { nonzeroProfiles++; eq(b.filter(x=>x===0).length===1,'profile kernel'); }
  } else { nonconcurrent++; eq(covered===7,'nonconcurrent incidence'); }
}
eq(concurrent===9 && nonconcurrent===72 && nonzeroProfiles===8,'offset totals');
const hyper=xyz.filter(v=>v.find(x=>x!==0)===1);
let planePairs=0, unequalSums=0;
for(const c of hyper.filter(v=>v.every(Boolean))) for(const r of hyper) {
  const T=xyz.filter(v=>dot(c,v)===0), K=xyz.filter(v=>dot(r,v)===0);
  const sums=new Set(T.flatMap(u=>K.map(v=>u.map((x,i)=>mod(x+v[i])).join(''))));
  const same=c.every((x,i)=>x===r[i]);
  eq(sums.size===(same?9:27),'sum of evaluation planes');
  if(same) for(let skip=0;skip<3;skip++) eq(new Set(K.map(v=>v.filter((_,i)=>i!==skip).join(''))).size===9,'pair projection');
  planePairs++; if(!same) unequalSums++;
}
let axialCases=0;
for(let A=-48;A<=48;A++) for(let B=-48;B<=48;B++) if(A && B && gcd(A,B)===1) {
  const M=3*Math.abs(B), residues=new Set(Array.from({length:M},(_,t)=>mod(A*t,M)));
  const hit=[...residues].some(n=>M<=3*n && 3*n<=2*M);
  eq(residues.size===M/gcd(3,A),'subgroup order');
  eq(!hit===(mod(A,3*Math.abs(B))===0),'exceptional axial submultiple'); axialCases++;
}
// For constant arcs, a nonempty successful time set contains a boundary
// or a marked zero. Test those candidates using integer numerators only.
function times(h,a,D) {
  const result=[];
  for(let j=0;j<h.length;j++) for(let k=0;k<h[j];k++) for(const c of [0,D/3,2*D/3])
    result.push([D*k+c-a[j],D*h[j]]);
  return result;
}
function good(h,a,D,n,d,lo,forceCentral) {
  let central=0;
  for(let j=0;j<h.length;j++){
    const den=D*d, s=mod(a[j]*d+D*h[j]*n,den);
    if(den<=3*s && 3*s<=2*den) central++;
    else if(s!==0 || forceCentral) return false;
  }
  return central>=lo;
}
let syncTriples=0;
for(let i=1;i<=20;i++) for(let j=i;j<=20;j++) for(let k=j;k<=20;k++){
  const h=[i,j,k], a=[0,0,0];
  eq(times(h,a,3).some(([n,d])=>good(h,a,3,n,d,2,false)),'synchronized triple'); syncTriples++;
}
let affinePairs=0;
for(let h1=1;h1<=12;h1++) for(let h2=h1;h2<=12;h2++)
 for(let a1=0;a1<9;a1++) for(let a2=0;a2<9;a2++){
   const h=[h1,h2],a=[a1,a2];
   eq(times(h,a,9).some(([n,d])=>good(h,a,9,n,d,1,h1!==h2)),'affine pair'); affinePairs++;
 }
console.log(JSON.stringify({concurrent,nonconcurrent,nonzeroProfiles,planePairs,unequalSums,axialCases,syncTriples,affinePairs}));
