'use strict';
// Run with node (no libraries). Independent finite checks for the shell normal form.
const assert=(p,msg)=>{if(!p)throw Error(msg)};
const range=n=>Array.from({length:n},(_,i)=>i);
const mod=x=>((x%3)+3)%3;
function space(n){
  const N=3**n, pow=range(n).map(i=>3**i);
  const digits=range(N).map(i=>pow.map(p=>Math.floor(i/p)%3));
  const enc=a=>a.reduce((s,x,j)=>s+mod(x)*pow[j],0);
  const plus=(i,j)=>enc(digits[i].map((x,k)=>x+digits[j][k]));
  const minus=i=>enc(digits[i].map(x=>-x));
  const line=i=>Math.min(i,minus(i));
  const dot=(i,j)=>mod(digits[i].reduce((s,x,k)=>s+x*digits[j][k],0));
  return {n,N,digits,enc,plus,minus,line,dot};
}
const span=(vs,E)=>{
  let W=new Set([0]);for(const a of vs){const prev=[...W];for(const x of prev){W.add(E.plus(x,a));W.add(E.plus(x,E.minus(a)))}}return W
};
const rows=[['000111','011001','102010'],['0000111','0111000','1012012']];
function enumerate(q){
 const E=space(q), pts=range(E.N).filter(x=>x&&E.line(x)===x), bit=x=>1<<pts.indexOf(E.line(x));
 const mask=v=>v.reduce((s,x)=>s|bit(x),0), expected=new Set();
 if(q===1)expected.add(1);
 if(q===2)expected.add((1<<pts.length)-1);
 if(q===3){
   const ref=rows.map(R=>range(R[0].length).map(j=>R.map(s=>Number(s[j]))));
   for(let a=1;a<E.N;a++)for(let b=1;b<E.N;b++){
    if(E.line(a)===E.line(b))continue;
    const W=span([a,b],E);
    for(let c=1;c<E.N;c++)if(!W.has(c)){
      const image=([x,y,z])=>E.enc(range(3).map(k=>x*E.digits[a][k]+y*E.digits[b][k]+z*E.digits[c][k]));
      for(const t of ref)expected.add(mask(t.map(image)));
    }
   }
 }
 const N=1<<pts.length, sets=[[0]], hit=new Set(), counts={};
 for(let M=1;M<N;M++){
   const e=M&-M, j=Math.log2(e), v=pts[j], neg=E.minus(v);
   const s=new Set();for(const u of sets[M^e]){s.add(E.plus(u,v));s.add(E.plus(u,neg))}sets[M]=[...s];
   if(s.has(0))continue;
   const js=range(pts.length).filter(k=>M&(1<<k));
   if(!js.every(k=>sets[M^(1<<k)].includes(0)))continue;
   if(span(js.map(k=>pts[k]),E).size!==E.N)continue;
   hit.add(M);const n=js.length;counts[n]=(counts[n]||0)+1;
 }
 assert(hit.size===expected.size&&[...expected].every(M=>hit.has(M)),'classification');
 return counts;
}
function incidences(R){
 const n=R[0].length,E=space(n),K=[...span(R.map(s=>E.enc([...s].map(Number))),E)];
 assert(K.length===27,'relation rank');
 const Krep=a=>{let lo=E.N;for(const k of K)lo=Math.min(lo,E.plus(a,k));return lo};
 const rep=range(E.N).map(Krep),proj=a=>Math.min(rep[a],rep[E.minus(a)]);
 const P=range(E.N).filter(a=>a&&proj(a)===a);
 const marks=range(n).map(i=>3**i),hist=new Map(P.map(a=>[a,0]));
 const dual=range(E.N).filter(f=>R.every(s=>E.dot(f,E.enc([...s].map(Number)))===0));
 const nearCounts=[];
 for(let i=0;i<n;i++){
   const near=dual.filter(f=>E.digits[f].every((x,j)=>(x===0)===(i===j)));
   const support=P.filter(x=>near.every(f=>!E.dot(f,x)));
   assert(support.length===4&&marks.filter(m=>support.includes(proj(m))).length===1,'support line');
   nearCounts.push(near.length);for(const x of support)hist.set(x,1+hist.get(x));
 }
 const counts={};for(const x of hist.values())counts[x]=(counts[x]||0)+1;
 assert(JSON.stringify(counts)===JSON.stringify(n===6?{1:6,2:3,3:4}:{0:18,1:20,4:2}),'incidence histogram');
 return {n,nearCounts,pointMultiplicities:counts};
}
const results={blockerOrbitSizes:[1,2,3].map(enumerate),incidences:rows.map(incidences)};
console.log(JSON.stringify(results));
