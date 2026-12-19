"use strict";
// Exact necessary checks for all intersecting composite triangular-mesh orientations.

const nv=([a,b])=>a*a+a*b+b*b,dt=([a,b],[c,d])=>2*a*c+a*d+b*c+2*b*d,ad=(a,b)=>[a[0]+b[0],a[1]+b[1]],sb=(a,b)=>[a[0]-b[0],a[1]-b[1]],rt=([a,b])=>[-b,a+b],mult=([a,b],[c,d])=>[a*c-b*d,b*c+(a+b)*d],jj=([a,b])=>[-a-2*b,2*a+b];
const H=[];let ju=[1,0];for(let k=0;k<6;k++){H.push(ju);ju=rt(ju);}

const gcd=(a,b)=>b?gcd(b,a%b):a;
const fac=n=>{let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){let k=0;while(n%p===0){k++;n/=p}a.push([p,k]);}if(n>1)a.push([n,1]);return a;};

function genab(N){let out=[];for(let x=1;x<=N&&x*x<=N;x++)for(let y=0;x*x+x*y+y*y<=N;y++)if(nv([x,y])===N&&gcd(x,y)===1){
 let a=[x,y],b=[x+y,-y];out.push([a,b]);}return out;}

function interNs(){let ns=[];for(let N=2;N<=32472;N++){let f=fac(N);if(f.some(([p])=>p%3!==1))continue;let t=f.reduce((a,[,k])=>a*(k+1),1);if(t>=3&&N<2706*t)ns.push(N);}return ns;}
function shellN(N){const out=[];for(let x=1;x*x<=N;x++)for(let y=0;x*x+x*y+y*y<=N;y++)if(nv([x,y])===N){let z=[x,y];for(let k=0;k<6;k++){out.push(z);z=rt(z);}}return out;}
function testI(N,a,b){let c=[0,0];const mem=(x,q)=>mult(x,[q[0]+q[1],-q[1]]).every(z=>z%N===0);
const S=[c,...shellN(N).filter(z=>!mem(z,a)&&!mem(z,b))];
function graph(q,qother,sig){
 const key=x=>mult(x,[qother[0]+qother[1],-qother[1]]).map(y=>(y%N+N)%N)+'';
 const idx=new Map;S.forEach((s,i)=>idx.set(key(s.map(v=>sig*v)),i));
 return S.map((s,i)=>{let out=[];let z=s.map(y=>y*sig);
 for(let x=-5;x<=5;x++)for(let y=-5;y<=5;y++){let h=[x,y];if(!nv(h)||nv(h)>16)continue;let v=mult(q,h),t=idx.get(key(ad(z,v)));if(t!==undefined)out.push([t,Math.sign(s[0]*v[1]-s[1]*v[0])]);}return out;});
}
const G=graph(b,a,-1),F=graph(a,b,1);let keep=S.map(()=>true);
for(;;){let next=keep.map((b,i)=>b&&[G,F].every(M=>i===0?M[i].some(([j])=>keep[j]):[-1,1].every(s=>M[i].some(([j,z])=>keep[j]&&s===z))));if(next+''===keep+'')return [next.filter(Boolean).length,S.length];keep=next;}
}

const baseF=[[[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1]],[[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,-1],[1,1],[2,-1]],[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2],[-1,0],[0,-1]]];

