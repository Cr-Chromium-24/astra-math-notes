"use strict";
// Dependency-free exact Node replay. Rational interval arithmetic uses BigInt.
function gcd(a,b){return b?gcd(b,a%b):a}function lcm(a,b){return a/gcd(a,b)*b}
const cacheR=new Map;function R(a,m){a=a%m;if(2*a>m)a=m-a;if(!a)throw Error('zero');if(2*a===m)return [[1n,2n],[1n,2n]];
let key=a+'/'+m;if(cacheR.has(key))return cacheR.get(key);
function trig(u,v,plus){const A=BigInt(u*a),B=BigInt(v*m),D=plus?9:7;if(2n*A*106n>=333n*B)throw Error('upper argument outside pi/2');
let fac=1n,facD=plus?362880n:5040n,total=0n;for(let k=1;k<=D;k++){fac*=BigInt(k);if(k%2)total+=(k%4===1?1n:-1n)*(facD/fac)*A**BigInt(k)*B**BigInt(D-k);}
return [total,facD*B**BigInt(D)]}
let [L,ld]=trig(333,106,false),[U,ud]=trig(355,113,true);if(L<=0n||U<=0n)throw Error('sin');let val=[[ud,2n*U],[ld,2n*L]];cacheR.set(key,val);return val;}
function diff(x,y){return x[0]*y[1]>x[1]*(y[0]+y[1])}
function sum(x,y){return x[0]*y[1]+y[0]*x[1]<x[1]*y[1]}
function poss(m,a,n,b){let M=lcm(m,n);for(let h=1;h<=M;h++)if(gcd(h,M)===1){let [r,R1]=R(a*h,m),[t,T1]=R(b*h,n);if(diff(r,T1)||diff(t,R1)||sum(R1,T1))return false;}return true;}
function positivePairs(){let out=[];const large=[[20,15],[25,20],[35,30]];for(let m=2;m<=35;m++)for(let n=2;n<=m;n++){if(m>=20&&!large.some(([M,N])=>m===M&&n===N))continue;for(let a=1;a*2<=m;a++)if(gcd(a,m)===1)for(let b=1;b*2<=n;b++)if(gcd(b,n)===1&&(m!=n||a<b))if(poss(m,a,n,b))out.push([m,a,n,b]);}return out;}
const phiMemo=new Map();function divide(f,g){f=f.slice();let q=Array(Math.max(0,f.length-g.length+1)).fill(0n);for(let i=q.length-1;i>=0;i--){q[i]=f[i+g.length-1];for(let j=0;j<g.length;j++)f[i+j]-=q[i]*g[j];}return [q,f.slice(0,g.length-1)]}
function cyclo(n){if(phiMemo.has(n))return phiMemo.get(n);let f=Array(n+1).fill(0n);f[n]=1n;f[0]=-1n;for(let d=1;d<n;d++)if(n%d===0){let [q,r]=divide(f,cyclo(d));if(r.some(x=>x))throw Error('cyclotomic factor');f=q;}phiMemo.set(n,f);return f;}
function exactCross(row){let [m,a,n,b,q,h]=row,N=lcm(lcm(2*m,2*n),h),I=N*a/(2*m),J=N*b/(2*n),K=N*q/h;let f=Array(N).fill(0n);let S=[[I,1],[-I,-1]],T=[[J,1],[-J,-1]],V=[[K,1],[-K,1]];
function add(start,l){function next(e,c,k){if(k===l.length){f[(e%N+N)%N]+=BigInt(c);return;}for(const [E,C] of l[k])next(e+E,c*C,k+1)}next(0,start,0);}
add(1,[V,S,T]);add(-1,[S,S]);add(-1,[T,T]);add(-1,[S,S,T,T]);if(divide(f,cyclo(N))[1].some(x=>x))throw Error('false torsion cross: '+row);}
function pow(a,e,p){let r=1;for(;e;e=Math.floor(e/2)){if(e%2)r=r*a%p;a=a*a%p;}return r}
function prime(p){if(p<2)return false;for(let d=2;d*d<=p;d++)if(p%d===0)return false;return true}
function factors(n){let f=[];for(let i=2;i*i<=n;i++)if(n%i===0){f.push(i);while(n%i===0)n/=i;}if(n>1)f.push(n);return f}
const cache=new Map;function tests(N,K){if(cache.has(N))return cache.get(N);let f=factors(N),ts=[];for(let k=1;ts.length<K;k++){let p=k*N+1;if(!prime(p))continue;if(p*p*3>Number.MAX_SAFE_INTEGER)throw Error('mod overflow');let z;for(let w=2;w<p;w++){z=pow(w,k,p);if(f.every(t=>pow(z,N/t,p)!==1))break}if(pow(z,N,p)!==1)throw Error('order');ts.push({p,z,memo:new Map});}cache.set(N,ts);return ts}
function trace(t,a,b,N){let key=a+'_'+b;if(t.memo.has(key))return t.memo.get(key);let {p,z}=t;
function S(s){let [a,m]=s.split('/').map(Number),k=N*a/(2*m);if(k%1)throw Error('k');return (p+pow(z,k,p)-pow(z,N-k,p))%p}let u=S(a),v=S(b);if(!u||!v)throw Error('zero');let tr=(u*pow(v,p-2,p)+v*pow(u,p-2,p)+u*v)%p,D=(tr*tr+p-4)%p;t.memo.set(key,[tr,D]);return [tr,D];}
function split(t,a,b,N){let [c,d]=trace(t,a,b,N);return d===0||pow(d,(t.p-1)/2,t.p)===1}
function screen(ps,K){return ps.filter(([m,a,b])=>{let N=48*[m,a,b].reduce((c,s)=>lcm(c,+s.split('/')[1]),1);return tests(N,K).every(t=>split(t,m,a,N)&&split(t,m,b,N))})}
const exact=[[5,1,5,2,1,4],[7,1,7,2,1,6],[7,1,7,3,1,6],[7,2,7,3,1,3],[8,1,8,3,1,8],[9,1,9,2,1,9],[9,1,9,4,1,18],[9,2,9,4,5,18],[10,1,6,1,1,10],[10,3,6,1,1,5],[10,1,10,3,0,1],[12,1,6,1,1,24],[12,5,6,1,5,24],[15,1,10,1,1,20],[15,2,10,3,3,20],[15,4,10,1,1,20],[15,7,10,3,7,20]];
for(const r of exact)exactCross(r);
const pairs=positivePairs();if(pairs.length!==109)throw Error('conjugation sieve');
const keys=new Set(exact.map(r=>r.slice(0,4).join(',')));const terms=pairs.filter(r=>!keys.has(r.join(','))).map(([m,a,n,b])=>[a+'/'+m,b+'/'+n]);
if(terms.length!==92)throw Error('nonrational pair coverage');
let panels=[];for(let i=0;i<terms.length;i++)for(let j=0;j<i;j++){let x=terms[i],y=terms[j],m=x.find(t=>y.includes(t));if(m)panels.push([m,x.find(t=>t!==m),y.find(t=>t!==m)]);}
if(panels.length!==1034)throw Error('panels');const left=screen(panels,10),answer=[['1/4','3/10','1/10'],['1/10','1/5','1/4'],['3/10','2/5','1/4']];
if(JSON.stringify(left)!==JSON.stringify(answer))throw Error('cyclotomic splitting');
function cheb(c,n,p){let a=2,b=c;for(let bit of n.toString(2)){let aa=(a*a+p-2)%p,bb=(a*b+p-c)%p,cc=(b*b+p-2)%p;[a,b]=bit==='0'?[aa,bb]:[bb,cc]}return a}
const certs=[[[4,1801,1242,450]],[[10,6961,5940,435],[5,11161,4104,2232]],[[10,4441,1290,555],[5,11161,4104,2232]]];let checked=0;
for(let i=0;i<3;i++){const [m,a,b]=left[i],N=[m,a,b].reduce((n,s)=>lcm(n,2*(+s.split('/')[1])),1);const required=new Set([+m.split('/')[1],...[a,b].map(s=>+s.split('/')[1]).filter(n=>n%2)]);for(const [ord,p,z,t] of certs[i]){if(!required.delete(ord)||!prime(p)||(p-1)%N||pow(z,N,p)!==1||factors(N).some(l=>pow(z,N/l,p)===1)||t%ord===0)throw Error('test constants');let T={p,z,memo:new Map},u=trace(T,m,a,N)[0],v=trace(T,m,b,N)[0];if(cheb(u,2*t,p)!==2||cheb(v,2*t,p)!==2)throw Error('noncollapse');checked++;}if(required.size)throw Error('untested');}
console.log(JSON.stringify({allConjugatePairs:pairs.length,verifiedTorsionPairs:exact.length,nontorsionCandidates:terms.length,panels:panels.length,splitSurvivors:left,noncollapseCertificates:checked}));
