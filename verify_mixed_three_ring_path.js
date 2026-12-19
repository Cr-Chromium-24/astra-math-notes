// Dependency-free exact one-sided sieve, Node.js. All Number multiplications
// involving residues use primes below 50,000,000, so every integer calculation
// involving a sum of at most three unreduced products stays below 2^53. The rational
// bounds in the initial Galois screen use BigInt only.
"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,mod=(a,p)=>(a%p+p)%p;
function prime(p){if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true}
function power(a,k,p){let z=1;while(k){if(k%2)z=z*a%p;a=a*a%p;k=Math.floor(k/2)}return z}function inverse(a,p){if(!a)throw Error("zero inverse");return power(a,p-2,p)}function primef(n){let z=[];for(let k=2;k*k<=n;k++)if(n%k==0){z.push(k);while(n%k==0)n/=k}if(n>1)z.push(n);return z}
function setup(N,which,m,a,n,b){let P=1;for(let p=N+1;;p+=N){if(!prime(p))continue;if(--which==0){P=p;break}}if(P>=50000000)throw Error("large p");let f=primef(N),z;for(let i=2;;i++){z=power(i,(P-1)/N,P);if(f.every(t=>power(z,N/t,P)!=1))break}let rad=(m,a)=>{let t=power(z,N/(2*m)*a,P),den=mod(t-inverse(t,P),P);return power(z,N/4,P)*inverse(den,P)%P};let A=rad(m,a),B=rad(n,b),a2=A*A%P,b2=B*B%P,K=mod(a2-b2,P);if(!K||a2==1)throw Error("bad prime fixture");let xx=new Uint32Array(N/2+1);xx[0]=2;xx[1]=mod(z+inverse(z,P),P);for(let i=2;i<xx.length;i++)xx[i]=mod(xx[i-1]*xx[1]-xx[i-2],P);let kah=K*K%P,ax=a2*mod(b2-1,P)%P,bx=A*B%P*mod(2-a2-b2,P)%P,cx=b2*mod(a2-1,P)%P;function good(i,j){let X=xx[i],Y=xx[j];return (kah+ax*(X*X%P)+bx*(X*Y%P)+cx*(Y*Y%P))%P==0};return{P,xx,A,B,a2,b2,K,good}}
function doPair(R){let [m,a,n,b,M]=R,found={};for(let D of [10,12,16]){let N=D*M,S=setup(N,1,m,a,n,b),T=setup(N,2,m,a,n,b),W=setup(N,3,m,a,n,b);let{P,xx,A,B,a2,b2}=S,rev=new Int32Array(P),sq=new Int32Array(P);for(let j=0;j<xx.length;j++)rev[xx[j]]=j+1;for(let j=0;j<=P/2;j++)sq[j*j%P]=j+1;let H=(P+1)/2,ib=inverse(B,P),ip=inverse(mod(a2-1,P),P);for(let i=0;i<xx.length;i++){let S=A*xx[i]%P,y=sq[mod(S*S-4*(a2-1),P)]-1;if(y<0)continue;for(let t of [y,-y]){let r=mod((S+t)*H,P),ri=mod(S-r,P)*ip%P,Y=mod(r*r+b2-1,P)*ri%P*ib%P,j=rev[Y]-1;if(j<0||!T.good(i,j)||!W.good(i,j))continue;const get=(u)=>{let den=N/gcd(N,2*u),num=(2*u/gcd(N,2*u))%den;return [Math.min(num,den-num),den]};let U=get(i),V=get(j);if(V[1]%m!==0)continue;if(U[1]%m!==0&&U[1]%n!==0)continue;if(U[1]%m!==0&&V[1]%n!==0)continue;found[[...U,...V]]=[...U,...V]}}}return Object.values(found)}
function rationalBounds(m,a){
 const Q=(x,y=1n)=>[x,y],mul=([a,b],[c,d])=>Q(a*c,b*d),
 add=([a,b],[c,d])=>Q(a*d+b*c,b*d),pow=(x,n)=>{let r=Q(1n);for(let i=0;i<n;i++)r=mul(r,x);return r};
 let x=Q(333n*BigInt(a),106n*BigInt(m)),y=Q(355n*BigInt(a),113n*BigInt(m));
 // 333/106 < pi < 355/113. For z=pi*a/m between x,y:
 // z-z^3/6+z^5/120-z^7/5040 <= sin z <= z-z^3/6+z^5/120.
 let lo=add(add(x,mul(pow(y,3),Q(-1n,6n))),add(mul(pow(x,5),Q(1n,120n)),mul(pow(y,7),Q(-1n,5040n))));
 let hi=add(add(y,mul(pow(x,3),Q(-1n,6n))),mul(pow(y,5),Q(1n,120n)));
 if(lo[0]<=0n)throw Error("nonpositive lower bound");
 return [[hi[1],2n*hi[0]],[lo[1],2n*lo[0]]]
}
function reps(){
 const fold=(i,N)=>Math.min(i%N,N-i%N),R={},as=[],reps=new Map();
 for(let m=2;m<=77;m++)for(let a=1;a<=m/2;a++)if(gcd(a,m)==1){as.push([m,a]);R[[m,a]]=rationalBounds(m,a)}
 const apart=([a,b],[c,d])=>a*d-c*b>2n*b*d;let good=0;
 for(let i=0;i<as.length;i++)for(let j=0;j<i;j++){
  let [m,a]=as[i],[n,b]=as[j];if((m+n)%2===0)continue;if(m%2===0){[m,n]=[n,m];[a,b]=[b,a]};let L=lcm(m,n),best=Infinity,pair=null,ok=true;
  for(let k=1;k<L;k++)if(gcd(k,L)==1){
   let A=fold(k*a,m),B=fold(k*b,n),u=R[[m,A]],v=R[[n,B]];
   if(apart(u[0],v[1])||apart(v[0],u[1])){ok=false;break}
   if(m==n&&A<B)[A,B]=[B,A];let key=100*A+B;
   if(key<best){best=key;pair=[m,A,n,B,lcm(4*L,210)]}
  }
  if(ok){good++;reps.set([m,n,best].join(),pair)}
 }
 if(as.length!==916||good!==314||reps.size!==58)throw Error("order table");
 return [...reps.values()]
}

let Z=[];for(let R of reps())for(let h of doPair(R))Z.push(R.slice(0,4).concat(h));
const words=[[[15,1,6,1,1,15,7,30],["001100110011001100120110011021","000011111000001111100200111110","122222222222222222212022222202"]],[[15,1,6,1,2,15,1,30],["001100110011001100110011001122","011111000001111100000111110000","220022221122220021221200222211"]]];
if(Z.map(x=>x.join()).sort().join(';')!==words.map(x=>x[0].join()).sort().join(';'))throw Error('resonance table');
for(let [[m,a,n,b,d,D,e,E],[A,B,C]] of words){let N=lcm(lcm(m,n),lcm(D,E));if(![A,B,C].every(w=>w.length===N&&/^[012]+$/.test(w)))throw Error('length');for(let i=0;i<N;i++)if(A[i]===A[(i+N*a/m)%N]||B[i]===B[(i+N*b/n)%N]||A[i]===C[i]||A[i]===C[(i+N*d/D)%N]||B[i]===C[i]||B[i]===C[(i+N*e/E)%N])throw Error('word invalid');}
for(let n=67;n<=800;n++){let phi=0;for(let a=1;a<=n;a++)if(gcd(a,n)===1)phi++;if(phi<=20)throw Error('order cutoff');}
console.log('916 self radii; 314 pairs; 58 Galois panels; 2 modular survivors; 2 verified words; cubic mixed path complete');
