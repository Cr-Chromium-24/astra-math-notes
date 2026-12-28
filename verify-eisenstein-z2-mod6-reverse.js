"use strict";
// Reverse enumeration of feasible t,d phase pairs from TWO good primitive triples.
const mod=(a,n)=>((a%n)+n)%n;const assert=(x,m)=>{if(!x)throw Error(m)};
let P12=[];for(let x=0;x<12;x++)for(let y=0;y<12;y++){let z=mod(-x-y,12);if([x,y,z].every(v=>v>=2&&v<=10))P12.push([x,y])}
const code=([a,b])=>a*6+b;let feasible=new Set;
for(let v of P12)for(let u of P12){if(v.some((x,i)=>(x+u[i])%2))continue;let t=v.map((x,i)=>mod((x+u[i])/2,6)),d=v.map((x,i)=>mod((x-u[i])/2,6));feasible.add(code(t)*36+code(d));}
let P6=[];for(let x=1;x<6;x++)for(let y=1;y<6;y++)if(mod(-x-y,6))P6.push([x,y,mod(-x-y,6)]);
const add=(x,y,n)=>x.map((v,i)=>mod(v+y[i],n));
function act([a,b],[x,y,z],n){return [mod(a*x+b*y,n),mod(a*y+b*z,n)]}
let check2=0,good2=0,bad2=0;
let units3=[],zero3=[],B=[];
for(let a=0;a<6;a++)for(let b=0;b<6;b++)((a+b)%3?units3:zero3).push([a,b]);
for(let a=0;a<2;a++)for(let b=0;b<2;b++)B.push([a,b]);
let deep=[];for(let a of P6)for(let b of P6)deep.push([a,b]);
let main=units3.flatMap(A=>zero3.map(B=>[A,B])),other=zero3.flatMap(C=>units3.map(D=>[C,D]));
function parity(v){return v.flat().map(x=>x&1).join("")}
// Only one direction of exchanging the two deep axes; symmetry doubles count.
for(let t of main)for(let d of other){
 if(parity(t)===parity(d))continue;
 let ok=false;for(let [x,y] of deep){let T=add(act(t[0],x,6),act(t[1],y,6),6),D=add(act(d[0],x,6),act(d[1],y,6),6);if(feasible.has(code(T)*36+code(D))){ok=true;break}}
 check2++;if(ok)good2++;else bad2++;
}
assert(bad2===0,"different-axis");console.log(JSON.stringify({P12:P12.length,feasible:feasible.size,halfCrossCases:check2,bothCrossCases:2*check2,bad:bad2}));
let cases=0,min=Infinity;
for(let A of units3)for(let C of units3)for(let B1 of B)for(let D1 of B){
 if(!B1.some(Boolean)&&!D1.some(Boolean))continue;
 if(parity([A,B1])===parity([C,D1]))continue;
 let yes=0;for(let h of P6)for(let f of B){let g=[f[0],f[1],f[0]^f[1]],T=add(act(A,h,6),act(B1,g,2).map(x=>3*x),6),D=add(act(C,h,6),act(D1,g,2).map(x=>3*x),6);if(feasible.has(code(T)*36+code(D)))yes++;}
 assert(yes>0,"normalized failure");cases++;min=Math.min(min,yes)
}
console.log(JSON.stringify({cases,min}));