function modelI(N,a,b,u,R=4){
 const all=shellN(N),mem=(x,q)=>mult(x,[q[0]+q[1],-q[1]]).every(z=>z%N===0);
 const inA=x=>mem(x,b),inB=x=>mem(sb(x,u),a);
 const L=[],Ix=new Map,V=[],qs=[b,a];for(let t=0;t<2;t++)for(let i=-R;i<=R;i++)for(let j=-R;j<=R;j++){
 let z=ad(t?u:[0,0],mult(qs[t],[i,j]));if(!Ix.has(z+'')){Ix.set(z+'',V.length);V.push(z);}}
const nb=V.map(z=>all.map(d=>Ix.get(ad(z,d)+'')).filter(v=>v!==undefined)),near=V.map((z,i)=>V.flatMap((w,j)=>i!==j&&nv(sb(w,z))<N?[j]:[]));
const inn=V.map((z,i)=>all.filter(d=>{let y=ad(z,d);return inA(y)||inB(y);}).length===nb[i].length);
const uniq=new Map;for(let i=0;i<V.length;i++){let z=V[i];for(let t=0;t<2;t++)if(t?inB(z):inA(z))for(let k=0;k<6;k++)for(let sg of [-1,1])for(let pat of baseF){let d=mult(qs[t],H[k]),e=mult(qs[t],H[(k+sg+6)%6]);let ls=pat.map(([x,y])=>Ix.get([z[0]+x*d[0]+y*e[0],z[1]+x*d[1]+y*e[1]]+''));
if(ls.every(v=>v!==undefined)){ls.sort((a,b)=>a-b);uniq.set(ls+'',ls);}}}L.push(...uniq.values());const size=V.length;
function prop(q){for(;;){let ch=false;for(let i=0;i<size;i++)if(q[i]===1)for(let j of near[i]){if(q[j]===1)return false;if(!q[j]){q[j]=-1;ch=true;}}
for(let i=0;i<size;i++){let s=0,n=0;for(let j of nb[i]){if(q[j]===1)s++;if(q[j]>=0)n++;}if(s>4)return false;if(s===4)for(let j of nb[i])if(!q[j]){q[j]=-1;ch=true;}
if(!inn[i]||q[i]<0)continue;if(n<4){if(q[i]===1)return false;q[i]=-1;ch=true;}if(n===4&&q[i]===1)for(let j of nb[i])if(!q[j]){q[j]=1;ch=true;}}
for(let l of L){let n=0,v;for(let j of l)if(q[j]===1)n++;else v=j;if(n===l.length)return false;if(n===l.length-1&&!q[v]){q[v]=-1;ch=true;}}if(!ch)return true;}}
function search(q,depth){nodes++;if(!prop(q))return false;if(!depth)return true;let score=-Infinity,best=-1;for(let i=0;i<size;i++)if(q[i]===1&&inn[i]){let f=0,uu=[];for(let v of nb[i])if(q[v]===1)f++;else if(!q[v])uu.push(v);if(f===4||uu.length<=4-f)continue;
let w=-uu.length-nv(V[i])*0.00001/N;if(w>score){score=w;best=uu[0];}}if(best<0)return true;for(let k of [1,-1]){let t=q.slice();t[best]=k;if(search(t,depth-1))return true;}return false;}
let nodes=0;const run=d=>{let q=new Int8Array(size);q[Ix.get("0,0")]=q[Ix.get(u+'')]=1;nodes=0;return search(q,d);};return {run,nodes:()=>nodes};}
function originMenu(N,a,b){return shellN(N).filter(([x,y])=>x>0&&y>=0).filter(w=>[a,b].every(z=>!mult(w,[z[0]+z[1],-z[1]]).every(i=>i%N===0)));}
function checklist(A,R,dp){let pass=[],total=0,nodes=0;for(let [n,i,j] of A){let a=[i,j],b=[i+j,-j];for(let u of originMenu(n,a,b)){
 let M=modelI(n,a,b,u,R);total++;if(M.run(dp))pass.push([n,i,j,u]);nodes+=M.nodes();}}return [pass,total,nodes];}

const indices=interNs(),surv=[],byN=new Set;let count=0;
for(const N of indices)for(const [a,b] of genab(N)){count++;const [s]=testI(N,a,b);
if(s){surv.push([N,...a]);byN.add(N);}}
const [rem,seeded,nodes]=checklist(surv,4,7);
const stats=[indices.length,count,surv.length,byN.size,seeded,nodes,rem.length];
console.log("composite:",stats.join(","),"indices:",[...byN].join(","));
if(stats.join(",")!=="469,2112,32,13,64,868,0")throw Error("unexpected exact sieve");
