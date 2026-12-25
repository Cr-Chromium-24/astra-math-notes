// Independent ultrametric shadow cost checks on small finite p-adic residue sets.
"use strict";
function v(x,p){x=Math.abs(x);if(!x)return Infinity;let n=0;while(x%p===0){x/=p;n++;}return n;}
function score(A,J,p){if(A.length<=1)return A.length;let r=Infinity;for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)r=Math.min(r,v(A[i]-A[j],p));let C=new Map;for(let a of A){let z=a%(p**(r+1));if(!C.has(z))C.set(z,[]);C.get(z).push(a);}let x=[...C.values()].map(a=>score(a,J,p));return J.has(r)?x.reduce((s,y)=>s+y,0):Math.max(...x);}
function exact(A,J,p){const n=A.length,R=1<<n,adj=A.map((x,i)=>A.reduce((z,y,j)=>z|((i!==j&&J.has(v(x-y,p)))<<j),0)),ind=new Uint8Array(R),clique=new Uint8Array(R),dp=new Uint8Array(R);ind[0]=clique[0]=1;let mx=0;
 for(let m=1;m<R;m++){let b=m&-m,i=31-Math.clz32(b),r=m^b;ind[m]=ind[r]&&!(adj[i]&r);clique[m]=clique[r]&&(adj[i]&r)===r;
 if(clique[m]){let c=0,z=m;while(z){z&=z-1;c++;}mx=Math.max(mx,c);}
 let best=n;for(let s=m;s;s=(s-1)&m)if(ind[s]&&(s&b))best=Math.min(best,1+dp[m^s]);dp[m]=best;}
 return [dp[R-1],mx];}
let checked=0,twins=0,pivots=0;
for(const [p,N] of [[2,3],[3,2]]){const R=p**N;for(let B=1;B<(1<<R);B++){const A=Array.from({length:R},(_,i)=>i).filter(i=>B>>i&1);
const lev=Array.from({length:N},(_,i)=>i);for(let m=0;m<1<<N;m++){let J=new Set(lev.filter(i=>m>>i&1));const s=score(A,J,p),[c,k]=exact(A,J,p);if(s!==c||s!==k)throw Error("cograph score");checked++;}
for(let t=0;t<=N;t++){const J=new Set(lev.filter(i=>i<t));let Q=[...new Set(A.map(a=>a%p**t))];if(score(A,J,p)!==score(Q,J,p))throw Error("quotient twins");twins++;}
}}
for(const d of [635087n,11108159n]){const k=3n,m=k*k*d,M=(m+1n)/4n,N=(m-1n)/2n;if(m%8n!==7n||m%3n!==0n||N%2n!==1n||2n*M*(m-1n)!==N*(m+1n)||2n*M+N!==m)throw Error("odd cycle counts");}
console.log(JSON.stringify({checked,twins},null,2));
