"use strict";
// Node.js >=16; no external packages. All finite field products fit in Number.MAX_SAFE_INTEGER.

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
 let q=prev;
 
 let h=gcd(q,L);return [q/h,L/h]}


function graph(keys,edges){let N=1;for(const key of keys)N=lcm(N,+key.split('/')[1]);for(const [u,v,q,h]of edges)N=lcm(N,h);const adj=Array.from({length:N*keys.length},()=>new Set);
const id=(k,x)=>keys.indexOf(k)*N+(x%N+N)%N;const edge=(i,j)=>{if(i===j)throw Error('loop');adj[i].add(j);adj[j].add(i)};
for(const k of keys){const [a,m]=k.split('/').map(Number);for(let i=0;i<N;i++)edge(id(k,i),id(k,i+N*a/m));}
for(const [u,v,q,h]of edges)for(let i=0;i<N;i++)for(let s of [-1,1])edge(id(u,i),id(v,i+s*N*q/h));
return {N,adj:adj.map(x=>[...x]),id}}
function solve(adj,ne=[],limit=1e6,K=3){const n=adj.length, val=Array(n).fill(-1),groups=Array.from({length:n},()=>[]);for(const g of ne)for(const i of g)groups[i].push(g);
let todo=limit;const rec=(rest,max)=>{if(--todo<0)return false;if(!rest)return true;let bi=-1,bm,score=-1;for(let i=0;i<n;i++)if(val[i]===-1){let mask=(1<<K)-1,deg=0;for(const j of adj[i]){if(val[j]!==-1)mask&=~(1<<val[j]);else deg++}
for(const g of groups[i]){let c=-1;for(const j of g)if(j!==i){if(val[j]===-1||(c>=0&&val[j]!==c)){c=-2;break}c=val[j];}if(c>=0)mask&=~(1<<c)}
if(!mask)return false;let cnt=0;for(let k=0;k<K;k++)cnt+=mask>>k&1;let sc=(K-cnt)*100+deg;if(sc>score){score=sc;bi=i;bm=mask;}}
for(let k=0;k<=Math.min(max+1,K-1);k++)if((bm>>k)&1){val[bi]=k;if(rec(rest-1,Math.max(k,max)))return true;val[bi]=-1;}return false;};let ok=rec(n,-1);return [ok?val:null,limit-todo]}
const expected = [[5,1,5,2,1,4],[7,1,7,2,1,6],[7,1,7,3,1,6],[7,2,7,3,1,3],[8,1,8,3,1,8],[9,1,9,2,1,9],[9,1,9,4,1,18],[9,2,9,4,5,18],[10,1,6,1,1,10],[10,3,6,1,1,5],[10,1,10,3,0,1],[12,1,6,1,1,24],[12,5,6,1,5,24],[15,1,10,1,1,20],[15,2,10,3,3,20],[15,4,10,1,1,20],[15,7,10,3,7,20]];
function requireTrue(b,m){if(!b)throw Error(m)}
let large=[];for(let m=20;m<=134;m++)for(let n=m-6;n<m;n++)if(phi(n)<=2*phi(gcd(m,n)))large.push([m,n]);
requireTrue(JSON.stringify(large)==='[[20,15],[25,20],[35,30]]','large');
let ds=[];
for(let m=2;m<=35;m++)for(let n=2;n<=m;n++){if(m>=20&&!large.some(([M,N])=>m===M&&n===N))continue;
for(let a=1;a*2<=m;a++)if(gcd(a,m)==1)for(let b=1;b*2<=n;b++)if(gcd(b,n)==1&&(m!==n||a<b)){let q=cand(m,a,n,b);if(q)ds.push([m,a,n,b,...q]);}}
requireTrue(JSON.stringify(ds)===JSON.stringify(expected),'17-pair necessary sieve');
const edges=ds.map(([m,a,n,b,q,h])=>[a+'/'+m,b+'/'+n,q,h]),all=Array.from(new Set(edges.flatMap(e=>e.slice(0,2))));
function verify(keys,es,K,root){let {N,adj,id}=graph(keys,es),groups=[];
if(root)for(const p of factors(N).filter(p=>p%2))for(let i=0;i<N/p;i++)groups.push(Array.from({length:p},(_,j)=>id(root,i+j*N/p)));
let [w,t]=solve(adj,groups,50000,K);requireTrue(w&&w.length===adj.length&&w.every(c=>Number.isInteger(c)&&0<=c&&c<K),'no checked coloring');
for(let i=0;i<w.length;i++)for(const j of adj[i])requireTrue(w[i]!==w[j],'improper');for(const group of groups)requireTrue(new Set(group.map(i=>w[i])).size>=2,'constant coset');
return [N,K,w.length]}
const seen=new Set,components=[];let heptPaths=0;
for(const k of all)if(!seen.has(k)){let keys=[k];for(let i=0;i<keys.length;i++){let u=keys[i];for(const e of edges)if(e[0]===u||e[1]===u){let v=e[e[0]===u?1:0];if(!keys.includes(v))keys.push(v);}}
keys.forEach(s=>seen.add(s));const es=edges.filter(e=>keys.includes(e[0])),hept=keys.includes('1/7');components.push([keys,...verify(keys,es,hept?4:3)]);
if(hept)for(const e of es){verify(keys,es.filter(f=>f!==e),3);heptPaths++;}}
let panels=0;for(const k of all){let t=edges.filter(e=>e.slice(0,2).includes(k)).length;panels+=t*(t-1)/2;}
let endpoint=0;for(const e of edges)for(const k of e.slice(0,2)){verify(e.slice(0,2),[e],3,k);endpoint++;}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],seq=[0],cnt=[0,0,0,0];
function orderSeven(){if(seq.length===7){cnt[0]++;for(let z=0;z<3;z++){for(let i=0;i<7;i++)if(perms[seq[i]][z]===perms[seq[(i+z+1)%7]][z])return;cnt[z+1]++;}return;}
for(let j=0;j<6;j++){seq.push(j);orderSeven();seq.pop();}}
orderSeven();requireTrue(JSON.stringify(cnt)==='[46656,2688,84,0]','21 sites');
console.log(JSON.stringify({directPairs:ds.length,components,heptPaths,threeRingPathPanels:panels,rootedEndpointCertificates:endpoint,sharpLower:cnt}));

