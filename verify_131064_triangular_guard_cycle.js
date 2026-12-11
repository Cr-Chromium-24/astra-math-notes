#!/usr/bin/env node
"use strict";

const hues=[
 [[-1,1],[1,0],[0,-1],[1,2],[3,2],[2,4],[4,3],[0,4],[-2,6],[-3,5],[-4,7],[-1,3]],
 [[0,1],[2,1],[2,3],[0,5],[-2,5],[-2,3]],
 [[-1,0],[1,-1],[0,2],[2,0],[1,3],[3,1],[3,4],[4,2],[1,5],[-1,6],[-1,4],[-3,7],[-4,6],[-3,4],[-2,2]],
 [],[],
 [[0,0],[1,1],[2,2],[3,3],[1,4],[-1,5],[-3,6],[-2,4],[-1,2]]
];
const keys=p=>p.join(",");
const P=hues.flatMap((X,j)=>X.map(p=>[p,j+1]));
const c=new Map(P.map(([p,h])=>[keys(p),h]));
const Q=([a,b],[d,e])=>(a-d)**2+(a-d)*(b-e)+(b-e)**2;
const assert=p=>{if(!p)throw Error("rail certificate");};
const pal=X=>X.slice().sort().join("");
const M=new Set("126 134 135 136 145 146 156 234 235 236 245 246 256 345".split(" "));
assert(c.size===42);
let e=0,t=0;
for(const [i,[p,h]] of P.entries())for(let j=i+1;j<P.length;j++){
 const [q,g]=P[j],v=Q(p,q);
 assert(v!==3||h!==2||g!==2);
 if(v!==1)continue;e++;assert(h!==g);
 for(let k=j+1;k<P.length;k++){const [r,f]=P[k];if(Q(p,r)===1&&Q(q,r)===1){t++;assert(M.has(pal([h,g,f])));}}
}
assert(e===96&&t===54);
const U=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const add=(p,q)=>[p[0]+q[0],p[1]+q[1]];
const centers=hues[5];
for(let j=0;j<9;j++){
 const x=centers[j],P=U.map(u=>add(x,u));
 assert(P.every(p=>c.has(keys(p))));
 const expect=[(j+8)%9,(j+1)%9].sort((a,b)=>a-b), got=[];
 let e=0;
 for(let i=0;i<6;i++){
  const a=P[i],b=P[(i+1)%6];
  if(pal([c.get(keys(a)),c.get(keys(b))])!=="12")continue;
  e++;
  const y=add(add(a,b),[-x[0],-x[1]]); // the reflected equilateral apex
  got.push(centers.findIndex(v=>keys(v)===keys(y)));
 }
 assert(e===2&&got.sort((a,b)=>a-b).join()===expect.join());
}
console.log("42 sites, 96 true edges, 54 allowed triangles; nine activated hue-6 centers and no hue-2 mono at distance sqrt3.");
