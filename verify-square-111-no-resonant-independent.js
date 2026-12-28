// Independent 2026-12-28 exact verifier. No external dependencies.
// Different split primes, Newton trace norms, Machin-bound fixed rational intervals.
// See the independent audit manuscript for analytic completeness arguments.
function gcd(a,b){return b===0?Math.abs(a):gcd(b,a%b)}
const mod=(a,p)=>((a%p)+p)%p;
function mp(a,k,p){let r=1;while(k){if(k%2)r=r*a%p;a=a*a%p;k=Math.floor(k/2)}return r}
function divisors(n){let a=[];for(let d=1;d*d<=n;d++)if(n%d===0){a.push(d);if(d*d!==n)a.push(n/d)}return a.sort((a,b)=>a-b)}
function prime(n){if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true}
function roots(m,p){if(!prime(p)||(p-1)%m)throw Error('prime split');let h=0;for(let a=2;!h;a++){let z=mp(a,(p-1)/m,p);if(divisors(m).filter(prime).every(q=>mp(z,m/q,p)!==1))h=z}let Z=[1];for(let j=1;j<m;j++)Z.push(Z[j-1]*h%p);if(new Set(Z).size!==m||Z[m-1]*h%p!==1)throw Error('generator');let idx=new Map(Z.map((x,i)=>[x,i])),sum=Z.map((x,i)=>(x+Z[(m-i)%m])%p),dif=Z.map((x,i)=>mod(x-Z[(m-i)%m],p)), sums=new Map;for(let j=0;j<=m/2;j++){if(sums.has(sum[j]))throw Error('sum collision');sums.set(sum[j],j)}
return {m,p,Z,idx,sum,dif,sums}}
function valid(N){if(N<3||N%3===0)return false;for(let q of [2,5,7]){let a=N;while(a%q===0)a/=q;if(a===1)return false}return true}
function determinantAudit(){let T=[[2,1,0],[-2,1,0],[0,1,0],[2,-1,0],[-2,-1,0],[0,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1]],D=[];for(let j=0;j<T.length;j++)for(let i=0;i<j;i++)D.push(T[i].map((x,k)=>x-T[j][k]));let S=new Set;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let k=j+1;k<D.length;k++){let [a,b,c]=D[i],[d,e,f]=D[j],[g,h,i2]=D[k];S.add(Math.abs(a*e*i2+b*f*g+c*d*h-a*f*h-b*d*i2-c*e*g))}return [...S].sort((x,y)=>x-y)}
function gridAudit(){let total=0,stage=[0,0,0],out=new Map,primeSets=[];for(let m of [4200,5040,6720]){let ps=[];for(let t=Math.ceil(200000/m);ps.length<3;t++)if(prime(t*m+1))ps.push(t*m+1);primeSets.push([m,ps]);let T=ps.map(p=>roots(m,p));for(let n of divisors(m)){let N=n/gcd(n,2);if(!valid(N)||N===10)continue;let a=m/n, B=T.map(({p,dif})=>dif[a]),A=T.map(({p,Z})=>mod(Z[mod(2*a,m)]+Z[mod(-2*a,m)]-1,p));for(let w=0;w<m;w++){total++;let u=T[0],p=u.p,j=u.sums.get(mod(A[0]*u.dif[w]%p*mp(B[0],p-2,p),p));if(j===undefined)continue;stage[0]++;if(mod(A[1]*T[1].dif[w]-B[1]*T[1].sum[j],T[1].p))continue;stage[1]++;if(mod(A[2]*T[2].dif[w]-B[2]*T[2].sum[j],T[2].p))continue;stage[2]++;for(let v of new Set([j,mod(-j,m)])){let eta=mod(v-w,m);if(mod(4*eta,m)===0&&mod(2*eta,m)!==0)continue;if([1,-1,5,-5].some(k=>mod(2*(eta-k*a),m)===0))continue;let d=gcd(gcd(gcd(m,a),w),v);out.set([m/d,a/d,w/d,v/d].join(),[m/d,a/d,w/d,v/d])}}}}return {total,stage,primeSets,exceptions:[...out.values()].sort((x,y)=>x[2]-y[2]||x[3]-y[3])}}
const M=10n**15n;
const fl=(a,b)=>{if(b<0)return fl(-a,-b);let q=a/b;return a<0&&a%b!==0n?q-1n:q},ce=(a,b)=>-fl(-a,b);
const bi=x=>[BigInt(x)*M,BigInt(x)*M],fr=(x,y)=>[fl(BigInt(x)*M,BigInt(y)),ce(BigInt(x)*M,BigInt(y))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],ng=a=>[-a[1],-a[0]],minus=(a,b)=>add(a,ng(b));
const mm=V=>V.reduce(([l,u],x)=>[x<l?x:l,x>u?x:u],[V[0],V[0]]);
const mul=(a,b)=>{let [l,u]=mm(a.flatMap(x=>b.map(y=>x*y)));return [fl(l,M),ce(u,M)]};
const sqr=a=>{let [l,u]=mm(a.map(x=>x*x));return [a[0]<=0n&&a[1]>=0n?0n:fl(l,M),ce(u,M)]};
const abs=a=>{let [l,u]=mm(a.map(x=>x<0n?-x:x));return [a[0]<=0n&&a[1]>=0n?0n:l,u]};
const div=(a,b)=>{if(b[0]*b[1]<=0n)throw Error('zero divide');return mul(a,[fl(M*M,b[1]),ce(M*M,b[0])])};
function S(n){if(n<0n)throw Error('sqrt');let u=1n;while(u*u<=n)u<<=1n;let l=u>>1n;while(u-l>1n){let x=(u+l)>>1n;if(x*x<=n)l=x;else u=x}return n===0n?0n:l}
const sqrt=a=>{let l=S(a[0]),u=S(a[1]);return [S(a[0]*M),S(a[1]*M)+1n]};
function atanInv(q,N){let a=bi(0);for(let k=0;k<=N;k++){let t=fr(1n,BigInt(2*k+1)*BigInt(q)**BigInt(2*k+1));a=add(a,k%2?ng(t):t)}let e=fr(1n,BigInt(2*N+3)*BigInt(q)**BigInt(2*N+3));return N%2?[a[0],a[1]+e[1]]:[a[0]-e[1],a[1]]}
let PI=minus(mul(bi(16),atanInv(5,14)),mul(bi(4),atanInv(239,5)));
let cache=new Map;
function sinpi(a,b){a=mod(a,2*b);if(a>b)return ng(sinpi(a-b,b));if(a*2>b)return sinpi(b-a,b);let g=gcd(a,b);a/=g;b/=g;let key=a+'/'+b;if(cache.has(key))return cache.get(key);let x=mul(PI,fr(a,b)),xx=sqr(x),v=x,t=x;for(let k=1;k<=10;k++){t=mul(mul(t,xx),fr(1,(2*k)*(2*k+1)));v=add(v,k%2?ng(t):t)}let err=mul(mul(t,xx),fr(1,22*23));let z=[v[0]-err[1],v[1]];cache.set(key,z);return z}
const cospi=(a,b)=>sinpi(b+2*a,2*b);
function qdata(y,ny,z,nz){let yy=sinpi(2*y,ny);if(yy[0]*yy[1]<=0n)throw Error('half-self zero');let R=div(fr(1,2),yy),a=mul(R,cospi(2*z,nz)),d=mul(R,sinpi(2*z,nz)),D=minus(bi(1),sqr(add(d,fr(1,2))));if(D[0]<=0n)return {R,D};let root=sqrt(D),t=add(a,root),u=minus(a,root),rs=[t,u].map(s=>sqrt(add(sqr(s),fr(1,4))));return{R,a,d,root,t,u,rs,Mx:add(abs(a),root)}}
const violates=q=>q.rs&&(abs(q.R)[0]>2n*M||q.Mx[0]*2n>3n*M);
function harmonic(){
let loose=[],surv=[[],[]];for(let N=3;N<=3850;N++){if(!valid(N))continue;let hit=false;for(let j=1;j<N;j++)if(29*N<=150*j&&150*j<=31*N&&gcd(j,N)===1){hit=true;break}if(hit)continue;loose.push(N);for(let k=0;k<2;k++){let hit=false;for(let j=1;j<N;j++)if(gcd(j,N)===1&&violates(qdata(j,2*N,(k?-5:5)*j,2*N))){hit=true;break}if(!hit)surv[k].push(N)}}return {loose,surv}}
function golden(){
let pref=[],surv=[];for(let n=1;n<=7392;n++){let d=gcd(n,20);let allowed=new Set;for(let j=1;j*24<=n;j++)if(gcd(j,n)===1){allowed.add(mod(j,d));allowed.add(mod(-j,d))}
for(let a=0;a<d;a++)if(gcd(a,d)===1&&!allowed.has(a)){pref.push([n,a]);let hit=false;for(let i=1;i<20&&!hit;i++)if(gcd(i,20)===1)for(let j=0;j<n&&!hit;j++)if(gcd(j,n)===1&&mod(j-a*i,d)===0&&violates(qdata(i,20,j,n)))hit=true;if(!hit)surv.push([n,a])}}return{pref:pref.length,last:Math.max(...pref.map(a=>a[0])),surv}}
function normAudit(){
function trim(x){while(x.length>1&&x.at(-1)===0n)x.pop();return x}
function div(a,b){let q=Array(a.length-b.length+1).fill(0n),v=a.slice();for(let k=q.length-1;k>=0;k--){let i=k+b.length-1;q[k]=v[i]/b.at(-1);for(let j=0;j<b.length;j++)v[k+j]-=q[k]*b[j]}if(v.some(x=>x!==0n))throw Error('divide');return trim(q)}
let cache=new Map;function ph(n){if(cache.has(n))return cache.get(n);let f=Array(n+1).fill(0n);f[0]=-1n;f[n]=1n;for(let d of divisors(n))if(d!==n)f=div(f,ph(d));cache.set(n,f);return f}
function N(b,f){let D=f.length-1;let red=a=>{let X=a.slice();for(let k=X.length-1;k>=D;k--)for(let j=0,c=X[k];j<=D;j++)X[k-D+j]-=c*f[j];return Array.from({length:D},(_,i)=>X[i]||0n)};let cols=Array.from({length:D},(_,i)=>red(Array(i).fill(0n).concat(b))),matrix=Array.from({length:D},(_,i)=>cols.map(c=>c[i]));let P=Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>BigInt(i===j)));let c=[1n],traces=[0n];for(let k=1;k<=D;k++){P=P.map(row=>cols.map(col=>row.reduce((s,x,i)=>s+x*col[i],0n)));traces.push(P.reduce((v,row,i)=>v+row[i],0n));let val=0n;for(let j=1;j<=k;j++)val-=c[k-j]*traces[j];if(val%BigInt(k)!==0n)throw Error('Newton division');c.push(val/BigInt(k))}return D%2?-c[D]:c[D]}
function pair(n,y,e,s){let L=new Map;let acc=(k,v)=>L.set(mod(k,n),(L.get(mod(k,n))||0n)+BigInt(v));
acc(2*y,1);acc(-2*y,1);acc(0,-1);acc(y+e,-s);acc(-y+e,s);let f=ph(n),v=Array.from({length:n},(_,i)=>L.get(i)||0n),A=N(v,f);L=new Map;acc(2*y,-1);acc(-2*y,-1);acc(y+e,s);acc(-y+e,-s);acc(y-e,-s);acc(-y-e,s);let B=N(Array.from({length:n},(_,i)=>L.get(i)||0n),f);return [A,B].map(String)}
let o=[];for(let n of [40,56])for(let [e,s] of [[5,1],[-5,-1]])o.push([n,1,e,s,...pair(n,1,e,s)]);
for(let [n,j] of [[4,1],[4,3],[20,3],[20,7]]){let d=gcd(n,20),m=n*20/d,e=j*m/n;for(let q of [j,-j]){let v=pair(m,m/20,e,1);o.push([m,m/20,e,...v]);break}}
return o}
function pairAudit(){
let m=240,p=0;for(let k=200;!p;k++)if(prime(k*m+1))p=k*m+1;let tab=roots(m,p),Z=j=>tab.Z[mod(j,m)];
function poly(y,e,N){let b=mod(Z(y)-Z(-y),p),A=mod(1+b*b-b*Z(e),p),C=mod(1+b*b+b*Z(-e),p),B=mod(-2-b*b+b*(Z(e)-Z(-e)),p);if(!A||!C||mod(A*Z(N)-C,p)!==0)throw Error('norm cross check');return {y,e,N,A,B,C}}
let G=[];for(let [n,a] of [[3,0],[5,1],[5,4],[6,1],[10,3],[10,7],[60,3],[60,7]])for(let j=0;j<n;j++)if(gcd(j,n)===1&&j%gcd(n,20)===a){let e=j*m/n;G.push(poly(12,e,mod(60-e,m)))}
let ans=[],records=[];
for(let U of [20,40]){let tests=0,J=0,span=0,excluded=0,third=0;
for(let y=1;y<m;y++)if(m/gcd(y,m)===2*U){
let others=[poly(y,60,0),poly(y,180,0)];for(let i=0;i<G.length;i++)for(let b of [...G.slice(i+1),...others]){let a=G[i];tests++;if(mod(((a.B*a.B)%p)*((b.A*b.C)%p)-((b.B*b.B)%p)*((a.A*a.C)%p),p)!==0)continue;J++;
if((2*m/gcd(m,mod(a.N-b.N,m)))%U!==0)continue;span++;let found=false;
for(let k=1;k<m;k++)if(gcd(k,m)===1){let L=qdata(a.y*k,m,a.e*k,m),R=qdata(b.y*k,m,b.e*k,m);if(!L.rs||!R.rs)continue;let Uabs=abs(div(fr(1,2),sinpi(2*k*y,m))),T=abs(L.R),rs=[...L.rs,...R.rs];if(Uabs[0]>2n*M||rs.some(v=>abs(minus(v,Uabs))[0]>M)){found=true;records.push([U,y,a.e,b.y,b.e,k,'physical']);break}
if([T,Uabs,...rs].every(v=>3n*v[0]*v[0]>M*M)){let P=add(mul(L.t,L.u),fr(1,4)),Q=mul(minus(L.u,L.t),fr(1,2)),margin=minus(sqr(Q),mul(bi(3),sqr(P)));if(margin[0]>0n){found=true;third++;records.push([U,y,a.e,b.y,b.e,k,'third',margin[0].toString()]);break}}
}
if(!found)throw Error('pair not ruled '+[U,y,a.e,b.y,b.e]);excluded++;
}}
ans.push({U,tests,J,span,excluded,third})}
return{p,ans,records}}
function completeAudit(){
let first=[],second=[];for(let n=3;n<=140;n++){let N=n/gcd(n,2);if(!valid(N)||N===10)continue;let d=gcd(n,4);for(let a=0;a<d;a++)if(gcd(a,d)===1){let J=Array.from({length:n},(_,j)=>j).filter(j=>gcd(j,n)===1&&mod(j-a,d)===0);if(J.some(j=>3*j>=2*n&&6*j<=5*n))continue;first.push([n,a]);if(!J.some(j=>{let R=div(fr(1,2),sinpi(2*j,n)),rr=minus(add(bi(1),R),sqr(R));return rr[0]>0n&&4n*rr[1]<M}))second.push([n,a])}}
function phi(n){return Array.from({length:n},(_,j)=>j).filter(j=>gcd(j,n)===1)}
function geom(m,e,k){if(m===60){let p=qdata(k,20,k*e,60);if(!p.rs)return null;return [abs(p.R),[[p.t,p.rs[0]],[p.u,p.rs[1]]]]}let s=k%4===1?1:-1,R=div(fr(s,2),sinpi(2*k,28)),rr=minus(add(bi(1),R),sqr(R)),D=minus(rr,fr(1,4));if(D[0]<=0n)return null;let t=sqrt(D),r=sqrt(rr);return[abs(R),[[t,r],[ng(t),r]]]}
function rshift(n,j,t,r){let D=abs(add(cospi(j,n),mul(bi(2),mul(t,sinpi(j,n)))));if(100n*r[0]>159n*D[1])return null;return div(r,D)}
let low=div(bi(1),sqrt(bi(3))),bands=[[fr(1,2),low],[low,bi(1)],[div(fr(1,2),sinpi(2,9)),div(fr(1,2),sinpi(1,9))],[bi(1),sqrt(bi(3))]],out=[],physicalWitnesses=[];
for(let [m,e] of [[60,7],[60,10],[60,12],[60,18],[60,20],[60,23],[60,40],[60,42],[60,43],[60,47],[60,48],[60,50],[28,-1]]){
let N0=m===60?10:14,limit=m===60?700:2310,Z=m===60?240:168,phys=phi(m).map(k=>[k,geom(m,e,k)]).filter(t=>t[1]),surv=[];
for(let n=N0;n<=limit;n+=N0){if(!divisors(n).some(N=>valid(N)&&!(m===60&&N===10)))continue;let d=gcd(m,n);for(let a of phi(d)){let J=phi(n),bad=false;outer:for(let [k,[R,roots]] of phys)for(let j of J){if(mod(j-a*k,d)!==0)continue;for(let [t,r] of roots){let v=rshift(n,j,t,r);if(!v||abs(minus(v,R))[0]>M||abs(minus(v,r))[0]>M){bad=true;break outer}}}if(!bad)surv.push([n,a])}}
let twists=new Set;for(let [n,a] of surv){if(Z%n!==0)throw Error('grid coverage');for(let j of phi(n))if(mod(j-a,gcd(n,m))===0)twists.add(j*Z/n)}let S=[...twists];let pairs=0,span=0,tests=0,why={};
for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){pairs++;let g=S[i],h=S[j],ord=n=>Z/gcd(n,Z),D=gcd(gcd(ord(g),ord(h)),ord(g-h));if(D%N0)continue;
for(let N of divisors(D))if(valid(N)&&!(m===60&&N===10)){span++;if(N%2!==0||Z%(2*N)!==0)throw Error('half coverage');for(let yu of phi(2*N)){if(N===N0&&[1,N-1].includes(yu%N))continue;tests++;let found=false;
outer:for(let k of phi(Z)){let f=geom(m,e,k);if(!f)continue;let [R,roots]=f,U=abs(div(fr(1,2),sinpi(k*yu,N)));for(let [t,r] of roots){let C=[r,rshift(Z,k*g,t,r),rshift(Z,k*h,t,r)],V=[...C,R,U],err='';
if(C.some(x=>!x))err='core';
else if(V.every(x=>x[0]>low[1]))err='min';
else if(V.filter(x=>x[0]>M).length>=4)err='second';
else if(V.some(x=>x[0]>2n*M))err='max';
else if(C.some(x=>x[0]>M+low[1]))err='core';
else if(C.some(c=>V.some(v=>abs(minus(v,c))[0]>M)))err='adj';
else for(let b=0;b<bands.length;b++){let [l,u]=bands[b];if(V.filter(x=>x[0]>l[1]&&x[1]<u[0]).length>=3){err='band'+(b+1);break}}
if(err){physicalWitnesses.push([m,e,g,h,N,yu,k,t[0].toString(),err]);why[err]=(why[err]||0)+1;found=true;break outer}
}}
if(!found)throw Error('not excluded '+[m,e,g,h,N,yu]);
}}
}out.push({m,e,surv,pairs,span,tests,why})}
return {first,second,out,physicalWitnesses,pi:PI.map(String)}}

