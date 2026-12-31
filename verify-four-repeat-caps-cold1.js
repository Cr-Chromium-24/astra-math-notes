'use strict';
// Independent Cold1. Derive all support domains and live projections from finite-field
// covector incidence; enumerate all relabel-free support tuples first, then capacities.
// Node.js without libraries.
const assert=(t,m)=>{if(!t)throw Error(m)};
const trit=(n,d)=>Array.from({length:d},(_,j)=>Math.floor(n/3**(d-1-j))%3);
const canon=v=>{const k=v.find(x=>x!==0);return k?v.map(x=>(x*k)%3).join(''):null};
const seq=n=>Array.from({length:n},(_,j)=>j);
const PG=d=>seq(3**d).map(k=>trit(k,d)).filter(v=>v.find(x=>x!==0)===1).map(v=>v.join(''));
const dot=(a,b)=>seq(a.length).reduce((s,j)=>s+(+a[j])*(+b[j]),0)%3;
const universe=PG(3), hp=universe.map(h=>({h,S:universe.filter(x=>dot(h,x)===0)}));
const line=(a,b)=>{let f=hp.filter(e=>e.S.includes(a)&&e.S.includes(b));assert(f.length===1,'unique projective line');return f[0].S};
const meet=(A,B)=>A.filter(s=>B.includes(s));
const diff=(A,B)=>A.filter(s=>!B.includes(s));
const eq=(A,B)=>A.length===B.length&&diff(A,B).length===0;
const union=(...A)=>[...new Set(A.flat())].sort();
const allSubs=A=>Array.from({length:2**A.length},(_,k)=>A.filter((v,j)=>(k>>j)&1));
const p='100',r='010',q='001',u='101',P=line(p,r),Q=line(q,u),L=diff(Q,[p,q,u])[0];
const Z=diff(P,[p,r]),Y=[q,u],A=[...Z,...Y];
assert(Z.length===2&&L,'frame');
const qDomains=Y.map((y,j)=>diff(union(Q,line(r,Y[1-j])),union(P,[Y[1-j]])));
// Build z near-family covectors directly, not the tabulated support labels.
const zDomains=Z.map(z=>{
 const near=hp.filter(({S})=>eq(meet(S,P),[z])&&!S.includes(q)&&!S.includes(u));
 assert(near.length===1&&eq(near[0].S,line(z,L)),'near family');return near[0].S.slice()});
const domains=[...zDomains,...qDomains],T=union(...domains);
assert(T.length===9&&domains.every(d=>d.length===4),'nine tags, four per mark');
const live=Z.map(z=>Y.map(y=>{
 const K=hp.filter(({S})=>eq(meet(S,P),[z])&&eq(meet(S,Q),[y]));
 assert(K.length===1,'matched nonzero signs');return diff(T,K[0].S)}));
