/* Exact arithmetic verification of finite middle-order torsion panels.
   All trigonometric bounds use fixed point BigInts, no floating point. */
const S=10n**50n;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
function ceil(a,b){return (a+b-1n)/b;}
function atanInv(q){q=BigInt(q);let lo=0n,hi=0n;
 for(let k=0;k<=50;k++){let d=BigInt(2*k+1)*q**BigInt(2*k+1);
  let f=S/d,c=ceil(S,d);if(k%2){lo-=c;hi-=f}else{lo+=f;hi+=c}
  if(k===49)var L=lo;
 }return [L,hi];
}
let [a,b]=atanInv(5),[c,d]=atanInv(239);
const PI=[16n*a-4n*d,16n*b-4n*c];if(!(PI[0]>3n*S && 7n*PI[1]<22n*S))throw Error("pi");
function sinFP(x,K,lower){let z=0n,f=1n;
 for(let k=0;k<=K;k++){let j=2*k+1;
  if(k)f*=BigInt(j*(j-1));
  let num=x**BigInt(j),den=f*S**BigInt(j-1);
  let l=num/den,u=ceil(num,den);
  z+= k%2 ? -(lower?u:l) : (lower?l:u);
 }return z;
}
let cache=new Map;
function rad(p,N){
 p=(p%N+N)%N;p=Math.min(p,N-p);
 if(!p)throw Error("zero phase");
 const g=gcd(p,N);p/=g;N/=g;const key=p+"/"+N;if(cache.has(key))return cache.get(key);
 let s;
 if(2*p===N)s=[S,S];
 else{let x=PI[0]*BigInt(p)/BigInt(N),y=ceil(PI[1]*BigInt(p),BigInt(N));
  if(!(2n*y<PI[0]))throw Error("monotonic");
  s=[sinFP(x,15,true),sinFP(y,16,false)];
 }
 if(!(s[0]>0n && s[1]>=s[0]))throw Error("sin");
 // Radius scaled by S. If sin true in [s0/S,s1/S], radius*S in [S²/(2s1), S²/(2s0)].
 let ans=[S*S/(2n*s[1]),ceil(S*S,2n*s[0])];cache.set(key,ans);return ans;
}
function gap(A,B){return [A[0]>B[1]?A[0]-B[1]: B[0]>A[1]?B[0]-A[1]:0n, A[1]-B[0]>B[1]-A[0]?A[1]-B[0]:B[1]-A[0]]}
function conflict(mid,E,F){let G=[gap(mid,E),gap(mid,F),gap(E,F)];
 return G.some(x=>x[0]>S) && (G.some(x=>x[1]<S) || (mid[1]<E[0]&&mid[1]<F[0]) || (mid[0]>E[1]&&mid[0]>F[1]));
}
let finite=0,checks=0,table=[];
for(let n of [11,13,15,17,19])for(let c=2;2*c<=n;c++)if(gcd(c,n)===1){
 let N=2*n,hit=0;finite++;
 for(let k=1;k<N;k++)if(gcd(k,N)===1){checks++;
  if(conflict(rad(k,n),rad(k*c,n),rad(k,N))){hit=k;break}
 }if(!hit)throw Error("finite panel "+n+","+c);table.push([n,c,hit]);
}
let misses=[],tries=0,maxtries=0,nmax=0;
for(let n=21;n<=216000;n+=2){let N=2*n,lo=Math.ceil(N/12),hi=Math.floor(N/10),hit=0,count=0;
 for(let k=lo;k<=hi;k++){tries++;count++;if(gcd(k,N)===1){hit=k;break}}
 if(!hit)misses.push(n);if(count>maxtries){maxtries=count;nmax=n}
}
const expected=[21,23,25,31,33,35,43,45,51,55,81,85];
if(JSON.stringify(misses)!==JSON.stringify(expected))throw Error("census");
let exceptions=[];
for(let n of misses){let N=2*n,hit=0;
 for(let k=1;k<N;k++)if(gcd(k,N)===1){checks++;
 // phases are middle 1/n, third 1/(2n), equal-order endpoint (n-1)/(2n)
  if(conflict(rad(k,n),rad(k*(n-1)/2,n),rad(k,N))){hit=k;break}
 }if(!hit)throw Error("exception "+n);exceptions.push([n,hit]);
}
console.log(JSON.stringify({finite,checks,table,misses,exceptions,tries,maxtries,nmax,cache:cache.size})+" PASS");