const perms19=[0],cnt19=[0,0,0,0];
function orderNineteen(){if(perms19.length===7){cnt19[0]++;for(let z=0;z<3;z++){for(let i=0;i<7;i++){const j=(i+z+1)%7;if(z===0&&(i<2||j<2))continue;if(perms[perms19[i]][z]===perms[perms19[j]][z])return;}cnt19[z+1]++;}return;}
for(let j=0;j<6;j++){perms19.push(j);orderNineteen();perms19.pop();}}
orderNineteen();requireTrue(JSON.stringify(cnt19)==='[46656,9216,432,0]','19 sites');
const site=(z,k)=>3*((k%7+7)%7)+z,full=Array.from({length:21},()=>new Set);
for(let i=0;i<7;i++)for(let z=0;z<3;z++){let x=site(z,i);for(let y of [site((z+1)%3,i),site(z,i+z+1)]){full[x].add(y);full[y].add(x)}}
let triples=0;for(let a=0;a<21;a++)for(let b=a+1;b<21;b++)for(let c=b+1;c<21;c++){let ids=Array.from({length:21},(_,i)=>i).filter(i=>i!==a&&i!==b&&i!==c), adj=ids.map(i=>[...full[i]].map(j=>ids.indexOf(j)).filter(j=>j>=0));let [w]=solve(adj,[],100000);
requireTrue(w&&w.every(k=>Number.isInteger(k)&&k>=0&&k<3)&&w.length===18,'18 word');for(let i=0;i<18;i++)for(let j of adj[i])requireTrue(w[i]!==w[j],'18 edge');triples++;}
requireTrue(triples===1330,'triple count');console.log(JSON.stringify({sharp19:cnt19,all18:triples}));
