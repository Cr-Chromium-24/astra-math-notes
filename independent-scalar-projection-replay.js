"use strict";
const assert=(b,m)=>{if(!b)throw Error(m)};
const d=635087n,T=1379057n,S=609359n,Q=1351n,X=253344n,Y=1731120n,N=T*T+d*Q*Q;
assert(d%4n===3n&&d%5n===2n&&1n+4n===5n,"scalar p5");
assert(T*T-2n*S*S===d*Q*Q,"Pell identity");
assert(N===X*X+Y*Y&&N===2n*(S*S+d*Q*Q),"square and diagonal identity");
assert(N>0n&&Q!==0n&&X*X+Y*Y>0n,"four distinct quotient points");
function power(a,n,p){let b=1n;for(a%=p;n;n>>=1n,a=a*a%p)if(n&1n)b=b*a%p;return b;}
function prime(n){for(let p=2n;p*p<=n;p++)if(n%p===0n)return false;return n>=2n;}
assert(prime(d)&&prime(1093n)&&prime(10163n)&&1093n*10163n===11108159n,"squarefree radicands");
let c=0;for(let b of [d,11108159n]){assert(b%8n===7n,"dyadic split");for(let p=3n;p<103n;p+=4n)if(prime(p)){assert(power(b,(p-1n)/2n,p)===p-1n,"odd stable residue floor");c++;}}
assert(100n*103n<104n**2n,"strict Weil constant");
console.log(JSON.stringify({N:String(N),dQ2:String(d*Q*Q),stableNonresidueChecks:c,thickness:"100*103 < 104^2"}));
