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

const R=[[20,3,[10]],[20,7,[10]],[20,9,[10]],[21,8,[14]],[22,3,[11]],[22,5,[11]],[22,7,[11]],[22,9,[11]],[24,5,[12]],[24,7,[12]],[24,11,[12]],[25,2,[10]],[25,12,[10]],[26,3,[13]],[26,5,[13]],[26,7,[13]],[26,9,[13]],[26,11,[13]],[28,3,[14]],[28,9,[14]],[28,13,[14]],[30,7,[10,15]],[30,11,[10,15]],[30,13,[10,15]],[33,10,[11,22]],[34,13,[17]],[36,5,[12,18]],[36,7,[12,18]],[36,11,[12,18]],[36,13,[12,18]],[36,17,[12,18]],[39,7,[13]],[39,11,[13]],[42,5,[14,21]],[42,11,[14,21]],[42,13,[14,21]],[42,17,[14,21]],[42,19,[14,21]],[48,7,[12,16,24]],[48,11,[12,16,24]],[48,13,[12,16,24]],[48,17,[12,16,24]],[50,7,[10]],[50,9,[10]],[50,11,[10]],[52,9,[13]],[52,23,[13]],[56,13,[14]],[60,7,[10,12,15,20]],[60,11,[10,12,15,20]],[60,13,[10,12,15,20]],[60,17,[10,12,15,20]],[60,19,[10,12,15,20]],[60,23,[10,12,15,20]],[60,29,[10,12,15,20]],[70,3,[10,14]],[70,9,[10,14]],[70,11,[10,14]],[70,13,[10,14]],[70,17,[10,14]],[70,19,[10,14]],[70,23,[10,14]],[70,27,[10,14]],[70,29,[10,14]],[70,31,[10,14]],[70,33,[10,14]],[75,11,[10]],[75,34,[10]],[84,5,[12,14,21]],[84,11,[12,14,21]],[84,17,[12,14,21]],[84,23,[12,14,21]],[84,29,[12,14,21]],[84,41,[12,14,21]],[85,13,[10,17]],[96,29,[12,16]],[96,43,[12,16]],[105,41,[10,14]],[114,11,[19]],[114,31,[19]],[120,11,[10,12,15,20]],[120,43,[10,12,15,20]],[120,53,[10,12,15,20]],[126,47,[14,21]],[126,55,[14,21]],[126,59,[14,21]],[130,57,[10,13]],[132,13,[11,12,22]],[132,23,[11,12,22]],[132,29,[11,12,22]],[132,41,[11,12,22]],[132,43,[11,12,22]],[132,61,[11,12,22]]];
const lcm=(a,b)=>a/gcd(a,b)*b;
function phi(B){let s=0;for(let k=1;k<=B;k++)if(gcd(k,B)===1)s++;return s}
let maxModerate=0,ct=0;
for(let B=1;B<=408;B++){let p=phi(B);for(let n=13;n<=1632;n++)if((n<=4*B||n<=24)&&p<=2*(Math.floor(4*B/n)+1)){ct++;maxModerate=Math.max(maxModerate,n*B);}}
if(maxModerate>33168)throw Error("moderate bound");
let triples=0,geom=0,misses=[];
for(let [N,c,ns] of R)for(let n of ns)for(let d=1;2*d<=n;d++)if(gcd(d,n)===1 && d*N!==n && d*N!==c*n){
 triples++;let L=lcm(N,n),hit=false;for(let k=1;k<L;k++)if(gcd(k,L)===1){geom++;
  if(conflict(rad(k*d,n),rad(k,N),rad(k*c,N))){hit=true;break}
 }
 if(!hit)misses.push([N,c,n,d]);
}
const expected=[[20,9,10,1],[24,11,12,1],[28,13,14,1],[30,11,10,1],[36,17,18,1],[42,11,21,1],[42,13,14,1],[42,19,21,2],[48,17,16,1],[60,19,20,1],[60,29,15,1]];
if(JSON.stringify(misses)!==JSON.stringify(expected)||misses.some(([N,c,n,d])=>lcm(N,n)>512))throw Error("moderate residual");
console.log(JSON.stringify({PASS:true,endpointPairs:R.length,maxModerate,ct,triples,geom,cache:cache.size,coveredByPriorN512:misses,maxJoint:Math.max(...misses.map(([N,c,n,d])=>lcm(N,n)))}));
