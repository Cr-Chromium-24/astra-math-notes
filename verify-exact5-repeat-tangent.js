"use strict";
// Exact 6-orbit capacity compiler for 4 single sectors + one repeated unavailable hue + one missing hue.
// Counts of six tangent rays, all integer. No trigonometry or solver.
const mod=x=>(x%6+6)%6;
function compositions(n,k){if(!k)return n===0?[[]]:[];let out=[];for(let x=0;x<=Math.min(3,n);x++)for(const a of compositions(n-x,k-1))out.push([x,...a]);return out;}
function assignments(ms){
 let A=Array.from({length:6},()=>[]),a=0;
 for(let h=0;h<4;h++){let m=ms[h];for(let j=a+m-3;j<=a-1;j++)A[mod(j)].push(h);a+=m;}
 const O=A.map((near,j)=>[[4],...near.flatMap(h=>A[mod(j+3)].filter(k=>k!==h).map(k=>[h,k]))]);
 const out=[],seq=[];
 function rec(j){
   if(j===6){if(seq[0].every(x=>!seq[5].includes(x)))out.push(seq.map(x=>x.slice()));return;}
   for(const o of O[j])if(j===0||o.every(x=>!seq[j-1].includes(x))){seq.push(o);rec(j+1);seq.pop();}
 }
 rec(0);return {near:A,states:out};
}
const charts=compositions(6,4),pass=[];
let states=0,badPairs=0;
for(const m of charts){
 const r=assignments(m);if(!r.states.length)continue;
 states+=r.states.length;pass.push({m:m.join(""),count:r.states.length,states:r.states});
 for(const seq of r.states)for(const pair of seq)if(pair.length===2&&Math.abs(pair[0]-pair[1])!==2)badPairs++;
}
const expect=[["0303",2],["1122",1],["1212",6],["1221",1],["2112",1],["2121",6],["2211",1],["3030",2]];
if(charts.length!==44||states!==20||badPairs!==0||JSON.stringify(pass.map(x=>[x.m,x.count]))!==JSON.stringify(expect))throw Error("unexpected replay");
if(typeof console!=="undefined")console.log(JSON.stringify({charts:charts.length,states,badPairs,pass},null,2));