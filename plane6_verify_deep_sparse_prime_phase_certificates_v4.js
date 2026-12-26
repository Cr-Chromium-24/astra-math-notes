"use strict";
// Sparse resultant factors, all possible residue roots, fixed positive H witnesses.
function verify(records){
function ck(x,m){if(!x)throw Error(m)}
const cutoff=1000, norms=[new Set,new Set],cnt=[0,0],max=[0,0];
for(let a=0;a<=8;a++)for(let b=0;b<=8;b++)for(let d=0;d<=8;d++)if(a*a+b*b+d*d>0&&a*a+b*b+d*d<81){
 let x=BigInt(a),y=BigInt(b),z=BigInt(d);
 for(let h of[3n,5n,12n,0n]){let A=h?x*x-y*y+h*z*z:4n*x*x-4n*y*y+3n*z*z,B=h?2n*x*y:8n*x*y,N=A*A+B*B;ck(N>0n&&N<BigInt(2**53),"norm");let n=Number(N);norms[0].add(n);cnt[0]++;max[0]=Math.max(max[0],n)}
 for(let h of[3n,12n,0n,-1n]){let A=h>0?x*x+h*z*z:h===0n?4n*x*x+3n*z*z:x*x+4n*z*z,B=h===0n?8n*x*y:2n*x*y,C=h>0?y*y:h===0n?4n*y*y:y*y-z*z,N=(A*A-C*C)**2n+(2n*A*C-B*B)**2n;ck(N>0n&&N<BigInt(2**53),"norm");let n=Number(N);norms[1].add(n);cnt[1]++;max[1]=Math.max(max[1],n)}
}
ck(cnt[0]===1880&&cnt[1]===1880&&norms[0].size===1014&&norms[1].size===1251&&max[0]===614656&&max[1]===377801998336,"norm counts");
let lim=1;while(lim*lim<Math.max(...max))lim++;let sieve=new Uint8Array(lim+1),small=[];for(let i=2;i<=lim;i++)if(!sieve[i]){small.push(i);if(i*i<=lim)for(let j=i*i;j<=lim;j+=i)sieve[j]=1}
let primes=[new Set,new Set];for(let t=0;t<2;t++)for(let N of norms[t]){let n=N;for(let p of small){if(p*p>n)break;if(n%p===0){primes[t].add(p);while(n%p===0)n/=p}}if(n>1)primes[t].add(n)}
let lists=primes.map((s,t)=>[...s].filter(p=>p>cutoff&&p<=190512&&p%(t?8:4)===1).sort((a,b)=>a-b));
ck(lists[0].length===257&&lists[1].length===325,"sparse primes");
// BigInt modular arithmetic. The Tonelli-Shanks routine only supplies roots
// of c; exact square checks and degree/root counts ensure completeness.
function mod(a,p){let x=a%p;return x<0n?x+p:x}
function pow(a,n,p){let r=1n;a=mod(a,p);while(n){if(n&1n)r=r*a%p;n>>=1n;a=a*a%p}return r}
function sqrt(a,p){a=mod(a,p);if(a===0n)return 0n;if(pow(a,(p-1n)/2n,p)!==1n)return null;let Q=p-1n,S=0;while(Q%2n===0n){Q/=2n;S++}if(S===1)return pow(a,(p+1n)/4n,p);let z=2n;while(pow(z,(p-1n)/2n,p)!==p-1n)z++;let c=pow(z,Q,p),x=pow(a,(Q+1n)/2n,p),t=pow(a,Q,p),m=S;while(t!==1n){let i=1,v=t*t%p;while(v!==1n){v=v*v%p;i++;ck(i<m,"sqrt")}let b=pow(c,1n<<BigInt(m-i-1),p);x=x*b%p;c=b*b%p;t=t*c%p;m=i}return x}
let cert=new Map;for(let row of records){ck(row.length===7&&row.every(Number.isSafeInteger),"cert row");let k=row.slice(0,4).join(",");ck(!cert.has(k),"duplicate");cert.set(k,row.slice(4).map(BigInt))}
let tested=[0,0];
for(let t=0;t<2;t++)for(let n of lists[t]){let p=BigInt(n),i=sqrt(-1n,p);ck(i!==null&&i*i%p===p-1n,"i");let roots=[i,p-i];if(t){let z=sqrt(i,p),w=sqrt(-i,p);ck(z!==null&&w!==null&&z*z%p===i&&w*w%p===p-i,"eight roots");roots=[z,p-z,w,p-w]}ck(new Set(roots).size===(t?4:2),"root count");
 for(let c of roots)for(let tag=0;tag<4;tag++){
  let q=mod(tag===0?-3n:tag===1?c*c-4n:tag===2?-12n:-3n*pow(4n,p-2n,p),p),k=[t,n,Number(c),tag].join(",");
  ck(q!==0n,"nonzero delta");
  if(pow(q,(p-1n)/2n,p)!==1n){ck(!cert.has(k),"nonsquare row");continue}
  ck(cert.has(k),"missing witness "+k);let[d,u,v]=cert.get(k);cert.delete(k);ck(d>0n&&2n*d<p&&d*d%p===q,"delta root");
  ck(v!==0n||tag>=2,"ordinary delta requires both targets");for(let [m,tag0]of(v===0n?[[u,0]]:[[u,0],[v,1]])){ck(m>0n&&m<p&&3n*m>p&&3n*m<2n*p,"first self");let a=m*c%p;ck(3n*a>p&&3n*a<2n*p,"second self");let x=m*d%p,dist=x<p-x?x:p-x;ck(tag0===0?6n*dist<p:3n*dist>p,"delta phase")}
  tested[t]++;
 }
}
ck(cert.size===0&&records.length===5370&&tested[0]===1624&&tested[1]===3746,"all certificates");
console.log(JSON.stringify({PASS:true,norms:norms.map(x=>x.size),max,primeCounts:lists.map(x=>x.length),tested,certificates:records.length}));
}
if(typeof require==="function"){let fs=require("fs"),path=require("path"),r=[];for(let i=0;i<7;i++)r.push(...JSON.parse(fs.readFileSync(path.join(__dirname,"plane6_deep_sparse_prime_phase_certificates_v4_part"+i+".json"),"utf8")));verify(r)}
