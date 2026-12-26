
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

const zero=I(0),one=I(1),H=I(1,2),m=I(5,2),D=I(1,20),g0=div(sqrt(I(3)),I(2)),gm=div(sqrt(I(15)),I(4)),W=add(g0,gm),M=sqrt(add(sq(m),one)),b=div(sub(sub(mul(I(2),M),I(3,4)),mul(m,W)),I(2)),cap=add(sub(M,mul(I(2),b)),D);
gt(b,zero,"b positive");gt(D,mul(I(2),b),"D>2b");
lt(gm,one,"all widths less than 1");gt(g0,div(D,m),"nonempty base");
gt(sub(mul(I(2),W),one),one,"two slabs separation");
lt(add(sq(sub(gm,g0)),sq(H)),one,"front-front");
lt(add(sq(div(D,m)),sq(H)),one,"base-base");
function mod(a,n){return ((a%n)+n)%n}
function clean(s,k){return mod(k-(s==="B"?1:0),6)===0}
function fnode(s,k){let a=mod(k,6);let A=(a%2===1)?gm:g0;return s==="A"?A:(a%2===1?g0:gm)}
// f_A table modulo 6 (quarters): k=0 linear to gm, 1 direct G_0, 2 complement G_1/4,
// 3 linear to g0, 4 direct G_{period next}, 5 complement G_{period next+1/4}.
// Direct branches for B are precisely complement branches for A.
function directArc(s,k){
 let a=mod(k,6),cy=k-a,c=null;
 if(s==="A"&&(a===1||a===4))c=cy+(a===1?0:6);
 if(s==="B"&&(a===2||a===5))c=cy+(a===2?1:7);
 return c;
}
let nD=0,nS=0,nCrit=0,nZeroD=0,nZeroS=0,maxD=0n,maxSupport=0n;
for(let [s,starts] of [["A",[-2,0,2]],["B",[-3,-1,1]]])for(let k0 of starts){
 // same cut on both sides of each seam: A even base clean at k=0 mod6, B even at k=1 mod6.
 let bot0=clean(s,k0),top0=clean(s,k0+2);
 let bot=bot0?zero:D,top=top0?zero:D;
 let base=[[div(bot,m),zero],[zero,bot],[zero,sub(H,top)],[div(top,m),H]];
 for(let k=k0;k<=k0+2;k++)for(let j=0;j<4;j++){
  if((bot0&&j<=1)||(top0&&j>=2)){nZeroD++;continue} // exact center circle bounds, proof §3.
  let z=d2([fnode(s,k),I(k-k0,4)],base[j]);lt(z,one,"strict base-front "+s+" "+k0+" "+k+" "+j);if(z[1]>maxD)maxD=z[1];nD++;
 }
 // Neighboring same-hue corner with positive chart displacement is at k0+3;
 // negative chart displacement's far endpoint is at k0-1. Next seam phase switches.
 for(let sigma of [1,-1]){
  let next=s==="A"?"B":"A",targetk=sigma===1?k0+3:k0-1;
  if(clean(next,targetk)){nZeroS++;continue} // exact lower circle bounds, proof §4.
  for(let k=k0;k<=k0+2;k++){
   let v=I(k-k0,4),z=add(mul(m,fnode(s,k)),sigma===1?v:sub(H,v));
   lt(z,cap,"support endpoint "+s+" "+k0+" "+sigma+" "+k);if(z[1]>maxSupport)maxSupport=z[1];nS++;
  }
  for(let k=k0;k<k0+2;k++){
   let c=directArc(s,k);if(c===null)continue;
   // Arc's normalized t=y-c ranges either [-1/2,-1/4] or [1/4,1/2].
   // If sigma agrees with sign t, the Cauchy maximum is M + chart shift.
   // Otherwise monotonicity puts maximum at an endpoint already checked.
   if((sigma===1&&k>c)||(sigma===-1&&k+1<c)){
    let z=add(M,sigma===1?I(c-k0,4):I(k0+2-c,4));lt(z,cap,"direct arc support maximum "+s+" "+k0+" "+sigma+" "+k);if(z[1]>maxSupport)maxSupport=z[1];nCrit++;
   }
  }
 }
}
const band=sub(I(3,4),mul(I(2),D)),gap=div(mul(I(4),sq(D)),mul(mul(m,W),I(3,2)));
gt(band,I(3,5),"horizontal strip height>0.6");
gt(sub(H,mul(I(2),D)),zero,"hole vertical separation");
gt(sub(W,mul(I(2),div(D,m))),one,"hole horizontal separation");
console.log(JSON.stringify({status:"PASS",diameterStrictTests:nD,exactCircleBaseEndpointTestsExcluded:nZeroD,supportEndpointTests:nS,directArcSupportTests:nCrit,zeroCutCirclePairs:nZeroS,maxStrictSquaredUpper:Number(maxD)/Number(S),maxPositiveCutSupportUpper:Number(maxSupport)/Number(S),W:fmt(W),b:fmt(b),D:fmt(D),bandHeight:fmt(band),gapFraction:fmt(gap)}));
