"use strict";
// Exact necessary cusp-normal transition cut for extreme exact-five repeated profiles.
// Sector-angle comparisons are small integers. The two representative angle patterns
// encode all a=b in (0,60) or (120,180) because their boundaries have the same order
// relative to the cusp-normal six tangent rays and their infinitesimal one-sided shifts.
const mod=x=>(x%6+6)%6, M=4,H=5;
const SIGNS=[[0,0,0],[0,0,1],[1,0,1],[1,1,1],[1,1,0],[0,1,0]];
function near(a,alpha,closed){
 const B=[0,a,180,180+a,360],A=Array.from({length:6},()=>[]);
 for(let j=0;j<6;j++)for(let h=0;h<4;h++)for(let k=-2;k<=2;k++){
  const lo=alpha+60*j,hi=lo+180,l=B[h]+360*k,r=B[h+1]+360*k;
  if(closed?(l>=lo&&r<=hi):(l>lo&&r<hi)){A[j].push(h);break;}
 }
 return A;
}
function states(a,alpha){
 const A=near(a,alpha,false),O=A.map((list,j)=>[[M],...list.flatMap(h=>A[mod(j+3)].filter(k=>k!==h).map(k=>[h,k]))]);
 const out=[],seq=[];
 function rec(j){if(j===6){if(seq[0].every(x=>!seq[5].includes(x)))out.push(seq.map(x=>x.slice()));return;}for(const o of O[j])if(j===0||o.every(x=>!seq[j-1].includes(x))){seq.push(o);rec(j+1);seq.pop();}}
 rec(0);return out;
}
function allowed(a,L,R){
 const N=near(a,0,true), F=N.map((_,j)=>N[mod(j+3)].slice());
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
for(const a of [30,150]){
 const Ls=states(a,-1),Rs=states(a,1),survivors=[];
 for(let i=0;i<Ls.length;i++)for(let j=0;j<Rs.length;j++)if(allowed(a,Ls[i],Rs[j])){
  const status=[0,3].map(k=>Number(Ls[i][k].length===2)+Number(Rs[j][k].length===2));
  if(!status.includes(2))throw Error("survivor with no B/B cusp witness");
  survivors.push({i,j,status,L:Ls[i],R:Rs[j]});
 }
 if(Ls.length*Rs.length!==12||survivors.length!==4)throw Error("unexpected count");
 results.push({representative:a,left:Ls.length,right:Rs.length,survivors});
}
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));