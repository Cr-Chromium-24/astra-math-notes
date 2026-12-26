"use strict";
function ck(x,m){if(!x)throw Error(m)}
// Exact Euclidean floor sum: sum_{i=0}^{n-1} floor((ai+b)/m).
function fs(n,m,a,b){let s=0;for(;;){if(a>=m){s+=(n-1)*n*Math.floor(a/m)/2;a%=m}if(b>=m){s+=n*Math.floor(b/m);b%=m}let y=a*n+b;if(y<m)return s;n=Math.floor(y/m);b=y%m;[m,a]=[a,m]}}
function prime(p){if(p%2===0)return p===2;for(let i=3;i*i<=p;i+=2)if(p%i===0)return false;return p>1}
function good(p,d,e){for(let k=Math.floor(p/3)+1;k<=(p-1)/2;k++){let x=d*k%p,y=e*k%p;if((3*x<p||3*x>2*p)&&(3*y<p||3*y>2*p))return true}return false}
let pairTests=0,primes=0,ratioTests=0,fail=[],maxcand=0;
for(let p=5;p<=19000;p+=2)if(prime(p)){
 primes++;let l=Math.floor(p/3)+1,h=(p-1)/2,n=h-l+1,cs=[];
 for(let d=2;d<=h;d++){
  let k=d*l,count=fs(n,p,d,k+p-l)-fs(n,p,d,k+l-1);
  ck(Number.isInteger(count)&&count>=0&&count<=n,"count bounds");
  if(p<=101){let c=0;for(let j=l;j<=h;j++){let z=d*j%p;if(z>=l&&z<=p-l)c++}ck(c===count,"floor count")}
  cs.push([d,count]);ratioTests++
 }
 cs.sort((a,b)=>b[1]-a[1]);let cand=0;
 for(let i=0;i<cs.length&&2*cs[i][1]>=n;i++)for(let j=i;j<cs.length&&cs[i][1]+cs[j][1]>=n;j++){
  let d=cs[i][0],e=cs[j][0];pairTests++;cand++;if(!good(p,d,e))fail.push([p,Math.min(d,e),Math.max(d,e)]);
 }maxcand=Math.max(maxcand,cand)
}
const target=[[11,3,4],[13,3,4],[17,3,4],[17,4,5],[23,6,7],[29,3,4]];
ck(JSON.stringify(fail)===JSON.stringify(target),"exception list");
ck(primes===2156&&ratioTests===9567978&&pairTests===4892&&maxcand===15,"scan counts");
// Normalize the nonsquare coefficient at each exceptional p.
function menu(p){let r=(p-1)/2,S=new Set;for(let i=0;i<=r;i++)S.add(i*i%p);
 let N=1;while(S.has(N))N++;
 let D=[];for(let h=0;h<p;h++){let z=(4+N*h*h)%p,d=-1;for(let j=0;j<=r;j++)if(j*j%p===z)d=j;D.push(d)}return {N,D};
}
for(let [p,d,e] of target){let D=menu(p).D;if(p===17&&d===3&&e===4){ck(D.includes(d)&&D.includes(e),"sole exception real");continue}ck(!D.includes(d)||!D.includes(e),"arithmetic removes other exception");}
// p17: common coarse class, actual pair graph K5 minus outsider pair.
const p=17,{N,D}=menu(17),mod=x=>(x%p+p)%p;
ck(N===3&&JSON.stringify(D)===JSON.stringify([2,-1,4,-1,1,-1,-1,7,3,3,7,-1,-1,1,-1,4,-1]),"p17 menu");
let paths=[],edges=[];for(let i=0;i<3;i++){paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);for(let j=i+1;j<5;j++)edges.push([i,j])}
let valid=0,path=0,tri=0;
for(let b=0;b<p;b++)for(let c=0;c<p;c++)for(let d=0;d<p;d++)for(let e=0;e<p;e++){
 let V=[0,b,c,d,e],w=(i,j)=>D[mod(V[i]-V[j])];
 if(edges.some(([i,j])=>w(i,j)<0))continue;valid++;
 if(paths.some(([i,j,k])=>good(p,w(i,j),w(i,k)))){path++;continue}
 let core=new Set(V.slice(0,3));if(core.size===1){tri++;continue}
 if(core.size===2){
  // Take one actual cross joining the two different core labels.
  let u=V[0]===V[1]?w(0,2):w(0,1);
  ck(u>=0&&u!==1&&good(p,u,0),"core pair not bad");tri++;continue;
 }throw Error("uncovered fine labels "+V);
}
ck(valid===909&&path===899&&tri===10,"p17 counts");
console.log(JSON.stringify({PASS:true,primes,ratioTests,pairTests,maxcand,fail,p17:{valid,path,tri}}));
