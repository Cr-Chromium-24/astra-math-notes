'use strict';
// Independent finite regression for the real unequal-speed proof. All arithmetic below is exact integer.
const ok=(c,msg)=>{if(!c)throw Error(msg||'assertion')},rem=(n,d)=>(n%d+d)%d;
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const cen=(n,d)=>3*rem(n,d)>=d&&3*rem(n,d)<=2*d;
const sgn=(n,d)=>{const q=rem(n,d);ok(!cen(q,d));return 2*q>d?q-d:q;};
function good(vals,hs,D){
 let bad=[];for(let i=0;i<4;i++)if(!cen(vals[i],D))bad.push([hs[i],sgn(vals[i],D)]);
 return bad.length<=1||(bad.length===2&&bad[0][0]*bad[1][1]!==bad[1][0]*bad[0][1]);
}
// Arbitrary offsets from the grid of sixths; fix the first by overall translation.
// Only exact breakpoints or gap midpoints are needed: in each cell the cross-difference of
// any two signed lifts weighted by the opposite height is constant.
let arbitrary=0;
for(let k=2;k<=14;k++)for(let l=k;l<=14;l++){
 const hs=[1,1,k,l],D=6*lcm(k,l);
 for(let u=0;u<6;u++)for(let f=0;f<6;f++)for(let g=0;g<6;g++){
  const A=[0,u,f,g],ends=new Set([0,D]);
  for(let i=0;i<4;i++)for(const t of [2,4])for(let j=0;j<hs[i];j++){
   const e=rem((t-A[i]+6*j)*(D/(6*hs[i])),D);ok(Number.isSafeInteger(e));ends.add(e);
  }
  const xs=[...ends].sort((a,b)=>a-b);let yes=false;
  for(let j=0;j<xs.length&&!yes;j++)for(const t of [2*xs[j],xs[j]+xs[Math.min(j+1,xs.length-1)]]){
   const v=A.map((a,i)=>a*(2*D/6)+hs[i]*t);if(good(v,hs,2*D)){yes=true;break;}
  }
  ok(yes,'uncovered rational offsets');arbitrary++;
 }
}
// Stress the resonant family including orders > six, exact endpoints of each construction.
let resonant=0,dOne=0,dTwo=0,dBig=0,exception=0;
for(let k=2;k<=100;k++)for(let l=k;l<=100;l++)for(let d=1;d<=gcd(k,l);d++)if(k%d===0&&l%d===0){
 const a=k/d,b=l/d;for(let e=0;e<d;e++)if(gcd(e,d)===1){
  resonant++;
  if(d===1){dOne++;continue;} // arbitrary grid already includes u=0; direct interval argument.
  let v,n;
  if(d===2&&a===1&&b%3===0){dTwo++;exception++;const D=6,x=2;
   const vals=[x,x+3,k*x,l*x];ok(cen(vals[0],D)&&cen(vals[2],D));
   ok(sgn(vals[1],D)===-1&&sgn(vals[3],D)===0);ok(good(vals,[1,1,k,l],D));continue;
  }
  if(d===2&&a===1){v=1;n=3;}
  else if(b<=2*a){v=1;n=a+b;}
  else{n=3*a*b;const left=b,right=2*b;v=-1;
   for(let h=left;h<=right;h++)if(cen(b*h,n)){v=h;break;}
   ok(v!==-1,'closed intervals miss');
  }
  ok(cen(a*v,n)&&cen(b*v,n));let success=false;
  for(let m=0;m<d;m++){const X=v+m*n,D=n*d;
   const vals=[X,X+e*n,k*X,l*X];if(cen(vals[2],D)&&cen(vals[3],D)&&(cen(vals[0],D)||cen(vals[1],D)))success=true;
  }
  ok(success,'missing slow preimage');if(d===2)dTwo++;else dBig++;
 }
}
console.log(JSON.stringify({arbitrary,resonant,dOne,dTwo,dBig,exception}));
