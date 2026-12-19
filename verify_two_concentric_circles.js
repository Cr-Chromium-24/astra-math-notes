"use strict";
const gcd=(a,b)=>b?gcd(b,a%b):a;
const lcm=(a,b)=>a/gcd(a,b)*b;
function phi(n){let h=0;for(let i=1;i<=n;i++)if(gcd(i,n)===1)h++;return h}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function factors(n){let ds=[];for(let d=2;d*d<=n;d++)if(n%d===0){ds.push(d);while(n%d===0)n/=d}if(n>1)ds.push(n);return ds}
function pow(a,n,p){let b=1;for(;n;n=Math.floor(n/2)){if(n%2)b=b*a%p;a=a*a%p}return b}
function data(L,lower){let p=1+L*Math.ceil(lower/L);while(!prime(p))p+=L;
 if(3*p*p>=Number.MAX_SAFE_INTEGER)throw Error('large');
 const F=factors(L);let z;for(let b=2;b<p;b++){let r=pow(b,(p-1)/L,p);if(F.every(d=>pow(r,L/d,p)!==1)){z=r;break}}
 if(z===undefined||pow(z,L,p)!==1)throw Error('order');
 let Z=[1];for(let i=1;i<L;i++)Z.push(Z[i-1]*z%p);
 let cos=new Map();for(let q=0;2*q<=L;q++){let s=(Z[q]+Z[(L-q)%L])%p;if(cos.has(s))throw Error('collision');cos.set(s,q)}
 return {p,Z,cos}}
const tables=new Map();
function cand(m,a,n,b){let L=24*lcm(m,n);if(!tables.has(L)){const f=data(L,20000);tables.set(L,[f,data(L,f.p+30000)])}
 let prev=-1;
 for(let t of tables.get(L)){const {p,Z,cos}=t;let i=a*L/(2*m),j=b*L/(2*n);
 let s=(p+Z[i]-Z[L-i])%p,w=(p+Z[j]-Z[L-j])%p;
 if(!Number.isInteger(i)||!Number.isInteger(j)||!s||!w)throw Error('self');
 let v=(s*pow(w,p-2,p)+w*pow(s,p-2,p)+s*w)%p;
 let q=cos.get(v);if(q===undefined||prev!==-1&&q!==prev)return null;prev=q}
 let q=prev,d=gcd(L,2*q);
 if(q===0||2*q===L||((L/m*a)%d!==0&&(L/n*b)%d!==0))return null;
 let h=gcd(q,L);return [q/h,L/h]}

const largeExpected=[[20,15],[25,20],[35,30]];
const cases=[[9,1,9,2,1,9],[9,1,9,4,1,18],[9,2,9,4,5,18],[12,1,6,1,1,24],[12,5,6,1,5,24],[15,1,10,1,1,20],[15,2,10,3,3,20],[15,4,10,1,1,20],[15,7,10,3,7,20]];
const words=[["010121202","221002110"],["010121202","222000111"],["011200122","100022211"],["010201020102","221122112211"],["002011211020","210220122112"],["011001100110011001100210220120","120212021202120212021102011202"],["000011210010110100121100001221","121202021202021212010212120102"],["010000101211210100000010121121","121212020102021212121202010202"],["000002020101011111111010102020","121211111212120202020202020202"]];
function main(){
 let large=[];for(let m=20;m<=134;m++)for(let n=m-6;n<m;n++)if(phi(n)<=2*phi(gcd(m,n)))large.push([m,n]);
 if(JSON.stringify(large)!==JSON.stringify(largeExpected))throw Error("large list");
 let surv=[];for(let m=2;m<=35;m++)for(let n=2;n<=m;n++){
  if(m>=20&&!large.some(([M,N])=>m===M&&n===N))continue;
  for(let a=1;2*a<=m;a++)if(gcd(a,m)===1)for(let b=1;2*b<=n;b++)if(gcd(b,n)===1&&(m!==n||a<b)){
   const q=cand(m,a,n,b);if(q)surv.push([m,a,n,b,...q])}}
 if(JSON.stringify(surv)!==JSON.stringify(cases))throw Error("sieve");
 for(let t=0;t<cases.length;t++){const [m,a,n,b,G,h]=cases[t], [A,B]=words[t];
  const N=lcm(lcm(m,n),h/gcd(2*G,h)),u=a*N/m,v=b*N/n,d=2*G*N/h;
  if(A.length!==N||B.length!==N||!/^[012]+$/.test(A+B)||![u,v,d].every(Number.isInteger))throw Error('word');
  for(let i=0;i<N;i++)if(A[i]===A[(i+u)%N]||B[i]===B[(i+v)%N]||A[i]===B[i]||A[i]===B[(i+N-d)%N])throw Error('improper');
 }
 return {large,remainingPairs:cases.length,wordLengths:words.map(([A])=>A.length)}}
console.log(JSON.stringify(main()));

