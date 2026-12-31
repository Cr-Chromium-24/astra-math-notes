// Node.js; exact integer tests for the four-speed height lemma.
// These finite tests illustrate the general analytic proof; no cutoff is used there.
'use strict';
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(v,n)=>((v%n)+n)%n;
// At time t=j/D, a phase intercept A/Q evolves to (AD+hjQ)/(QD).
// Every W-sufficient cut is constant in its rank test between successive
// central endpoints. D is six times Q times the lcm of the speeds, so all
// endpoints and a midpoint of any two consecutive grid endpoints are sampled.
function good(h,A,Q,alignedOnly=false){
  const lcm=(a,b)=>a/gcd(a,b)*b;
  const D=6*Q*h.reduce(lcm,1), den=Q*D;
  for(let j=0;j<D;j++){
    let bad=[];
    for(let i=0;i<4;i++){
      let x=mod(A[i]*D+h[i]*j*Q,den);
      if(3*x>=den&&3*x<=2*den)continue;
      if(2*x>den)x-=den;
      bad.push([h[i],x]);
    }
    if(bad.length<=1 || !alignedOnly&&bad.length===2&&bad[0][0]*bad[1][1]!==bad[1][0]*bad[0][1])return true;
  }
  return false;
}
let aligned=0;
for(let a=1;a<=6;a++)for(let b=a;b<=8;b++)for(let c=b;c<=9;c++)for(let d=c;d<=10;d++){
  let h=[a,b,c,d];if(h.reduce(gcd)!==1)continue;
  if(!good(h,[0,0,0,0],1,true))throw Error('aligned '+h);
  aligned++;
}
let general=0;
for(let a=1;a<=3;a++)for(let b=a;b<=4;b++)for(let c=b;c<=5;c++)for(let d=c;d<=6;d++){
  let h=[a,b,c,d];if(a===d||h.reduce(gcd)!==1)continue;
  // Any intercept on the first slot can be removed by a continuous height shift.
  const Q=4;
  for(let x=0;x<Q;x++)for(let y=0;y<Q;y++)for(let z=0;z<Q;z++){
    if(!good(h,[0,x,y,z],Q))throw Error('offset '+h+':'+[x,y,z]);
    general++;
  }
}
let small=[];
for(let [a,b] of [[2,3],[2,5],[3,4]]){
  let n=a+b,K=[];
  for(let k=0;k<n;k++){let r=mod(a*k,n);if(3*r>=n&&3*r<=2*n)K.push(k);}
  let j=Math.abs(K[0]-K[1]),dist=Math.min(j,n-j);
  if(3*b*dist<2*n)throw Error('small cross grid');
  small.push([a,b,K,dist+'/'+n]);
}
console.log(JSON.stringify({aligned,general,small}));
