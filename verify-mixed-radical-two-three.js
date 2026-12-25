/* Mixed radical 2+3 exact four: finite unit menu / 27 phase pairs.
 * Coordinates are (x,b2,b3) multiplied by 114.
 * This verifies exact arithmetic for the infinite Cayley band-character proof,
 * not a standalone finite-vertex SAT certificate. */
"use strict";
const assert = (p, msg) => { if (!p) throw new Error(msg); };
const D = 114n;
const sq = x => x*x;
const norm = ([a,b,c]) => sq(a)+2n*sq(b)+3n*sq(c);
const neg = v => v.map(x=>-x);
const sub = (u,v) => u.map((x,i)=>x-v[i]);
const rot60 = ([a,b,c]) => {
  assert(b===0n,"type 3 only");
  assert((a-3n*c)%2n===0n && (a+c)%2n===0n,"integral rotated coordinates");
  return [(a-3n*c)/2n,0n,(a+c)/2n];
};
const pairs = [
  {id:"v-",p:-19n,r:-19n},
  {id:"v+",p:-19n,r:19n},
  {id:"u v-",p:41n,r:14n},
  {id:"u v+",p:-7n,r:-20n}
];
const menu=[];
for(const s of [[114n,0n,0n],[78n,0n,48n],[78n,0n,-48n]]){
  const t=rot60(s);
  menu.push(s,t,sub(s,t));
}
menu.push([-102n,36n,0n],[-102n,-36n,0n]);
for(const {p,r} of pairs){
  assert(p*p+8n*r*r===57n*57n,"scaled type 2 norm");
  menu.push([2n*p,4n*r,0n]);
}
for(const s of [...menu,...menu.map(neg)]) assert(norm(s)===D*D,"menu norm");
const mod9=x=>((x%9n)+9n)%9n;
const phase=(h,q,{p,r})=>mod9(h*p+q*r);
const good=x=>x>=3n&&x<=6n;
const all=[];
for(const h of [1n,4n,7n]) for(let q=0n;q<9n;q++) all.push({h,q});
const first=all.filter(({h,q})=>pairs.slice(0,2).every(row=>good(phase(h,q,row))));
const table=first.map(({h,q})=>[h,q,...pairs.slice(2).map(row=>phase(h,q,row))]);
const surviving=first.filter(({h,q})=>pairs.slice(2).every(row=>good(phase(h,q,row))));
assert(JSON.stringify(table.map(r=>r.map(Number)))===JSON.stringify([[1,4,7,3],[1,5,3,1],[4,0,2,8],[4,1,7,6],[4,8,6,1]]),"phase table");
assert(all.length===27&&first.length===5&&surviving.length===0,"phase exclusion");
globalThis.__mixedRadicalResult={unitMenuRepresentatives:menu.length,
    unitMenuWithNegatives:menu.length*2, testedPhasePairs:all.length,
    afterFirstTwo:first.length,table:table.map(r=>r.map(Number)),
    survivingPhasePairs:surviving.length};
if(typeof console!=="undefined")console.log(globalThis.__mixedRadicalResult);
