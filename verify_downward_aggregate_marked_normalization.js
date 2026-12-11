#!/usr/bin/env node
"use strict";
// Usage: node verify_downward_aggregate_marked_normalization.js verify_universal_profile_preserving_dense_open.py
// Reads only DATA from the already independently verified upstream catalogue.
// Checks the refined exact physical-sweep rows, not catalogue completeness.
const assert=require("node:assert/strict");
const fs=require("node:fs");
const file=fs.readFileSync(process.argv[2] || "verify_universal_profile_preserving_dense_open.py","utf8");
const left=file.indexOf("DATA = ["), right=file.indexOf("\n]",left);
assert(left>=0 && right>left);
const DATA=JSON.parse(file.slice(left+7,right+2).replace(/,\s*\]/g,"]"));
const V=[..."123456"], P=[], T=[];
for(const x of V)for(const y of V)if(x<y){P.push(x+y);for(const z of V)if(y<z)T.push(x+y+z);}
const A="123", B="456";
const edge=(x,y)=>x<y?x+y:y+x;
const intersection=(x,y)=>new Set([...x].filter(z=>y.has(z)));
const difference=(x,y)=>new Set([...x].filter(z=>!y.has(z)));
const bit=x=>1<<(Number(x)-1);
const bip=X=>Array.from({length:64},(_,s)=>s).some(s=>[...X].every(([x,y])=>Boolean(s&bit(x))!==Boolean(s&bit(y))));
const patches=new Map([
 [245743,["64:12,315","64:3145,1234"]],
 [520157,["54:4126,123,216","54:4126,2136,1234"]],
]);
assert.equal(DATA.length,79);
function verify(patched){
 let absorption=0, sweeps=0, failures=[],seen=new Set();
 for(const [mask,n,k,o,nulls,rules] of DATA){
  assert(!seen.has(mask));seen.add(mask);
  const M=T.filter((_,i)=>(mask>>i)&1);
  const L=Object.fromEntries(V.map(x=>[x,new Set(M.filter(t=>t.includes(x)).map(t=>t.replace(x,"")))]));
  const U=Object.fromEntries(V.map(x=>[x,new Set(V.filter(y=>x===y||!bip(intersection(L[x],L[y]))))]));
  const N=(b,y)=>new Set([...L[b]].filter(t=>t.includes(y)).map(t=>t.replace(y,"")));
  const used=new Set();
  for(const tok of nulls.split(" ").filter(Boolean)){
   const [ba,order]=tok.split(":"),[b,a]=ba;
   assert.equal([...order].sort().join(""),"123456");
   assert(!used.has(edge(a,b)));used.add(edge(a,b));
  }
  const actual=rules.split(" ").filter(Boolean);
  if(patched && patches.has(mask)){
   const [oldTok,newTok]=patches.get(mask),i=actual.indexOf(oldTok);
   assert(i>=0);actual[i]=newTok;
  }
  for(const tok of actual){
   absorption++;
   const [ba,seq]=tok.split(":"),[b,a]=ba;
   assert(b>a && (!B.includes(a)||B.includes(b)));
   assert(!used.has(edge(a,b)));used.add(edge(a,b));
   const proj=Q=>Object.fromEntries([...L[b]].map(t=>{
    const [x,y]=t,S=[];
    for(const d of intersection(Q[x],N(b,y)))for(const e of intersection(Q[y],N(b,x)))
     if(L[a].has(edge(d,e)))S.push([d,e]);
    return [t,S];
   }).filter(([_,S])=>S.length));
   let K=proj(U), R=new Set(Object.keys(K)),prev="",exhausted=new Set(),Ua=U;
   const steps=seq==="-"?[]:seq.split(",");
   assert(steps.length<=3);
   for(const step of steps){
    sweeps++;
    const [x,...C]=step, D=new Set(C),raw=new Set();
    assert(x!==b && D.size===C.length && C.length>0 && C.every(d=>d!==x&&d!==b&&U[x].has(d)));
    if(A.includes(x))assert(!C.some((d,i)=>B.includes(d)&&C.slice(i+1).some(e=>A.includes(e))));
    for(const t of R){
     if(!t.includes(x)){raw.add(t);continue;}
     const y=t.replace(x,""),pi=new Set(K[t].map(w=>w[t.indexOf(x)]));
     const skip=[...pi].some(z=>!D.has(z));
     if(skip||(A.includes(x)&&prev===y&&[...pi].every(z=>B.includes(z))))raw.add(t);
     for(const [i,d] of C.entries())if(Ua[x].has(d)&&N(b,y).has(d)&&(skip||C.slice(i).some(k=>pi.has(k))))raw.add(edge(d,y));
    }
    exhausted=prev===x?new Set([...exhausted,...D]):D;
    prev=x;Ua={...U,[x]:difference(U[x],exhausted)};K=proj(Ua);
    R=new Set([...raw].filter(t=>t in K));
   }
   const bad=[...difference(R,L[a])].sort();
   if(bad.length)failures.push([mask,tok,bad]);
  }
  assert.deepEqual([...used].sort(),P);
 }
 assert.equal(absorption,502);
 assert.equal(sweeps,622);
 return failures;
}
assert.deepEqual(verify(false),[[245743,"64:12,315",["13"]],[520157,"54:4126,123,216",["12"]]]);
assert.deepEqual(verify(true),[]);
console.log("79 marked rows pass: 502 absorptions, 622 sweeps, two changed schedules; original directed-null rows unchanged.");
