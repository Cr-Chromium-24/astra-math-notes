'use strict';
const assert=(x,m)=>{if(!x)throw Error(m)};
const D=11108159, fac=[1093,10163], mod=(a,p)=>(a%p+p)%p;
assert(fac[0]*fac[1]===D&&fac[0]!==fac[1],"factorization");
for(let p of fac)for(let j=2;j*j<=p;j++)assert(p%j!==0,"prime factor");
assert(D%8===7,"2");
let nonsq=[3,7,11,19,23,31,43,47,59,67,71,79,83],split=[5,13,17,29];
const squares=p=>new Set(Array.from({length:p},(_,i)=>i*i%p));
for(let p of nonsq)assert(!squares(p).has(D%p),"nonsquare "+p);
for(let p of split)assert(D%p!==0&&squares(p).has(D%p),"split "+p);
assert(103n*4n*25n<104n**2n,"strict Weil thickness at q=103"); // (2 sqrt(103)/104)^2 < 1/25
for(let [p,alpha,C,k] of [
 [5,2,[0,0,1,1,2],3],
 [13,2,[0,1,1,3,2,2,0,0,1,3,3,2,4],5],
 [17,3,[0,1,1,4,2,3,0,2,1,5,2,3,3,4,4,5,0],6],
 [29,2,[0,1,2,3,0,1,4,3,5,2,4,0,1,2,3,5,1,4,0,5,2,3,0,1,4,3,5,2,4],6]
]){
 let S=new Set;
 assert(C.length===p&&C.every(c=>Number.isInteger(c)&&c>=0&&c<k),"palette");
 for(let a=1;a<p;a++){
  let b=1;while(a*b%p!==1)b++;
  let s=mod(a+alpha*b,p);assert(s!==0,"projection nonzero");S.add(s);
  for(let x=0;x<p;x++)assert(C[x]!==C[(x+s)%p],"proper word "+p);
 }
 console.log(JSON.stringify({p,steps:[...S].sort((a,b)=>a-b),checks:p*(p-1)}));
}
let denNorm=2n**4n*9n*5n**4n*13n**2n*17n**2n*29n**2n;
assert(denNorm===3696775290000n,"norm product");
assert(2*3*5*13*17*29===192270,"common integer denominator");
console.log(JSON.stringify({D,fac,nonsquares:nonsq.map(p=>[p,D%p]),split:split.map(p=>[p,D%p]),norm:denNorm.toString(),den:192270}));
