#!/usr/bin/env node
"use strict";
const assert=require("node:assert/strict");
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function I(p){return ((x)=>((x%p)+p)%p)}
function pw(a,n,p){let r=1,mod=I(p);while(n){if(n%2)r=mod(r*a);a=mod(a*a);n=Math.floor(n/2)}return r}
function qr(a,p){let mod=I(p);for(let x=0;x<p;x++)if(mod(x*x-a)===0)return x;throw Error("non-square")}
function verify(p,m,dr,alpha,expect){
  assert(prime(p)&&p%4===3);const mod=I(p),iv=x=>pw(mod(x),p-2,p);
  assert(mod(m)!==0&&mod(m*m+4)!==0);
  assert.equal(mod(dr*dr),mod((15*m*m-4)*(m*m+4)));
  const r=mod(dr*iv(m*m+4)),A=[mod(-iv(4)),iv(2*m)];
  const mul=(a,b)=>[mod(a[0]*b[0]-a[1]*b[1]),mod(a[0]*b[1]+a[1]*b[0])];
  const u=mul(A,[1,r]),v=mul(A,[1,mod(-r)]),i=[0,1];
  assert(u[0]===p-1&&u[1]===0||v[0]===p-1&&v[1]===0);
  const S=new Map([["1,0",[1,0]]]);
  for(const x of S.values())for(const g of [u,v,i]){let y=mul(x,g);S.set(y.join(","),y);}
  assert.equal(S.size,12);
  const P=[...S.values()].map(([x,y])=>mod(alpha*(x+y))).sort((a,b)=>a-b);
  const distance=Math.min(...P.map(t=>Math.min(t,p-t)));
  assert(4*distance>p);
  if(expect)assert.deepEqual(P,expect);
  return {p,m,dr,alpha,u,v,P,distance};
}
const M=116431182179248680450031658440253681535n;
assert.equal(M,[...Array(100).keys()].map(k=>k+3).filter(prime).reduce((x,p)=>x*BigInt(p),1n));
// Array runs 3..102, primes 3..101.
assert.equal(Number(M%251n),33);
const e=[76,76,86,86,89,89,162,162,165,165,175,175];
console.log(verify(251,33,13,76,e));
console.log(verify(251,33,251-13,76,e));
console.log(verify(251,251-33,13,76,e));
// Additional concrete CRT residues. Not used in the universal proof.
let found=0;
for(let p=2305;found<3;p++)if(prime(p)&&p%12===11){
  const mod=I(p),iv=x=>pw(mod(x),p-2,p),m=qr(mod(4*iv(3)),p),r=mod(3*m*iv(2)),dr=mod(r*(m*m+4));
  const t=mod(2*iv(m)),y=mod((1+t)*iv(2));
  let a=1;
  for(;a<p;a++){
    const vals=[mod(a),mod(a*y),mod(a*(1-y))];
    if(vals.every(z=>4*Math.min(z,p-z)>p))break;
  }
  assert(a<p);console.log(verify(p,m,dr,a));found++;
}
console.log("PASS: exact full twelve-element group and strict four-band distances.");
