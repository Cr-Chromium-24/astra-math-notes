// Independent exact audit. Plain Node.js; no packages.
"use strict";
const insist=q=>{if(!q)throw new Error("cross-check failed")};
const dig=(x,i)=>Math.floor(x/3**i)%3;
const encode=a=>a.reduceRight((v,c)=>3*v+c,0);
const vec=(x,d)=>Array.from({length:d},(_,i)=>dig(x,i));
const plus=(x,y,d,k=1)=>encode(vec(x,d).map((c,i)=>(c+k*dig(y,i))%3));
const times=(x,k,d)=>plus(0,x,d,k);
const dot=(x,y,d)=>vec(x,d).reduce((s,c,i)=>s+c*dig(y,i),0)%3;
const canon=(x,d)=>Math.min(x,times(x,2,d));
const all=d=>Array.from({length:3**d},(_,i)=>i);
const pts=d=>all(d).filter(x=>x>0&&x===canon(x,d));
const span=(v,d)=>{let s=new Set([0]);for(const x of v){s=new Set([...s].flatMap(y=>[y,plus(y,x,d),plus(y,x,d,2)]))}return s};
const rows=[["000111","011001","102010"],["0000111","0111000","1012012"]];
function dualClasses(){
for(let d=1;d<=3;d++){
const P=pts(d), m=P.length, N=1<<m, z=Array(N);z[0]=new Set([0]);
const vis=new Map();
for(let mask=1;mask<N;mask++){
 const lb=mask&-mask, i=Math.log2(lb);
 z[mask]=new Set([...z[mask^lb]].flatMap(y=>[plus(y,P[i],d),plus(y,P[i],d,2)]));
 if(z[mask].has(0))continue;
 const indices=P.map((_,j)=>j).filter(j=>(mask>>j)&1);
 if(indices.some(j=>!z[mask^(1<<j)].has(0)))continue;
 if(span(indices.map(j=>P[j]),d).size!==3**d)continue;
 if(!vis.has(indices.length))vis.set(indices.length,new Set());
 vis.get(indices.length).add(mask);
}
const reps=d===1?[[1]]:d===2?[P]:rows.map(r=>Array.from({length:r[0].length},(_,j)=>canon(encode(r.map(v=>+v[j])),d)));
const C=all(d).filter(x=>x!==0);const bases=[[]];
for(let k=0;k<d;k++){const b=[...bases];bases.length=0;for(const a of b){const used=span(a,d);for(const x of C)if(!used.has(x))bases.push([...a,x]);}}
const report={};
for(const rep of reps){
 const masks=new Set();for(const basis of bases){
 let mask=0;for(const t of rep){const v=canon(basis.reduce((x,b,i)=>plus(x,b,d,dig(t,i)),0),d);mask|=1<<P.indexOf(v)}masks.add(mask)}
 const truth=vis.get(rep.length);insist(!!truth&&truth.size===masks.size&&[...truth].every(m=>masks.has(m)));report[rep.length]=truth.size;
}
insist(Object.keys(report).length===vis.size);console.log("dual order, blocker counts by size",d,report);
}}
function incidence(){
 for(const rr of rows){
 const n=rr[0].length, R=rr.map(r=>encode([...r].map(Number))),K=span(R,n);
 const quotient=x=>Math.min(...[...K].flatMap(r=>{const t=plus(x,r,n);return [t,times(t,2,n)]}));
 const P=[...new Set(all(n).map(quotient))].filter(x=>x!==0);
 const mult=new Map(P.map(x=>[x,0])), sel=[];
 for(let y=0;y<n;y++){
 const near=[];
 for(let mask=0;mask<2**(n-1);mask++){
 const t=encode(Array.from({length:n},(_,j)=>j===y?0:1+((mask>>(j<y?j:j-1))&1)));
 if(R.every(r=>dot(r,t,n)===0))near.push(t);
 }
 insist(near.length>0);let line=P.filter(v=>near.every(t=>dot(t,v,n)===0));insist(line.length===4);
 insist(Array.from({length:n},(_,i)=>i).filter(i=>line.includes(quotient(3**i))).join(",")===String(y));
 for(const v of line)mult.set(v,mult.get(v)+1);sel.push(near.length);
 }
 const hist={};for(const count of mult.values())hist[count]=(hist[count]||0)+1;
 const exp=n===6?{1:6,2:3,3:4}:{0:18,1:20,4:2};insist(JSON.stringify(hist)===JSON.stringify(exp));
 console.log("primal quotient incidence",n,{nearCounts:sel,hist});
 }}
dualClasses();incidence();
