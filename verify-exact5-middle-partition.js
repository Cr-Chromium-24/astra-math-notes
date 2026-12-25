"use strict";
// Exact necessary cusp-normal transitions for all nine middle angle categories, including endpoint equalities.
// Integer angular comparisons and finite cyclic palette checks; no floating-point geometry.
const mod=x=>(x%6+6)%6, M=4,H=5;
const SIGNS=[[0,0,0],[0,0,1],[1,0,1],[1,1,1],[1,1,0],[0,1,0]];
function near(a,b,alpha,closed){
 const B=[0,a,180,180+b,360],A=Array.from({length:6},()=>[]);
 for(let j=0;j<6;j++)for(let h=0;h<4;h++)for(let k=-2;k<=2;k++){
  const lo=alpha+60*j,hi=lo+180,l=B[h]+360*k,r=B[h+1]+360*k;
  if(closed?(l>=lo&&r<=hi):(l>lo&&r<hi)){A[j].push(h);break;}
 }
 return A;
}
function states(a,b,alpha){
 const A=near(a,b,alpha,false),O=A.map((list,j)=>[[M],...list.flatMap(h=>A[mod(j+3)].filter(k=>k!==h).map(k=>[h,k]))]);
 const out=[],seq=[];
 function rec(j){if(j===6){if(seq[0].every(x=>!seq[5].includes(x)))out.push(seq.map(x=>x.slice()));return;}for(const o of O[j])if(j===0||o.every(x=>!seq[j-1].includes(x))){seq.push(o);rec(j+1);seq.pop();}}
 rec(0);return out;
}
function allowed(a,b,L,R){
 const N=near(a,b,0,true), F=N.map((_,j)=>N[mod(j+3)].slice());
 for(let i=0;i<6;i++){
  const U=[...new Set([...N[i],...F[i],M])], prev=mod(i-1),next=mod(i+1);
  if(i===0||i===3){U.push(H);F[i].push(H);} // witnessed repeated hue only here, FAR to p.
  const rules=[];
  for(const h of U){
   let P=null,V=null,W=null;
   if(h!==M){
    if(N[i].includes(h)&&F[i].includes(h))throw Error("positive sector unexpectedly both signs");
    P=N[i].includes(h)?1:0;
   }
   for(const S of [L,R])if(S[i].length===2){
    if(S[i][0]===h&&P!==1)return false;
    if(S[i][1]===h&&P!==0)return false;
   }
   // Signs to previous rim center (near if our earlier and its later half-arcs overlap hue).
   if(L[i].includes(h)&&R[prev].includes(h))V=1;
   if(R[i].includes(h)&&L[prev].includes(h)){if(V===1)return false;V=0;}
   // Signs to next rim center (far if our earlier and its later half-arcs overlap hue).
   if(L[i].includes(h)&&R[next].includes(h))W=0;
   if(R[i].includes(h)&&L[next].includes(h)){if(W===0)return false;W=1;}
   rules.push([h,P,V,W]);
  }
  if([...L[i],...R[i]].some(h=>!U.includes(h)))return false;
  if(SIGNS.some(bits=>!rules.some(([h,P,V,W])=>[P,V,W].every((s,k)=>s===null||s===bits[k]))))return false;
 }
 return true;
}

const results=[];
for(const a of [60,90,120])for(const b of [60,90,120]){
 const Ls=states(a,b,-1),Rs=states(a,b,1),survivors=[],partitions=[];
 for(let i=0;i<Ls.length;i++)for(let j=0;j<Rs.length;j++)if(allowed(a,b,Ls[i],Rs[j])){
  const status=[0,3].map(k=>Number(Ls[i][k].length===2)+Number(Rs[j][k].length===2));
  survivors.push({i,j,status,L:Ls[i],R:Rs[j]});
  // Both q exactly4 after absorption require disjoint 2+2 singles at each normal.
  if(status.includes(2))continue;
  const U=[0,3].map((k,ind)=>status[ind]===0?(k===0?[2,3]:[0,1]):(Ls[i][k].length===2?Ls[i][k]:Rs[j][k]).slice().sort((x,y)=>x-y));
  if(U[0].some(x=>U[1].includes(x)))continue;
  partitions.push({i,j,status,U,L:Ls[i],R:Rs[j]});
 }
 const expected={
  "60,60":[6,6,10,0],"60,90":[6,1,1,0],"60,120":[1,1,0,0],
  "90,60":[6,1,1,0],"90,90":[6,6,19,1],"90,120":[1,6,1,0],
  "120,60":[1,1,0,0],"120,90":[1,6,1,0],"120,120":[6,6,10,0]
 }[a+","+b];
 if(JSON.stringify([Ls.length,Rs.length,survivors.length,partitions.length])!==JSON.stringify(expected))throw Error("unexpected replay");
 if(partitions.length){
  const pattern=[[4],[1,3],[2,0],[4],[3,1],[0,2]];
  if(JSON.stringify(partitions[0].L)!==JSON.stringify(pattern)||JSON.stringify(partitions[0].R)!==JSON.stringify(pattern))throw Error("unexpected surviving pattern");
 }
 results.push({a,b,left:Ls.length,right:Rs.length,survivors:survivors.length,partitions});
}
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));