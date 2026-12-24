// Exact witness checker for the coarse-hex two-palette obstruction.
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const C=[[0,0],[2,0],[1,3],[-1,3],[-2,0],[-1,-3],[1,-3]];
const V=[[0,-2],[1,-1],[1,1],[0,2],[-1,1],[-1,-1]];
const refl=[0,1,6,5,4,3,2];
const reps=[
 [0,1,2,-7,-7],[0,1,3,-6,-18],[0,1,4,0,-39],
 [1,0,2,7,-7],[1,0,3,-4,35],
 [1,2,3,-19,-12],[1,2,4,-19,-20],[1,2,5,-18,-21],
 [1,2,6,12,0],[1,3,4,-19,-20],[1,3,5,-19,0]
];
const rot=(a,k)=>a===0?0:1+(a-1+k)%6;
function canon(a,b,c){
 let best=Infinity;
 for(let f=0;f<2;f++)for(let k=0;k<6;k++){
  let A=rot(f?refl[a]:a,k),B=rot(f?refl[b]:b,k),D=rot(f?refl[c]:c,k);
  let v=49*A+7*Math.min(B,D)+Math.max(B,D);
  if(v<best)best=v;
 }
 return best;
}
function D2(x,y){return 3n*x*x+y*y}
function dot(x,y,u,v){return 3n*x*u+y*v}
function checkPort(a,b,i,j){
 let p=[BigInt(i),BigInt(j)];
 const [dx,dy]=[BigInt(20*(C[b][0]-C[a][0])),BigInt(20*(C[b][1]-C[a][1]))];
 let w=V.map(([x,y])=>[dx+BigInt(20*x),dy+BigInt(20*y)]);
 let minWitness=false,maxWitness=false;
 for(let l=0;l<6;l++){
  const [x,y]=w[l],[xx,yy]=w[(l+1)%6];
  let u=p[0]-x,v=p[1]-y,ex=xx-x,ey=yy-y;
  let A=D2(ex,ey),B=dot(u,v,ex,ey),D=D2(u,v);
  if(D>10000n)maxWitness=true; // squared distance > 5^2, scaled by 20^2
  if(D<6400n)minWitness=true;
  if(B>0n&&B<A && (D*A-B*B)<6400n*A)minWitness=true; // exact interior edge projection
 }
 assert(minWitness&&maxWitness,"port min/max witness");
}
let keys=new Set();
for(let [a,b,c,i,j] of reps){
 assert(Math.abs(i)<20&&Math.abs(i)+Math.abs(j)<40,"strict source");
 let key=49*a+7*b+c;assert(canon(a,b,c)===key,"noncanonical representative");
 assert(!keys.has(key),"duplicate");keys.add(key);
 checkPort(a,b,i,j);checkPort(a,c,i,j);
}
let omitted=49+4; // (1,0,4), diametral endpoint
let seen=new Set(),counts=[0,0,0];
for(let a=0;a<7;a++)for(let b=0;b<7;b++)for(let c=b+1;c<7;c++){
 if(a===b||a===c)continue;
 for(let u of [b,c]){
  let dx=BigInt(C[u][0]-C[a][0]),dy=BigInt(C[u][1]-C[a][1]);
  assert([12n,36n,48n].includes(D2(dx,dy)),"contact distance type");
 }
 let k=canon(a,b,c);seen.add(k);counts[0]++;
 const t=[a,b,c];
 const diam=t.includes(0)&&C[b][0]+C[a][0]+C[c][0]===0&&C[b][1]+C[a][1]+C[c][1]===0;
 if(k===omitted){assert(diam&&a!==0,"unexpected omitted orbit");counts[1]++}
 else{assert(keys.has(k),"missing orbit");counts[2]++}
 if(!diam)assert(k!==omitted,"non-diametral missing");
}
assert(seen.size===12&&keys.size===11&&JSON.stringify(counts)==="[105,6,99]","orbit counts");
assert(99n<100n,"sqrt(99)/50 < 1/5");
console.log("PASS",counts,"12 orbits; 11 strict certificates; 22 port witnesses");
