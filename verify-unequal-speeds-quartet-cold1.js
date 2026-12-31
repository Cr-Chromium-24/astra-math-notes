// Endpoint-only independent test of the geometric alternative, using integer arithmetic.
// For A_i/Q and any phase boundary of slot m choose
// t = ((s+3 k)Q - 3 A_m)/(3Q h_m), s=1 or 2 and 0<=k<h_m.
// These are all boundary times mod 1. All phases then share the unreduced denominator d.
'use strict';
const mod=(x,d)=>((x%d)+d)%d;
function classify(H,A,Q){
 for(let m=0;m<4;m++)for(let k=0;k<H[m];k++)for(let s=1;s<=2;s++){
  const N=(s+3*k)*Q-3*A[m],D=3*Q*H[m];let v=[];
  for(let i=0;i<4;i++){let x=mod(3*H[m]*A[i]+H[i]*N,D);if(3*x>=D&&3*x<=2*D)continue;
    v.push([H[i],3*x<D?x:x-D]);
  }
  if(v.length<=1)return 'triple';
  if(v.length===2 && v[0][0]*v[1][1]!==v[1][0]*v[0][1])return 'det';
 }return null;
}
function run(Q,cap,fix){
 let count={triple:0,det:0},types={};
 for(let a=1;a<=cap;a++)for(let b=a;b<=cap;b++)for(let c=b;c<=cap;c++)for(let d=c;d<=cap;d++){if(a===d)continue;
  let H=[a,b,c,d];let mult=Object.values(H.reduce((t,h)=>(t[h]=(t[h]||0)+1,t),{})).sort().join(',');
  for(let w=0;w<(fix?1:Q);w++) for(let x=0;x<Q;x++)for(let y=0;y<Q;y++)for(let z=0;z<Q;z++){
   let A=[w,x,y,z],code=classify(H,A,Q);if(!code)throw Error('miss: H='+H+' A='+A+' Q='+Q);
   count[code]++;types[mult]=(types[mult]||0)+1;
  }
 }return {Q,cap,fix,count,types};
}
let output=[run(6,6,false),run(11,9,true)];
// All-equal negative control: two coincident pairs with half-turn separation.
if(classify([1,1,1,1],[0,0,1,1],2)!==null)throw Error("control passed unexpectedly");
console.log(JSON.stringify(output));
