'use strict';
// Exact residue recoloring certificates for edge-valuation bands.
// No search, external package or floating point geometry.
const assert=(v,m)=>{if(!v)throw new Error(m)};
const mod=(x,p)=>((x%p)+p)%p;
const D=635087;
for(let i=2;i*i<=D;i++)assert(D%i!==0,'D prime');
assert(D%8===7&&D%3===2&&D%5===2&&D%17===1&&D%29===16,'field residues');
const sqrtExists=(a,p)=>Array.from({length:p},(_,i)=>i).some(i=>i*i%p===mod(a,p));
assert(!sqrtExists(2,3)&&!sqrtExists(2,5),'inert primes 3,5');
for(const p of [3,7,11,19,23,31,43,47,59,67,71,79,83])
 assert(!sqrtExists(D,p),'small potentially stable rational prime '+p+' must be inert in F');
function field(p,d=null){
  const q=d===null?p:p*p;
  function add(a,b){return d===null?mod(a+b,p):mod(a%p+b%p,p)+p*mod(Math.floor(a/p)+Math.floor(b/p),p)}
  function mul(a,b){if(d===null)return mod(a*b,p);
    const x=a%p,y=Math.floor(a/p),u=b%p,v=Math.floor(b/p);
    return mod(x*u+d*y*v,p)+p*mod(x*v+y*u,p);
  }
  function inv(a){assert(a!==0,'nonzero invert');let bs=[];
    for(let b=1;b<q;b++)if(mul(a,b)===1)bs.push(b);
    assert(bs.length===1,'unique inverse');return bs[0];
  }
  return {q,add,mul,inv};
}
const data=[
 // Encode a+b sqrt(2) over F_p as a+p*b.
 [3,2,4,Array.from({length:9},(_,i)=>i%3),3],
 [5,2,5,Array.from({length:25},(_,i)=>i%5),5],
 [17,null,3,[0,1,1,4,2,3,0,2,1,5,2,3,3,4,4,5,0],6],
 [29,null,2,[0,1,2,3,0,1,4,3,5,2,4,0,1,2,3,5,1,4,0,5,2,3,0,1,4,3,5,2,4],6]
];
let results=[];
for(let [p,d,alpha,C,k] of data){
 const {q,add,mul,inv}=field(p,d);
 assert(C.length===q&&C.every(c=>Number.isInteger(c)&&0<=c&&c<k),'palette');
 let S=new Set,checks=0;
 for(let a=1;a<q;a++){
   const s=add(a,mul(alpha,inv(a)));
   assert(s!==0,'projection step nonzero');
   S.add(s);
   for(let x=0;x<q;x++){
      assert(C[x]!==C[add(x,s)],'proper projected word '+p+','+a+','+x);
      checks++;
   }
 }
 results.push({p,q,alpha,S:[...S].sort((a,b)=>a-b),checks,k});
}
let num=2n**4n*9n*25n*17n**2n*29n**2n;
assert(num===874976400n,'norm lcm lower bound');
assert(2*3*5*17*29===14790,'integer denominator divisibility');
console.log(JSON.stringify({D,results,total:results.reduce((s,x)=>s+x.checks,0),norm:num.toString(),integerDenominator:14790},null,2));
