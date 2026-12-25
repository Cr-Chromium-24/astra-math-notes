"use strict";
// Exact necessary cusp-normal transition cut for extreme exact-five repeated profiles.
// Sector-angle comparisons are small integers. The two representative angle patterns
// encode all a=b in (0,60) or (120,180) because their boundaries have the same order
// relative to the cusp-normal six tangent rays and their infinitesimal one-sided shifts.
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

const mask=a=>a.reduce((m,h)=>m|(1<<h),0),eq=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
function allowed(a,b,alpha,L,R){
 const N=near(a,b,alpha,true), F=N.map((_,j)=>N[mod(j+3)].slice());
 for(let i=0;i<6;i++){
  const U=[...new Set([...N[i],...F[i],M])], prev=mod(i-1),next=mod(i+1);
  if((alpha+60*i)%180===0){U.push(H);F[i].push(H);} // witnessed repeated hue only here, FAR to p.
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



const INF=Infinity;
function cost(a,b,at,L,R){return allowed(a,b,at,L,R)?R.reduce((s,r,i)=>s+Number(r.length===2&&!eq(r,L[i])),0):INF;}
function solve(a,b){
 const ev=[...new Set([0,a%60,b%60,60])].sort((x,y)=>x-y),cs=ev.slice(1).map((e,i)=>({mid:(e+ev[i])/2,at:e,S:states(a,b,(e+ev[i])/2)}));
 for(let i=0;i<cs.length;i++){
  const c=cs[i],wrap=i===cs.length-1,next=cs[(i+1)%cs.length];
  c.D=c.S.map((l,j)=>c.S.map((r,k)=>j===k?0:cost(a,b,c.mid,l,r)));
  for(let k=0;k<c.S.length;k++)for(let j=0;j<c.S.length;j++)for(let l=0;l<c.S.length;l++)c.D[j][l]=Math.min(c.D[j][l],c.D[j][k]+c.D[k][l]);
  c.E=c.S.map(l=>next.S.map(r=>cost(a,b,wrap?0:c.at,wrap?l.map((_,j)=>l[mod(j-1)]):l,r)));
 }
 if(cs.some(c=>!c.S.length))return INF;
 let D=cs[0].D;function mult(A,B){return A.map(r=>B[0].map((_,j)=>Math.min(...r.map((x,k)=>x+B[k][j]))))}
 for(let i=0;i<cs.length;i++){D=mult(D,cs[i].E);if(i+1<cs.length)D=mult(D,cs[i+1].D);}
 return {min:Math.min(...D.map((r,i)=>r[i])),states:cs.map(c=>c.S.length),diagonal:D.map((r,i)=>r[i]),charts:cs.map(c=>({mid:c.mid,states:c.S,ordinaryCost:c.D,eventCost:c.E}))};
}

const results=[[30,30],[150,150]].map(([a,b])=>({a,b,...solve(a,b)}));
if(results[0].min!==5||results[1].min!==5||
 JSON.stringify(results[0].states)!=="[6,2]"||JSON.stringify(results[1].states)!=="[2,6]"||
 JSON.stringify(results[0].diagonal)!=="[5,5,null,5,5,null]"||
 JSON.stringify(results[1].diagonal)!=="[5,5]")throw Error("unexpected extreme shortest path");
console.log(JSON.stringify(results,null,2));