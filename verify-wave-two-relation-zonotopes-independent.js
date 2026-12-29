// Independent exact Cold1 recheck: finite 4-vector classification and
// covering by successive convex polygon subtraction. No slab sweep.
"use strict";
const M=Math.abs,det=(a,b)=>a[0]*b[1]-a[1]*b[0];
const assert=(v,s)=>{if(!v)throw Error(s)};
const types=[
 [[1,0],[0,1],[1,-1],[1,1]],
 [[1,0],[0,1],[1,-1],[1,2]],
 [[1,0],[0,1],[1,-2],[2,-2]]
];
const norm=v=>v[0]<0||(v[0]===0&&v[1]<0)?[-v[0],-v[1]]:v;
function key(C){return C.map(v=>norm(v).join(",")).sort().join(";")}
function orbit(C){
 let all=new Set;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(i!==j&&M(det(C[i],C[j]))===1){
  for(let si of [-1,1])for(let sj of [-1,1]){
   let a=C[i].map(x=>si*x),b=C[j].map(x=>sj*x),d=det(a,b);
   all.add(key(C.map(v=>[det(v,b)/d,det(a,v)/d])));
  }
 }
 return all;
}
const orbs=types.map(orbit),cnt=[0,0,0,0],classCounts=[0,0,0];
for(let x=1;x<=5;x++)for(let z=1;z<=5;z++)for(let y=-5;y<=5;y++)for(let w=-5;w<=5;w++){
 if(!y||!w)continue;cnt[0]++;
 let C=[[1,0],[0,1],[x,y],[z,w]],dd=[];
 for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)dd.push(M(det(C[i],C[j])));
 if(dd.some(v=>v===0))continue;cnt[1]++;
 const area=dd.reduce((a,b)=>a+b,0);if(area>10)continue;cnt[2]++;
 // Only rows of l1<=4 can give width<=4.
 let width=Infinity;
 for(let p=-4;p<=4;p++)for(let q=-4;q<=4;q++)if(p||q){if(M(p)+M(q)>4)continue;
  width=Math.min(width,C.reduce((s,[u,v])=>s+M(p*u+q*v),0))
 }
 assert(width>=3,"four nonparallel width>=3");
 if(width>4||(width===4&&area>8))continue;cnt[3]++;
 let k=key(C),classes=orbs.map(O=>O.has(k));
 assert(classes.filter(Boolean).length===1,"incomplete or overlapping types "+k);
 classCounts[classes.findIndex(Boolean)]++;
}
assert(cnt.join(",")==="2500,2402,62,50","classification count "+cnt);
assert(classCounts.every(v=>v>0),"unused type");
// exact reduced rational arithmetic
const abs=n=>n<0n?-n:n;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function Q(n,d=1){n=BigInt(n);d=BigInt(d);assert(d!==0n,"zero denominator");if(d<0n){n=-n;d=-d};let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const sig=a=>a[0]<0n?-1:a[0]>0n?1:0;
function lineValue(x,l){return sub(add(mul(Q(l[0]),x[0]),mul(Q(l[1]),x[1])),Q(l[2]))}
function eq(a,b){return a[0][0]===b[0][0]&&a[0][1]===b[0][1]&&a[1][0]===b[1][0]&&a[1][1]===b[1][1]}
function clip(poly,line,side){ // side=+1 means >=0, -1 means <=0
 if(poly.length===0)return [];
 let pts=[];
 for(let i=0;i<poly.length;i++){
  let a=poly[i],b=poly[(i+1)%poly.length],A=lineValue(a,line),B=lineValue(b,line),insideA=side*sig(A)>=0;
  if(insideA)pts.push(a);
  if(sig(A)*sig(B)<0){let t=div(A,sub(A,B));pts.push(a.map((x,j)=>add(x,mul(t,sub(b[j],x)))))}
 }
 let unique=[];for(let v of pts)if(!unique.length||!eq(unique[unique.length-1],v))unique.push(v);
 if(unique.length>1&&eq(unique[0],unique[unique.length-1]))unique.pop();
 return unique;
}
function area2(P){
 let s=Q(0);for(let i=0;i<P.length;i++){let a=P[i],b=P[(i+1)%P.length];s=add(s,sub(mul(a[0],b[1]),mul(a[1],b[0])))}
 return [abs(s[0]),s[1]];
}
// Area-positive residual outside a finite union of CLOSED convex polygons.
// Sequentially partition every convex residual piece by each polygon halfplane.
// Boundaries duplicated but measure zero. At end, if no positive-area residual,
// closed union covers the entire closed square (relative-open complement would
// contain positive planar area, even if centered on square boundary).
function cover(C){
 let tile=[[0,0],[72,0],[72,72],[0,72]].map(pt=>pt.map(x=>Q(x)));
 let box=[0,1].map(k=>17*C.reduce((s,v)=>s+M(v[k]),0)),translations=[];
 for(let i=Math.ceil(-box[0]/72);i<=Math.floor((72+box[0])/72);i++)
  for(let j=Math.ceil(-box[1]/72);j<=Math.floor((72+box[1])/72);j++)translations.push([i,j]);
 let residual=[tile],counts=[],removedArea2=[];
 for(let [i,j] of translations){
  let lines=[];
  for(let [x,y] of C){
   let n=[-y,x],rhs=17*C.reduce((s,v)=>s+M(n[0]*v[0]+n[1]*v[1]),0);
   for(let sign of [-1,1]){
    let a=sign*n[0],b=sign*n[1];lines.push([a,b,rhs+72*(a*i+b*j)])
   }
  }
  let next=[],removed=Q(0);
  for(let P of residual){
   let orig=area2(P),sum=Q(0);
   for(let l of lines){
    let out=clip(P,l,+1);P=clip(P,l,-1);
    let o=area2(out);if(sig(o)>0)next.push(out);sum=add(sum,o);
    if(sig(area2(P))===0){P=[];break}
   }
   let rem=area2(P);removed=add(removed,rem);
   assert(sig(sub(orig,add(sum,rem)))===0,"partition area mismatch");
  }
  residual=next;counts.push(residual.length);removedArea2.push(removed.map(String).join("/"))
 }
 assert(residual.length===0,"positive area residual");
 return {translations:translations.length,residualPieceCounts:counts,removedArea2};
}
const res=[cover(types[1]),cover(types[2])];
// All four horizontal parities of analytic exceptional octagon have
// first three universally good; first vertical always good and second or third.
// Exact bound margins at a=17/36: 3a-1>0,4a-3/2>0,2/3-1/2>0.
assert(3*17>36&&8*17>3*36&&4>3,"octagon margins");
return {counts:cnt,classCounts,coverage:res,result:"PASS"};
