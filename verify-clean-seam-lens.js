
"use strict";
// Independent arithmetic checker for the clean-seam lens construction.
// All geometry reduces analytically to the finite inequalities verified here.
const S=10n**40n;
function die(s){throw Error(s)}
function assert(x,s){if(!x)die(s)}
function floor(a,b){assert(b>0n,"denominator");let q=a/b;return a<0n&&a%b!==0n?q-1n:q}
function ceil(a,b){return -floor(-a,b)}
function I(n,d=1n){n=BigInt(n);d=BigInt(d);return [floor(n*S,d),ceil(n*S,d)]}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function neg(a){return [-a[1],-a[0]]}
function sub(a,b){return add(a,neg(b))}
function mul(a,b){let p=a.flatMap(x=>b.map(y=>x*y));return [floor(p.reduce((x,y)=>x<y?x:y),S),ceil(p.reduce((x,y)=>x>y?x:y),S)]}
function div(a,b){assert(b[0]>0n,"positive divisor");let p=a.flatMap(x=>b.map(y=>floor(x*S,y))),q=a.flatMap(x=>b.map(y=>ceil(x*S,y)));return [p.reduce((x,y)=>x<y?x:y),q.reduce((x,y)=>x>y?x:y)]}
function isqrt(n){assert(n>=0n,"sqrt domain");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function sqrt(a){let l=isqrt(a[0]*S),r=isqrt(a[1]*S);if(r*r<a[1]*S)r++;return [l,r]}
function sq(a){let l=a[0]<=0n&&a[1]>=0n?0n:[a[0]*a[0],a[1]*a[1]].reduce((x,y)=>x<y?x:y);let h=[a[0]*a[0],a[1]*a[1]].reduce((x,y)=>x>y?x:y);return [floor(l,S),ceil(h,S)]}
function gt(a,b,s){assert(a[0]>b[1],"strict "+s)}
function ge(a,b,s){assert(a[0]>=b[1],"weak "+s)}
function lt(a,b,s){gt(b,a,s)}
function d2(a,b){return add(sq(sub(a[0],b[0])),sq(sub(a[1],b[1])))}
function fmt(a){return a.map(x=>Number(x)/Number(S))}
const zero=I(0),one=I(1),H=I(1,2),Q=I(1,4),m=I(249557,100000),b=I(6811,500000),D=I(19,500),E=I(7,250);
const M=sqrt(add(sq(m),one)),x0=div(sub(sub(M,H),b),m),x1=add(x0,div(Q,m)),W=add(x0,x1);
const P=[[div(b,m),zero],[zero,b],[zero,sub(H,b)],[div(b,m),H],[x0,H],[x1,Q],[x0,zero]];
let oldChecks=0,compChecks=0,oldMaximum=0n,compMaximum=0n;
for(let i=0;i<P.length;i++)for(let j=0;j<i;j++){let z=d2(P[i],P[j]);lt(z,one,"old polygon diameter");if(z[1]>oldMaximum)oldMaximum=z[1];oldChecks++}
gt(D,E,"D>E");gt(E,mul(I(2),b),"E>2b");gt(m,one,"m>1");lt(D,Q,"disjoint base cuts");
const g0=div(sqrt(I(3)),I(2)),gm=div(sqrt(I(15)),I(4)),h0=sub(W,gm),hm=sub(W,g0);
gt(h0,div(D,m),"complement base nonempty");gt(x0,div(D,m),"ordinary base nonempty");
const bases=[[div(D,m),zero],[zero,D],[zero,sub(H,D)],[div(D,m),H]],fronts=[[h0,zero],[hm,Q],[h0,H]];
for(const a of bases)for(const f of fronts){let z=d2(a,f);lt(z,one,"complement base-front endpoint diameter");if(z[1]>compMaximum)compMaximum=z[1];compChecks++}
lt(add(sq(sub(hm,h0)),sq(H)),one,"complement front-front diameter");
lt(add(sq(div(D,m)),sq(H)),one,"complement base-base diameter");
for(let [u,s] of [[x1,"ordinary"],[gm,"lens"],[hm,"complement"]])lt(u,one,s+" width");
gt(sub(mul(I(2),W),one),one,"two separated slabs");
const strip=mul(I(2),sub(W,div(D,m)));gt(strip,I(365,100),"strip exceeds 3.65");
gt(sub(W,mul(I(2),div(D,m))),one,"seam-hole horizontal separation");
gt(sub(H,mul(I(2),D)),zero,"seam-hole vertical separation");
const defect=div(sq(D),mul(mul(m,W),H)),oldDefect=div(mul(I(2),sq(b)),mul(mul(m,W),H));
gt(defect,oldDefect,"larger defect, not density improvement");
console.log(JSON.stringify({status:"PASS",oldChecks,compChecks,oldMaximumSquaredUpper:Number(oldMaximum)/Number(S),compMaximumSquaredUpper:Number(compMaximum)/Number(S),W:fmt(W),stripWidth:fmt(strip),maxHoleDiameter:fmt(mul(I(2),D)),periodicGapFraction:fmt(defect),oldGapFraction:fmt(oldDefect)}));
