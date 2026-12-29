// Exact fixed rational-menu decision of the corrected common-cap skew scalar
// criterion. Arbitrary actual list length, given actual signs; no sampling.
// All integers including heights, event samples, radical comparisons BigInt.
"use strict";
function cmpInt(a,b){return a<b?-1:a>b?1:0}
function cmpRadSum(A,B,C,D){
 // sign(sqrt(A)+sqrt(B)-sqrt(C)-sqrt(D)).
 // Square nonnegative sums, reduce to K+2sqrt(U)-2sqrt(V).
 const K=A+B-C-D,U=A*B,V=C*D;
 function sgn(k,u,v){
  if(k<0n)return -sgn(-k,v,u);
  if(k===0n)return cmpInt(u,v);
  // k>0: sign(k+2sqrt(u)-2sqrt(v)) equals sign of
  // k^2+4u-4v+4k sqrt(u).
  const T=4n*v-4n*u-k*k;
  if(T<0n)return 1;
  if(T===0n)return u===0n?0:1;
  return cmpInt(16n*k*k*u,T*T);
 }
 return sgn(K,U,V);
}
function decideMenu(H,heights,signs,Bmax){
 H=BigInt(H);heights=heights.map(BigInt);Bmax=BigInt(Bmax);
 if(H<=0n||H%4n!==0n||Bmax<H/2n||3n*Bmax>2n*H||heights.length!==signs.length)throw Error("denominator/domain");
 if(heights.some(x=>x<0n||x>H)||signs.some(e=>e!==0&&e!==1))throw Error("input");
 const n=heights.length,K=24n*H,loB=K/2n,hiB=24n*Bmax,loA=K/4n;
 const h=heights.map(x=>24n*x),G=heights.map(x=>H*H-x*x),defaultA=H*H-(H/4n)**2n,defaultB=H*H-Bmax*Bmax;
 // a=m*b+24c in K scale, m integer. c is intercept in H scale.
 const lines=[[0n,H/4n],[1n,-H/4n]];
 for(let i=0;i<n;i++)lines.push(signs[i]?[0n,heights[i]]:[1n,-heights[i]]);
 for(let i=0;i<n;i++)for(let j=i;j<n;j++)if(signs[i]===signs[j]){
  const sum=heights[i]+heights[j];lines.push(signs[i]?[-1n,sum]:[2n,-sum]);
 }
 const sortedUnique=a=>[...new Set(a.map(String))].map(BigInt).sort(cmpInt);
 const bEvents=[loB,hiB];
 for(const v of h)if(loB<=v&&v<=hiB)bEvents.push(v);
 for(let i=0;i<lines.length;i++)for(let j=i+1;j<lines.length;j++){
  const [m,c]=lines[i],[k,d]=lines[j];if(m===k)continue;
  const num=24n*(d-c),den=m-k;
  if(num%den!==0n)throw Error("intersection scale");
  const b=num/den;if(loB<=b&&b<=hiB)bEvents.push(b);
 }
 const be=sortedUnique(bEvents),bs=[];
 for(let i=0;i<be.length;i++){
  bs.push(be[i]);if(i){if((be[i-1]+be[i])%2n!==0n)throw Error("b midpoint");bs.push((be[i-1]+be[i])/2n);}
 }
 let tested=0;
 function feasible(b,a){
  let low=H/4n,high=Bmax,M=[];
  for(let i=0;i<n;i++){
   const cut=signs[i]?a:b-a;
   if(h[i]<=cut){if(heights[i]>low)low=heights[i];}
   else if(h[i]>=b){if(heights[i]<high)high=heights[i];}
   else M.push(i);
  }
  // Corrected amplitude G(s)<=A is exact height ordering.
  for(let i of M)if(heights[i]<low)return null;
  const A=H*H-low*low,B=H*H-high*high;
  let lower=[B,B],upper=[A,A];
  const larger=(r,s)=>cmpRadSum(...r,...s)>0?r:s;
  const smaller=(r,s)=>cmpRadSum(...r,...s)<0?r:s;
  for(const i of M){
   lower=larger(lower,[B,G[i]]);upper=smaller(upper,[A,G[i]]);
   const e=signs[i],T=b+(e?a:b-a);
   for(const j of M)if(j>=i&&signs[j]===e){
    if(h[i]+h[j]>T)lower=larger(lower,[G[i],G[j]]);
    if(h[i]+h[j]<T)upper=smaller(upper,[G[i],G[j]]);
   }
  }
  if(cmpRadSum(...lower,...upper)>0)return null;
  return {Wradicands:lower.map(String),upperRadicands:upper.map(String),radicalDenominator:String(H)};
 }
 for(const b of bs){
  const hiA=b-loA,ae=[loA,hiA];
  for(const [m,c]of lines){let a=m*b+24n*c;if(loA<=a&&a<=hiA)ae.push(a)}
  const av=sortedUnique(ae),as=[];
  for(let i=0;i<av.length;i++){
   as.push(av[i]);if(i){if((av[i-1]+av[i])%2n!==0n)throw Error("a midpoint");as.push((av[i-1]+av[i])/2n);}
  }
  for(const a of as){
   ++tested;const w=feasible(b,a);
   if(w)return {feasible:true,b:String(b),a:String(a),parameterDenominator:String(K),...w,tested,bEvents:be.length,lines:lines.length};
  }
 }
 return {feasible:false,tested,bEvents:be.length,lines:lines.length};
}
// Optional reproducible examples, including prior narrow diagnostic center,
// and an actual failure of the scalar test for Bmax=1/2 (not a no-six list).
const examples=[
 {H:1000000,h:[274392,282782,317367,396484,420742,499916],s:[1,0,0,0,0,0],B:561000},
 {H:1000,h:[251,376,498],s:[1,1,1],B:500},
 {H:1000,h:[0,1000],s:[0,1],B:600}
];
let checks=0;
for(let a=0n;a<=12n;a++)for(let b=0n;b<=12n;b++)for(let c=0n;c<=12n;c++)for(let d=0n;d<=12n;d++){
 const got=cmpRadSum(a,b,c,d),want=cmpRadSum(c,d,a,b);
 if(got!==-want||cmpRadSum(a,b,a,b)!==0||cmpRadSum(a,b,b,a)!==0)throw Error("exact antisymmetry");
 const z=Math.sqrt(Number(a))+Math.sqrt(Number(b))-Math.sqrt(Number(c))-Math.sqrt(Number(d));
 if(Math.abs(z)>1e-9&&Math.sign(z)!==got)throw Error("diagnostic");
 checks++;
}
const results=examples.map(x=>decideMenu(x.H,x.h,x.s,x.B));
if(!results[0].feasible||results[1].feasible||!results[2].feasible)throw Error("example results");
console.log(JSON.stringify({checks,results}));
