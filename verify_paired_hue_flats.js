"use strict";
// No packages or nonstandard arithmetic. Abstract fixtures, not plane embeddings.
const ok=(b,msg)=>{if(!b)throw Error(msg||"assertion failed")};
const ids=n=>Array.from({length:n},(_,i)=>i), pop=n=>n?1+pop(n&(n-1)):0;
const one=H=>({N:[H],B:[]}), two=[one([0,1,2,3,4,5]),one([0,1,2,3,6,5])];
const m={N:[[2,3,4,5],[6,3,4,5],[3,4,5],[0,1,3,4,5]],B:[[0,1,2],[2,3]]};
const five={N:Array.from({length:5},(_,v)=>v%2?[6,3,4,5]:[2,3,4,5]),B:[[0,1,2,3,4]]};
const size=B=>B.length===2?1:2;
function solve(C,r){
 let z=C.B.map(()=>null);r=r.slice();
 while(z.includes(null)){
  let v=r.findIndex((_,v)=>C.B.filter((bs,i)=>z[i]===null&&bs.includes(v)).length===1);
  ok(v>=0,"fixture not a block tree");
  let i=C.B.findIndex((bs,i)=>z[i]===null&&bs.includes(v));z[i]=r[v];
  for(const w of C.B[i])r[w]-=z[i];
 }
 return r.some(x=>x!==0)?null:z;
}
function ext(C,a){ // Independent direct list-coloring recursion
 const L=C.N.length, g=Array.from({length:L},()=>[]), col=Array(L).fill(-1);
 for(const bs of C.B)for(let i=0;i<(bs.length===2?1:bs.length);i++){
  let u=bs[i],v=bs[(i+1)%bs.length];g[u].push(v);g[v].push(u);}
 function dfs(v){if(v===L)return true;
  for(let j=0;j<6;j++)if(!C.N[v].some(x=>a[x]===j)&&!g[v].some(x=>col[x]===j)){
   col[v]=j;if(dfs(v+1))return true;col[v]=-1;}return false;
 }return dfs(0);
}
function split(group,E){const h=group.length,p=Array(h).fill(-1),d=Array(h).fill(-1);let b=0;
 for(const start of ids(h))if(p[start]<0){let stack=[start];p[start]=0;d[start]=b++;
  while(stack.length){let x=stack.pop();for(const [u,v] of E){let y=u===x?v:v===x?u:-1;
   if(y<0||group[x]!==group[y])continue;
   if(p[y]<0){p[y]=p[x]^1;d[y]=d[x];stack.push(y)}else if(p[y]===p[x])return null;}}}
 return {p,d,b};
}
function flat(C,group,{p,d,b}){
 let vertices=b, equations=[];
 for(const j of [0,1,2]){
  let k=solve(C,C.N.map(ns=>2-ns.filter(x=>group[x]===j).length));
  if(!k||k.some((v,i)=>v<0||v>Math.min(2,size(C.B[i]))))return null;
  let varId=k.map(q=>q===1?vertices++:-1);
  for(const v of ids(C.N.length)){
   let slots=C.N[v].filter(x=>group[x]===j).map(x=>[d[x],p[x]]), dbl=false;
   C.B.forEach((bs,i)=>{if(!bs.includes(v))return;if(k[i]===2)dbl=true;if(k[i]===1)slots.push([varId[i],0]);});
   if(dbl){ok(!slots.length);continue}ok(slots.length===2);let [[a,x],[b1,y]]=slots;
   equations.push([a,b1,1^x^y]);
  }
 }
 let signs=Array(vertices).fill(-1), flat=[];
 for(const s of ids(vertices))if(signs[s]<0){let stack=[s];signs[s]=0;let f=[];
  while(stack.length){let x=stack.pop();if(x<b)f.push(x);
   for(const [u,v,t] of equations){let y=u===x?v:v===x?u:-1;if(y<0)continue;
    if(signs[y]<0){signs[y]=signs[x]^t;stack.push(y)}else if((signs[x]^signs[y])!==t)return null;}}
  for(const x of f.slice(1))flat.push([f[0],x,signs[f[0]]^signs[x]]);
 }return flat;
}
function zetaCount(h,E,Cs){
 let n=1<<h, total=0n;const szMask=ids(n).map(pop);
 for(const S of ids(1<<Cs.length)){
  let F=ids(n).map(X=>{
   let poly=Array(h+1).fill(0n);
   let good=!E.some(([u,v])=>((X>>u)&1)&&((X>>v)&1))&&Cs.every((C,j)=>{
    if(!((S>>j)&1))return true;let z=solve(C,C.N.map(ns=>1-ns.reduce((s,x)=>s+((X>>x)&1),0)));
    return z&&z.every(v=>v>=0);
   });
   if(good)poly[szMask[X]]=1n;return poly;
  });
  for(let j=0;j<h;j++)for(const U of ids(n))if((U>>j)&1)for(let k=0;k<=h;k++)F[U][k]+=F[U^(1<<j)][k];
  for(const U of ids(n)){
   let poly=Array(h+1).fill(0n);poly[0]=1n;
   for(let i=0;i<6;i++){let pp=Array(h+1).fill(0n);for(let k=0;k<=h;k++)for(let l=0;k+l<=h;l++)pp[k+l]+=poly[k]*F[U][l];poly=pp;}
   total+=((pop(S)+h-pop(U))%2?-1n:1n)*poly[h];
  }
 }return total;
}
function brute(h,E,Cs){
 const a=Array(h).fill(-1);let total=0n;
 function f(v,used,mul){if(v===h){if(Cs.every(C=>ext(C,a)))total+=mul;return;}
  for(let j=0;j<Math.min(used+1,6);j++){
   if(E.some(([x,y])=>x===v?a[y]===j:y===v?a[x]===j:false))continue;
   a[v]=j;f(v+1,Math.max(j+1,used),j===used?mul*BigInt(6-used):mul);a[v]=-1;
  }
 }f(0,0,1n);return total;
}
let cases=0,counts=[];
for(const [E,Cs] of [[[[0,1],[2,3],[4,6]],two],[[[0,1],[2,3],[4,5]],[m]],[[[0,1],[2,3],[4,5]],[m,five]],[[[0,1],[2,3]],[]]]){
 const h=7,x=brute(h,E,Cs);ok(x===zetaCount(h,E,Cs),'count');counts.push(String(x));
 const samples=[ [0,0,1,1,2,2,(Cs===two?2:1)],...ids(73).map(i=>ids(h).map(j=>Math.floor(((i*491+107)%2187)/3**j)%3)) ];
 for (const g of samples){
  const sp=split(g,E);if(!sp)continue;const Fs=Cs.map(C=>flat(C,g,sp));let sizes=Fs.map(()=>0),coverage=0;
  for(const t of ids(1<<sp.b)){
   const a=g.map((j,x)=>2*j+(sp.p[x]^((t>>sp.d[x])&1)));
   let covered=false;
   for(const j of ids(Cs.length)){const val=Fs[j]!==null&&Fs[j].every(([u,v,q])=>(((t>>u)^(t>>v))&1)===q);
    ok(val===!ext(Cs[j],a),'flat mismatch');if(val){covered=true;sizes[j]++}cases++;
   }if(covered)coverage++;
  }
  if(Cs===two&&g===samples[0]){
   ok(coverage===(1<<sp.b)&&Fs.every(F=>F&&F.length===1));
   ok(Fs[0][0].slice(0,2).sort().join()===Fs[1][0].slice(0,2).sort().join());
   ok(Fs[0][0][2]!==Fs[1][0][2]);
  }
 }
}
console.log("PASS: "+cases+" direct list-extension comparisons, opposite parity cover, ranked zeta counts agree: "+counts.join(", "));
