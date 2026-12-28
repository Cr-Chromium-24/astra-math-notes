#!/usr/bin/env node
'use strict';
const assert=require("node:assert/strict");
const p=251,mod=x=>((x%p)+p)%p;
function inv(x){x=mod(x);assert(x);let y=1,n=p-2;while(n){if(n&1)y=mod(y*x);x=mod(x*x);n>>=1}return y}
const P=x=>mod(15+14*mod(x*x)-mod(mod(x*x)**2));
const mul=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1]),mod(a[0]*b[1]+a[1]*b[0])];
const group=new Map([["1,0",[1,0]]]);
for(const a of group.values())for(const g of [[126,213],[0,1]]){const z=mul(a,g);group.set(z.join(","),z)}
assert(group.size===12);
const rows=[];
for(const m of [33,218])for(const d of [13,238]){
  assert.equal(mod(d*d),mod((15*m*m-4)*(m*m+4)));
  let x=mod(2*inv(m)),Y=mod(d*inv(m*m)),x0=x,Y0=Y;
  for(let n=0;n<2;n++){
    assert(Y&&mod(Y*Y)===P(x));
    const z=mod(x*x),alpha=mod((14*x-2*mod(x*z))*inv(Y)),beta=mod((14-6*z-mod(alpha*alpha))*inv(2*Y));
    assert(mod(1+beta*beta)&&mod(1+x*x));
    const H=mod(-(2*mod(alpha*beta)+4*x)*inv(1+beta*beta));
    const A=[mod(-inv(4)),mod(x*inv(4))],r=mod(Y*inv(1+x*x));
    const u=mul(A,[1,r]),v=mul(A,[1,mod(-r)]);
    assert(group.has(u.join(","))&&group.has(v.join(",")));
    let X=mod(x+H),YY=mod(Y+alpha*H+beta*mod(H*H));
    assert(Y&&mod(YY*YY)===P(X));
    rows.push({m,d,n,x,Y,alpha,beta,H,u,v,next:[X,YY]});
    x=X;Y=YY;
  }
  assert.deepEqual([x,Y],[x0,Y0]);
}
let R=[...group.values()].map(([x,y])=>mod(76*(x+y)));
assert.deepEqual(R.sort((a,b)=>a-b),[76,76,86,86,89,89,162,162,165,165,175,175]);
assert(R.every(r=>4*Math.min(r,p-r)>p));
console.log(JSON.stringify({rows,R}));
console.log("PASS all four sign choices, two exact steps each, full subgroup phase bound.");
