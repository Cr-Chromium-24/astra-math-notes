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

/* Large repeated-endpoint affine patterns, exact interval and finite primitive replay. */
const GRID=4096,M=4096,Q=1000000n,Qn=1000000;
let low=new Float64Array(GRID/2+1),high=new Float64Array(GRID/2+1);high[0]=Infinity;
for(let i=1;i<=GRID/2;i++){let R=rad(i,GRID);low[i]=Number(R[0]*Q/S);high[i]=Number(ceil(R[1]*Q,S));}
function centered(x,D){let p=(x%D+D)%D;return Math.min(p,D-p);}
function phaseBound(F,i){let [p,q,r,s]=F,D=M*q*s,x=p*i*s+r*M*q,y=x+p*s,lo=Math.min(x,y),hi=Math.max(x,y);
 let aa=Math.min(centered(lo,D),centered(hi,D)),bb=Math.max(centered(lo,D),centered(hi,D));
 if(Math.ceil(lo/D)*D<=hi)aa=0;
 let k=Math.ceil(2*lo/D);if(k%2===0)k++;if(k*D<=2*hi)bb=D/2;
 let l=Math.min(GRID/2,Math.ceil(GRID*bb/D)),h=Math.floor(GRID*aa/D);
 return [low[l],high[h]];
}
function GG(A,B){return [Math.max(A[0]-B[1],B[0]-A[1],0),Math.max(A[1]-B[0],B[1]-A[0])]}
function badBox(P,i){let [m,e,f]=P.F.map(F=>phaseBound(F,i)),g=[GG(m,e),GG(m,f),GG(e,f)];
 return (g[2][0]>Qn&&g[2][1]<2*Qn)||(g.some(x=>x[0]>Qn)&&(g.some(x=>x[1]<Qn)||(m[1]<e[0]&&m[1]<f[0])||(m[0]>e[1]&&m[0]>f[1])));
}
function findInterval(P){let best=[0,0],start=-1;for(let i=0;i<=M;i++){
 if(i<M&&badBox(P,i)){if(start<0)start=i;}
 else if(start>=0){if(i-start>best[1]-best[0])best=[start,i];start=-1;}
 }return best;
}
function isPrime(p){for(let i=2;i*i<=p;i++)if(p%i===0)return false;return p>=2;}
function threshold(D,l,h){let W=BigInt(h-l),Db=BigInt(D*M),P=1n,A=1n,Z=1n,prime=1,last;
 while(W*A<=Db*Z){last=[P,A,Z];do prime++;while(!isPrime(prime)||D%prime===0);P*=BigInt(prime);A*=BigInt(prime-1);Z*=2n;}
 let [p,a,z]=last;return Number(Db*z*p/(W*a)+1n);
}
function apHit(L,D,l,h){let lo=Math.floor(l*L/M)+1,hi=Math.ceil(h*L/M)-1,k=lo+((1-lo)%D+D)%D;for(;k<=hi;k+=D)if(gcd(k,L)===1)return true;return false;}

/* Generic three-core large middle order, A=2 phase patterns. */
let patterns=[],excludedSame=0;
for(let B of [2,3,4,6])for(let a=1;a<B;a++)for(let b=1;b<B;b++)for(let j=0;j<B;j++){
 if(a===b&&j===0){excludedSame++;continue}
 patterns.push({B,a,b,j,D:B,F:[[B,1,0,1],[a,1,0,1],[b,1,j,B]]});
}
let minwidth=M,maxL=0;
for(let P of patterns){let [l,h]=findInterval(P);if(l===h)throw Error("no interval "+JSON.stringify(P));P.l=l;P.h=h;P.T=threshold(P.D,l,h);minwidth=Math.min(minwidth,h-l);maxL=Math.max(maxL,P.T);}
if(patterns.length!==189||excludedSame!==11||minwidth!==71||maxL!==9625)throw Error("general interval census");
let ph=new Int32Array(maxL+1);for(let i=0;i<=maxL;i++)ph[i]=i;for(let p=2;p<=maxL;p++)if(ph[p]===p)for(let i=p;i<=maxL;i+=p)ph[i]-=ph[i]/p;
let panels=0,intervalHits=0,via512=0,exact=0,geom=0,misses=[];
for(let P of patterns){let {B,a,b,j}=P;
 for(let n=Math.max(25,4*B+1);n*B<P.T;n++){let L=n*B;
  if(ph[L]!==2*ph[n])continue;
  let c=b+j*n;if(c===a||c===L-a||c===B||c===L-B||a===B||c===0||c===L)continue;
  panels++;
  if(L<=512){via512++;continue;}
  if(apHit(L,B,P.l,P.h)){intervalHits++;continue;}
  exact++;let hit=false;for(let k=1;k<L;k++)if(gcd(k,L)===1){geom++;
   if(conflict(rad(k*B,L),rad(k*a,L),rad(k*c,L))){hit=true;break}
  }if(!hit)misses.push([B,a,b,j,n,P.l,P.h,P.T]);
 }
}
if(panels!==18412||intervalHits!==12569||via512!==5843||exact!==0||misses.length)throw Error("general finite census");
console.log(JSON.stringify({PASS:!misses.length,patterns:patterns.length,excludedSame,minwidth,maxL,panels,intervalHits,via512,exact,geom,misses,cache:cache.size,intervals:patterns.map(({B,a,b,j,l,h,T})=>({B,a,b,j,l,h,T}))}));