const nearZ=zDomains.map((d,i)=>d.filter(v=>v!==Z[i]));
for(let i=0;i<2;i++)for(let j=0;j<2;j++){
 assert(eq(meet(live[i][j],zDomains[i]),nearZ[i]),'z live set stable');
 const current=meet(zDomains[i],line(r,Y[1-j]));
 const crossed=meet(zDomains[1-i],line(r,Y[1-j]));
 assert(current.length===1&&crossed.length===1&&current[0]!==crossed[0],'true line meet');
 assert(eq(diff(qDomains[j],live[i][j]),[Y[j],crossed[0]]),'crossed dead tags');
}
const raw=domains.map(d=>allSubs(d).filter(s=>s.length));
const survivors=[];
for(const z0 of raw[0])for(const z1 of raw[1])for(const y0 of raw[2])for(const y1 of raw[3]){
 const d=[z0,z1,y0,y1];
 let necessary=true;
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const a=meet(d[i],live[i][j]),b=meet(d[2+j],live[i][j]);
  if(a.length===0||b.length&&!eq(a,b)||a.length===d[i].length&&b.length===d[2+j].length)necessary=false;
 }
 if(necessary)survivors.push(d);
}
const vecCol=(basis,t)=>canon(seq(3).map(i=>basis.reduce((n,b,j)=>n+t[j]*(+b[i]),0)%3));
const vol3=a=>(a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])-a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])+a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0])+81)%3;
function gramGap(B,E){
 const X=seq(27).map(k=>trit(k,3)).filter(v=>v.find(x=>x!==0)===1);
 const coords=E.map(x=>X.filter(t=>vecCol(B,t)===x));
 if(coords.some(z=>z.length!==1)||!vol3(B.map(b=>[...b].map(Number))))return false;
 const rows=coords.map(z=>z[0]);const M=rows.map(([a,b,c])=>[2*a*b%3,2*a*c%3,2*b*c%3]);
 if(!vol3(M))return false; // Forces actual off-diagonal Gram entries into Z_(3).
 const feasible=[];
 for(let k=0;k<27;k++){
  const [x,y,z]=trit(k,3),G=[[1,x,y],[x,1,z],[y,z,1]];
  if(rows.every(t=>t.reduce((s,a,i)=>s+a*(t.reduce((ss,b,j)=>ss+b*G[i][j],0)),0)%3===1)){
   feasible.push(G)
  }
 }
 return feasible.length===1&&vol3(feasible[0])!==0;
}
const stats={A:[0,0,0],B:[0,0,0]};let passedMasks=0;
for(const repeated of allSubs(T).filter(s=>s.length<=2)){
 const cap=hp.every(({S})=>meet(S,union([p,r],repeated)).length<=2);
 for(const heavy of allSubs(repeated).filter(s=>!meet(s,Z).length)){
  const types=[];if(!heavy.length)types.push('A');if(cap)types.push('B');if(!types.length)continue;
  types.forEach(t=>stats[t][0]++);
  // Physical-index capacity, "Infinity" for heavies: do not upper-bound a repeated class.
  const avail=v=>heavy.includes(v)?Infinity:1+Number(repeated.includes(v))-Number(A.includes(v));
  let inMask=0;
  for(const d of survivors){
   if(d.some(D=>D.some(v=>avail(v)===0)||D.reduce((s,v)=>s+avail(v),0)<2))continue;
   inMask++;types.forEach(t=>stats[t][1]++);
   let physicalBlocked=false;
   for(let j=0;j<2;j++){
    const cols=union(d[0],d[1],d[2+j]);
    // At most three single physical basis slots support the three extra distinct marks.
    if(cols.length!==3||cols.some(v=>repeated.includes(v)||A.includes(v)))continue;
    if(gramGap(cols,[...Z,Y[j]]))physicalBlocked=true;
   }
   assert(physicalBlocked,'survivor has no physical Gram contradiction');
   types.forEach(t=>stats[t][2]++);
  }
  if(inMask)passedMasks++;
 }
}
assert(stats.A.join(',')==='46,0,0','A statistics');
assert(stats.B.join(',')==='55,10,10','B statistics');
console.log('Shared pencil: 9 tags via 13 projective hyperplanes; local mask, support, Gram-rejection counts:',stats.A.join('/'),stats.B.join('/'));
console.log('All surviving tagged support tuples force singular planar and nonsingular reduced Gram. PASS');

// Direct-sum pencil P and triangle I. Check the common annihilators, live columns,
// and exchange rigidity for every kernel pair (not an assumption that B is ternary independent).
const V4=PG(4), h4=V4.map(h=>V4.filter(x=>dot(h,x)===0));
const P4=V4.filter(s=>s.endsWith('00')), Q4=V4.filter(s=>s.startsWith('00'));
const line4=(z,v)=>V4.filter(x=>h4.filter(h=>h.includes(z)&&h.includes(v)).every(h=>h.includes(x)));
const ann=Hs=>V4.filter(x=>Hs.every(h=>h.includes(x)));
let cnt=0;
for(const l of Q4)for(const y of diff(Q4,[l]))for(const z of P4){
 const N=h4.filter(h=>eq(meet(h,P4),[z])&&eq(meet(h,Q4),[l]));
 const K=h4.filter(h=>eq(meet(h,P4),[z])&&eq(meet(h,Q4),[y]));
 assert(N.length===2&&K.length===2&&eq(ann(N),line4(z,l))&&eq(ann(K),line4(z,y)),'split annihilators');
 assert(eq(meet(line4(z,l),Q4),[l])&&eq(meet(line4(z,y),Q4),[y]),'new homogeneous triangle');
 assert(diff(line4(z,l),[z]).every(x=>K.every(h=>!h.includes(x))),'off-own always live');cnt++;
}
assert(cnt===48,'split samples');console.log('Split-pencil kernel configurations:',cnt,'PASS');
