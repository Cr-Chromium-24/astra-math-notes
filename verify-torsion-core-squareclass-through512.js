"use strict";
// Positive exclusion verifier for rank-one algebraic-unit square with three
// torsion core selfs and all three core crosses NONtorsion. Joint order N<=512.
// Uses exact splitting-field Legendre-sign incompatibility and local common ideal.
const CAP=512;
function assert(b,m){if(!b)throw Error(m)}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function factors(n){let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p}if(n>1)a.push(n);return a}
function pow(a,k,p){let r=1;while(k){if(k%2)r=r*a%p;a=a*a%p;k=Math.floor(k/2)}return r}
let survivors=[],rows=[],maxp=0,rawCandidates=0,partialEdges=0,fullEdges=0,compatibleWedges=0;
for(let N=3;N<=CAP;N++){
 const M=Math.floor(N/2),div=factors(N),ks=Array.from({length:M},(_,i)=>i+1).filter(k=>gcd(k,N)===1);
 const order=Array.from({length:M},(_,i)=>N/gcd(N,i+1)),primary=order.map(n=>{let f=factors(n);return f.length===1?f[0]:0});
 const P=new Uint32Array(M*M),Q=new Uint32Array(M*M);
 // Thirty-two exact cyclotomic specializations: splitting primes p==1 mod 2N,
 // up to eight primitive Nth-root embeddings at each prime.
 let bit=0,p=2*N+1,pc=0;
 while(bit<32){
   while(!prime(p))p+=2*N;
   assert(p%(2*N)===1&&8*p*p<Number.MAX_SAFE_INTEGER,"field arithmetic");
   maxp=Math.max(maxp,p);
   let h=2,g;while(true){let u=pow(h,(p-1)/N,p);if(div.every(l=>pow(u,N/l,p)!==1)){g=u;break}h++}
   assert(pow(g,N,p)===1&&div.every(l=>pow(g,N/l,p)!==1),"primitive Nth root");
   const E=Array(N).fill(1);for(let i=1;i<N;i++)E[i]=E[i-1]*g%p;
   assert(E[N-1]*g%p===1,"order closure");
   const R=new Uint8Array(p);for(let a=1;a<p;a++)R[a*a%p]=1;
   const take=Math.min(ks.length,8,32-bit);
   for(let z=0;z<take;z++){
     const k=ks[(pc*7+z)%ks.length],V=Array.from({length:M},(_,i)=>(E[k*(i+1)%N]+E[(N-k*(i+1)%N)%N]+p-2)%p),bm=(1<<bit)>>>0;
     assert(V.every(v=>v!==0),"nonzero torsion chord");
     for(let i=0;i<M;i++)for(let j=i+1;j<M;j++){
       let a=V[i],b=V[j],t=(a+b+a*b)%p,disc=((t*t-4*a*b)%p+p)%p;
       if(disc){if(R[disc])P[i*M+j]|=bm;else Q[i*M+j]|=bm}
     }bit++
   }
   pc++;p+=2*N;
 }
 let cnt=0;
 // Each candidate triple has a unique least label i and unordered pair j,k>i.
 // Any distinct nonzero quadratic characters at a common specialization contradict
 // the required equality of discriminant squareclasses in Q(zeta_{2N}).
 function consider(i,j,k){
   compatibleWedges++;
   if(j>k)[j,k]=[k,j];
   let h=i*M+j,l=i*M+k,m=j*M+k;
   if(((P[h]|P[l]|P[m])&(Q[h]|Q[l]|Q[m]))!==0)return;
   rawCandidates++;
   if(gcd(N,gcd(i+1,gcd(j+1,k+1)))!==1)return;
   if(primary[i]||primary[j]||primary[k]){
     if(!(primary[i]&&primary[i]===primary[j]&&primary[j]===primary[k]&&order[i]===order[j]&&order[j]===order[k]&&primary[i]>3))return;
   }
   cnt++;survivors.push([N,i+1,j+1,k+1]);
 }
 for(let i=0;i<M;i++){
   const full=new Map(),partial=[];
   for(let j=i+1;j<M;j++){
     let t=i*M+j;assert((P[t]&Q[t])===0,"disjoint sign masks");
     if(((P[t]|Q[t])>>>0)===0xffffffff){
       if(!full.has(P[t]))full.set(P[t],[]);full.get(P[t]).push(j);fullEdges++;
     }else{partial.push(j);partialEdges++}
   }
   // Both incident edges full: same exact signature is necessary.
   for(let J of full.values())for(let a=0;a<J.length;a++)for(let b=a+1;b<J.length;b++)consider(i,J[a],J[b]);
   for(let a=0;a<partial.length;a++){
     let j=partial[a],t=i*M+j;
     // One full and one partial: partial's known signs cannot conflict.
     for(let [s,J] of full)if(((P[t]&(~s))|(Q[t]&s))===0)for(let k of J)consider(i,j,k);
     // Two partial edges: compare only known signs.
     for(let b=a+1;b<partial.length;b++){
       let k=partial[b],u=i*M+k;
       if(((P[t]|P[u])&(Q[t]|Q[u]))===0)consider(i,j,k)
     }
   }
 }
 if(cnt)rows.push([N,cnt]);
}
const expected=[[7,1,2,3],[30,3,5,9],[60,5,6,18],[60,6,18,25]];
assert(JSON.stringify(survivors)===JSON.stringify(expected),"residual mismatch");
assert(maxp===33889&&rawCandidates===209&&partialEdges===156557&&fullEdges===5403123&&compatibleWedges===5892,"census mismatch");
// Analytic final cases in accompanying proof: N=7 all conjugate core radii
// in [1/2,3/2), forcing all core crosses to have every conjugate modulus1.
// Other survivors contain phases 1/10 and 3/10, exact gap1, torsion cross.
console.log(JSON.stringify({PASS:true,CAP,maxp,rows,survivors,rawCandidates,partialEdges,fullEdges,compatibleWedges}));