const eq=(a,b,msg)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error(msg+' '+JSON.stringify(a))};
let grid=gridAudit(),det=determinantAudit(),h=harmonic(),gold=golden(),norms=normAudit(),old=pairAudit(),last=completeAudit();
eq(det,[0,4,8,12,16,20,24,32],'lattice determinants');
eq(grid.total,212520,'grid total');eq(grid.exceptions,[[84,3,7,6],[84,3,7,78],[84,3,35,6],[84,3,35,78],[84,3,49,36],[84,3,49,48],[84,3,77,36],[84,3,77,48]],'grid exact exceptional rows');
eq(h.surv,[[10,20,28],[10]],'quintic');eq(h.loose.length,38,'quintic primitive count');
eq(gold.surv,[[3,0],[4,1],[4,3],[5,1],[5,4],[6,1],[10,3],[10,7],[20,1],[20,3],[20,7],[20,9],[60,3],[60,7]],'gold');
eq([gold.pref,gold.last],[113,660],'gold count');
for(let q of norms){let [a,b]=q.slice(-2).map(BigInt);if(a!==0n&&b%a===0n)throw Error('norm contradiction missing');}
eq(old.ans,[{U:20,tests:1440,J:160,span:32,excluded:32,third:8},{U:40,tests:2880,J:320,span:0,excluded:0,third:0}],'at most one');
eq(last.first,[[28,1],[44,1]],'perpendicular primitive list');eq(last.second,[[28,1]],'perpendicular signed reality');
eq(last.out.filter(q=>q.m===60).reduce((a,q)=>a+q.tests,0),128,'gold final');
eq(last.out.find(q=>q.m===28).tests,336,'perpendicular final');eq(last.physicalWitnesses.length,464,'terminal witnesses');
console.log(JSON.stringify({det,grid,h,gold,norms,old,last}));
