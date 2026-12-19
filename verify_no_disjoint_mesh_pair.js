"use strict";
// Complete exact disjoint-mesh candidate elimination following the small-prime and two-direction lemmas.

const nv=([a,b])=>a*a+a*b+b*b,dt=([a,b],[c,d])=>2*a*c+a*d+b*c+2*b*d,ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1]],rt=([a,b])=>[-b,a+b],mult=([a,b],[c,d])=>[a*c-b*d,b*c+(a+b)*d],jj=([a,b])=>[-a-2*b,2*a+b];
const H=[];let ju=[1,0];for(let k=0;k<6;k++){H.push(ju);ju=rt(ju);}

const gcd=(a,b)=>b?gcd(b,a%b):a;
const fac=n=>{let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){let k=0;while(n%p===0){k++;n/=p}a.push([p,k]);}if(n>1)a.push([n,1]);return a;};
function Ns(){let ns=[];for(let n=2;n<=3608;n++){let f=fac(n);if(f.some(([p])=>p%3!==1))continue;let t=f.reduce((x,[,k])=>x*(k+1),1);if(t<3||n>=451*t)continue;ns.push(n);}return ns;}
function floorSqrt(v){let lo=0,hi=v+1;while(lo+1<hi){let k=Math.floor((lo+hi)/2);if(k*k<=v)lo=k;else hi=k;}return lo;}function rationalPairs(N){let rad=[];for(let x=1;x*x<4*N;x++)for(let y=0;x*x+x*y+y*y<4*N;y++){let n=nv([x,y]),q=3*n,z=4*N-n,g=gcd(q,z);q/=g;z/=g;let u=floorSqrt(q),v=floorSqrt(z);if(u*u!==q||v*v!==z)continue;
for(const s of [-1,1]){let [i,j]=ad([x*u,y*u],jj([x,y]).map(k=>k*s*v)),b=2*u,G=gcd(gcd(Math.abs(i),Math.abs(j)),b);i/=G;j/=G;b/=G;
 if(b===1)continue;
 const mod=(i,b)=>(i%b+b)%b;
 let key=[mod(i,b),mod(j,b),b]+'';
 rad.push([key,[i,j,b],[x,y],s]);}}
 return rad;}

function cosets(N){
 const C=new Map(),mod=(i,b)=>(i%b+b)%b;
 for(let [_,u,d] of rationalPairs(N)){
 let b=u[2];for(let v of [[u[0],u[1]],[u[0]-b*d[0],u[1]-b*d[1]]])for(let k=0;k<6;k++){
 let h=[mod(v[0],b),mod(v[1],b),b]+'';
 if(!C.has(h))C.set(h,new Set);C.get(h).add(v+'');v=rt(v);}}
 const keep=[];let done=new Set;for(let [h,S] of C)if(S.size>=3&&!done.has(h)){let [i,j,b]=h.split(',').map(Number),v=[i,j];
 for(let k=0;k<6;k++){done.add([mod(v[0],b),mod(v[1],b),b]+'');v=rt(v);}
 keep.push({h,b,S:[...S].map(z=>z.split(',').map(Number))});}return keep;
}

function genab(N){let out=[];for(let x=1;x<=N&&x*x<=N;x++)for(let y=0;x*x+x*y+y*y<=N;y++)if(nv([x,y])===N&&gcd(x,y)===1){
 let a=[x,y],b=[x+y,-y];out.push([a,b]);}return out;}
function apoints(N,a,b,cs){
 const {S,h}=cs,den=cs.b;const d=(x,y)=>sb(x,y).map(v=>v/den),ds=S.map(u=>d(S[0],u));
 function idx(v){let z=mult(v,[a[0]+a[1],-a[1]]);return z.map(i=>(i%N+N)%N);}
 const m=new Map;for(let k=0;k<N;k++){let q=b.map(y=>k*y);m.set(idx(q)+'',q);}
 if(m.size!==N||ds.some(v=>!v.every(Number.isInteger)))throw Error("residue indexing");const base=ds.map(k=>m.get(idx(k)+''));if(base.includes(undefined))throw Error("basis");
 // Precompute all A-native contacts within 4 native steps Euclidean, by residue and cross-line determinant.
 const edges=[];for(let j=0;j<S.length;j++){const G=[];
 for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){let v=[x,y];if(!nv(v)||nv(v)>16)continue;const dx=mult(b,v);let z=idx(ad(base[j],dx))+'';
 let k=ds.findIndex(e=>idx(e)+''===z);if(k<0)continue;
 let det=(S[j][0]*dx[1]-S[j][1]*dx[0]);G.push([k,Math.sign(det)]);}edges.push(G);}
 let keep=edges.map(()=>true);for(;;){const next=keep.map((b,i)=>b&&[-1,1].every(s=>edges[i].some(([j,z])=>keep[j]&&s===z)));
 if(next+''===keep+'')return next.filter(Boolean).length;keep=next;}
}

const ns=Ns();let idx=0,cos=0,total=0,surv=0,byDir={},firstPass=0;
for(const n of ns){const vs=cosets(n);if(vs.length)idx++;cos+=vs.length;
for(const [a,b] of genab(n))for(const cs of vs){total++;byDir[cs.S.length]=(byDir[cs.S.length]||0)+1;if(apoints(n,a,b,cs))surv++;}}
const book=[ns.length,idx,cos,total,byDir[3],byDir[4],surv];
console.log("disjoint:",book.join(","));if(book.join(",")!=="61,34,86,388,156,232,0")throw Error("unexpected chart screen");
