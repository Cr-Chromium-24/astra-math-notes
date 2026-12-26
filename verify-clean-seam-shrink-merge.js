
"use strict";
const S=10n**40n;
function assert(x,s){if(!x)throw Error(s)}
function floor(a,b){assert(b>0n,"den");let q=a/b;return a<0n&&a%b!==0n?q-1n:q}
function ceil(a,b){return -floor(-a,b)}
function I(n,d=1){n=BigInt(n);d=BigInt(d);return [floor(n*S,d),ceil(n*S,d)]}
function add(a,b){return [a[0]+b[0],a[1]+b[1]]}
function sub(a,b){return [a[0]-b[1],a[1]-b[0]]}
function minI(a,b){return [a[0]<b[0]?a[0]:b[0],a[1]<b[1]?a[1]:b[1]]}
function mul(a,b){let p=a.flatMap(x=>b.map(y=>x*y));return [floor(p.reduce((x,y)=>x<y?x:y),S),ceil(p.reduce((x,y)=>x>y?x:y),S)]}
function div(a,b){assert(b[0]>0n,"positive divisor");let p=a.flatMap(x=>b.map(y=>floor(x*S,y))),q=a.flatMap(x=>b.map(y=>ceil(x*S,y)));return [p.reduce((x,y)=>x<y?x:y),q.reduce((x,y)=>x>y?x:y)]}
function sq(a){if(a[0]<=0n&&a[1]>=0n){let x=a[0]*a[0],y=a[1]*a[1];return [0n,ceil(x>y?x:y,S)]}return mul(a,a)}
function isqrt(n){assert(n>=0n,"sqrt domain");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y}}
function sqrt(a){let l=isqrt(a[0]*S),r=isqrt(a[1]*S);if(r*r<a[1]*S)r++;return [l,r]}
function gt(a,b,s){assert(a[0]>b[1],s)}
function lt(a,b,s){gt(b,a,s)}
function f(a){return sqrt(sub(I(1),sq(a)))}
function d2(a,b){return add(sq(sub(a[0],b[0])),sq(sub(a[1],b[1])))}
function fmt(a){return a.map(x=>Number(x)/Number(S))}
const Z=I(0),one=I(1),H=I(1,2),Q=I(1,4),m=I(12,5),M=I(13,5),W=I(23039,12500),b=I(1657,125000),D=I(1,25),d=I(663,50000);
assert(mul(m,W)[0]===mul(m,W)[1],"rational exact product");
assert(b[0]===b[1],"exact b");
assert(sub(sub(mul(I(2),M),I(3,4)),mul(m,W))[0]===mul(I(2),b)[0],"W relation");
gt(d,b,"d>b");gt(D,mul(I(2),b),"source cut>2b");gt(D,d,"source larger than residual");
lt(D,Q,"cuts smaller than quarter");gt(m,one,"m>1");
const g0=f(H),gm=f(Q),h0=sub(W,gm),hm=sub(W,g0);
for(let u of [gm,hm])lt(u,one,"width<1");gt(h0,div(D,m),"base not empty");
let B=[[div(D,m),Z],[Z,D],[Z,sub(H,D)],[div(D,m),H]],A=[[h0,Z],[hm,Q],[h0,H]],ct=0,mx=0n;
for(let p of B)for(let q of A){let v=d2(p,q);lt(v,one,"companion diameter");if(v[1]>mx)mx=v[1];ct++}
lt(add(sq(sub(hm,h0)),sq(H)),one,"front-front");
lt(add(sq(div(D,m)),sq(H)),one,"base-base");
gt(sub(mul(I(2),W),one),one,"two slabs");
gt(sub(W,mul(I(2),div(D,m))),one,"opposite forced holes separated");
gt(sub(add(W,minI(g0,h0)),one),one,"different-front slabs separated");
gt(minI(g0,h0),div(D,m),"same row front to base orientation");
function U(s){return minI(add(div(d,m),f(s)),f(sub(s,d)))}
const Umin=add(U(Q),U(H)),Lmax=div(sub(sub(mul(I(2),M),I(3,4)),mul(I(2),d)),m);
gt(Umin,W,"own-gap merged cover");gt(W,Lmax,"cross-overlap merged cover");
const fraction=div(mul(I(4),sq(d)),mul(m,W)),srcFraction=div(mul(I(2),sq(D)),mul(m,W));
lt(fraction,I(161366,1000000000),"better than original Pritikin approx .000161366");
gt(fraction,I(143018,1000000000),"not Parts record");
lt(fraction,srcFraction,"strict reduction vs source");
// Exact aligned full-merger obstruction in the ORIGINAL Pritikin parameter case:
const mo=I(249557,100000),bo=I(6811,500000),Mo=sqrt(add(sq(mo),one)),Wo=div(sub(sub(mul(I(2),Mo),I(3,4)),mul(I(2),bo)),mo),Do=I(19,500),q=[I(973,1000),I(251,1000)]; const originalFraction=div(mul(I(4),sq(bo)),mul(mo,Wo));lt(fraction,originalFraction,'better than exact original Pritikin');
lt(f(I(251,1000)),q[0],"witness c companion side");lt(q[0],sub(Wo,f(I(499,1000))),"witness d companion side");
for(let a of [I(1,10000),I(1,100)])lt(add(mul(mo,a),a),Do,"forced point within open diamond");
let al=I(1,10000),ah=I(1,100),p0=[sub(Wo,al),sub(I(3,4),al)],p1=[sub(Wo,ah),sub(I(3,4),ah)],q0=[al,al],q1=[ah,ah];
gt(d2(q,p0),one,"forced d far");lt(d2(q,p1),one,"forced d near");
gt(d2(q,q0),one,"forced c far");lt(d2(q,q1),one,"forced c near");
console.log(JSON.stringify({status:"PASS",companionChecks:ct,companionSquaredMaxUpper:Number(mx)/Number(S),W:fmt(W),b:fmt(b),d:fmt(d),Umin:fmt(Umin),Lmax:fmt(Lmax),residualFraction:fmt(fraction),sourceFraction:fmt(srcFraction),originalFraction:fmt(originalFraction),alignedWitness:[fmt(d2(q,p0)),fmt(d2(q,p1)),fmt(d2(q,q0)),fmt(d2(q,q1))]}));
