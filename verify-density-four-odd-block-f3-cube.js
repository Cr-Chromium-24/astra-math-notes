// Exact finite projective F3^3 subset-sum check.
// A line's sign change translates its {0,v} sumset; arbitrary two-lists do the same.
// Therefore full coverage depends only on distinct projective lines.
// All 13 lines normalized with first nonzero coordinate 1.
"use strict";
const V=[];
for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let z=0;z<3;z++){
  const a=[x,y,z]; if(a.find(t=>t!==0)===1)V.push(a);
}
if(V.length!==13)throw Error("line count");
function plus(p,v){
  return (p%3+v[0])%3+3*((Math.floor(p/3)%3+v[1])%3)+9*((Math.floor(p/9)+v[2])%3);
}
const sums=[new Set([0])],counts=Array.from({length:14},()=>[0,0]);
for(let m=0;m<2**13;m++){
  if(m!==0){
    const bit=m&-m,j=31-Math.clz32(bit),prev=sums[m^bit],s=new Set(prev);
    for(const p of prev)s.add(plus(p,V[j]));
    sums[m]=s;
  }
  const k=m.toString(2).replace(/0/g,"").length,good=sums[m].size===27;
  counts[k][good?0:1]++;
  if(k>=8&&!good)throw Error("eight-or-more failure "+m);
}
const expected=[[0,1],[0,13],[0,78],[0,286],[0,715],[0,1287],[936,780],[1638,78],[1287,0],[715,0],[286,0],[78,0],[13,0],[1,0]];
if(JSON.stringify(counts)!==JSON.stringify(expected))throw Error("counts differ");
if(counts.reduce((s,c)=>s+c[0]+c[1],0)!==8192)throw Error("mask total");
console.log("F3^3 distinct-line subsets [full,nonfull] by size",JSON.stringify(counts),"PASS");
