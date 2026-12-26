"use strict";
function assert(q,m){if(!q)throw Error(m)}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a}
function prim(a){let d=a.reduce(gcd,0);if(!d)return null;let v=a.map(x=>x/d);if(v.find(x=>x)!==undefined&&v.find(x=>x)<0)v=v.map(x=>-x);return v}
function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0)}
const T=[];for(let a of [-2,2])for(let b of [-2,2])T.push([a,b,0,1]);
for(let a of [-2,2])T.push([a,0,0,-1],[0,a,0,-1]);
for(let a of [-1,1])for(let b of [-1,1])for(let c of [-1,1])T.push([a,b,c,-a*b]);
const V=T.map(x=>x.slice(0,3));
assert(V.length===16&&new Set(V.map(v=>v.join())).size===16,"16 distinct monomials");
let M=new Map;for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let d=prim(V[i].map((x,k)=>x-V[j][k]));assert(d,"difference");M.set(d.join(),d)}
let D=[...M.values()];assert(D.length===29,"difference census");
assert(D.every(d=>d.every(x=>Math.abs(x)<=4)),"difference bound");
let rank1=[];for(let d of D){let f=new Map;for(let t of V){let s=cross(t,d).join();f.set(s,(f.get(s)||0)+1)}if(![...f.values()].includes(1))rank1.push(d.join())}
assert(rank1.sort().join(";")==="0,1,0;1,0,0","rank1 only one zero self");
let C=new Map;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++){let raw=cross(D[i],D[j]);assert(raw.every(x=>Math.abs(x)<=32),"cross bound");let v=prim(raw);if(v&&v[0]&&v[1])C.set(v.join(),v)}
assert(C.size===106,"rank2 primitive census");let good=[];
for(let v of C.values()){let f=new Map;for(let t of V){let w=dot(t,v);f.set(w,(f.get(w)||0)+1)}if(![...f.values()].includes(1))good.push(v)}
let cls=[...new Set(good.map(([a,b,c])=>[Math.min(Math.abs(a),Math.abs(b)),Math.max(Math.abs(a),Math.abs(b)),Math.abs(c)].join()))].sort();
assert(good.length===12&&cls.join(";")==="1,1,2;1,2,3","integer rank2 patterns");
const prime=p=>{if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true};
function goodMod(p,m,n,k){let A=Array(p).fill(0);for(let t of V){let z=dot(t,[m,n,k]);A[(z%p+p)%p]++}return!A.includes(1)}
let panels=[],checks=0;for(let p=11;p<=384;p++)if(prime(p)){let G=[];for(let n=1;n<=(p-1)/2;n++)for(let k=0;k<=(p-1)/2;k++){checks++;if(goodMod(p,1,n,k))G.push([n,k].join())}
let W=[[1,2],[2,3],[(p-1)/2,(p-3)/2]].map(v=>v.join()).sort();assert(G.sort().join(";")===W.join(";"),"finite prime "+p);panels.push(p)}
for(let p of [5,7]){let G=[];for(let k=0;k<=(p-1)/2;k++)if(goodMod(p,1,1,k))G.push(k);assert(G.join()==="1,2","same-class possible cross "+p)}
function cluster(p,m,n,k,w){return T.filter(t=>(dot(t.slice(0,3),[m,n,k])%p+p)%p===w).map(t=>t.join()).sort().join(";")}
function expect(p,m,n,k,w,L){assert(cluster(p,m,n,k,w)===L.map(t=>t.join()).sort().join(";"),"cluster "+[p,m,n,k,w])}
for(let p of [5,7])expect(p,1,1,1,0,[[-2,2,0,1],[2,-2,0,1]]);
expect(5,1,1,1,2,[[2,0,0,-1],[0,2,0,-1],[-1,-1,-1,-1]]);
expect(5,1,1,1,3,[[-2,0,0,-1],[0,-2,0,-1],[1,1,1,-1]]);
expect(7,1,1,1,2,[[2,0,0,-1],[0,2,0,-1]]);
// Extreme additive cluster check over literal integer weights; no collision modulo p≥11 (all weights even, span≤12).
for(let n of [1,2]){let k=1+n,w=2+2*n;let E=T.filter(t=>dot(t.slice(0,3),[1,n,k])===w);assert(E.map(x=>x.join()).sort().join(";")===[[2,2,0,1],[1,1,1,-1]].map(x=>x.join()).sort().join(";"),"extreme additive cluster")}
console.log(JSON.stringify({pass:true,monomials:T.length,directions:D.length,rank1,rank2Candidates:C.size,integerGood:good.length,classes:cls,finitePrimePanels:panels.length,finiteChecks:checks,largestPrime:panels.at(-1)}));
