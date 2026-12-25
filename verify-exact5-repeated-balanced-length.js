"use strict";
// Exact phase transition and parity compiler for the equal-width repeated exact-five balanced-length test.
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


function b3states(a,alpha){return states(a,a,alpha).filter(s=>s.filter(x=>x.length===2).length===3);}
const results=[];
for(const a of [30,60,90,120,150]){
 const events=[...new Set([0,a%60,60])].sort((x,y)=>x-y);
 const charts=events.slice(0,-1).map((x,k)=>({l:x,r:events[k+1],mid:(x+events[k+1])/2,ss:b3states(a,(x+events[k+1])/2)}));
 for(const c of charts){
   if(c.ss.length!==2||c.ss[0][0].length!==1||c.ss[1][0].length!==2)throw Error("unexpected B3 parity ordering");
   c.transitions=[];
   for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(i!==j&&allowed(a,a,c.mid,c.ss[i],c.ss[j]))c.transitions.push([i,j]);
   if(c.transitions.length)throw Error("ordinary parity flip survived");
 }
 const internal=[];
 if(charts.length===2)for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(allowed(a,a,events[1],charts[0].ss[i],charts[1].ss[j]))internal.push([i,j]);
 if(charts.length===2&&JSON.stringify(internal)!==JSON.stringify([[0,0],[1,1]]))throw Error("unexpected internal transition");
 const wrap=[];
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){
  const L=charts[charts.length-1].ss[i].map((_,k)=>charts[charts.length-1].ss[i][mod(k-1)]);
  if(allowed(a,a,0,L,charts[0].ss[j]))wrap.push([i,j]);
 }
 if(JSON.stringify(wrap)!==JSON.stringify([[0,1],[1,0]]))throw Error("unexpected wrap");
 results.push({a,events,charts:charts.map(c=>({mid:c.mid,states:c.ss,ordinaryFlips:c.transitions})),internal,wrap});
}
if(typeof console!=="undefined")console.log(JSON.stringify(results,null,2));