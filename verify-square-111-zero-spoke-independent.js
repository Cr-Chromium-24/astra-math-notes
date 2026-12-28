// Independent zero-spoke finite audit, alternate split primes and outward intervals.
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
function zeroAudit(){
const P=[[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[0,0,1],[0,0,-1]],D=[];for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++)D.push(P[i].map((x,k)=>x-P[j][k]));let ds=new Set;for(let i=0;i<D.length;i++)for(let j=i+1;j<D.length;j++)for(let k=j+1;k<D.length;k++){let[a,b,c]=D[i],[d,e,f]=D[j],[g,h,l]=D[k];ds.add(Math.abs(a*e*l+b*f*g+c*d*h-c*e*g-b*d*l-a*f*h))}
let m=480,ps=[];for(let k=25;ps.length<3;k++)if(prime(k*m+1))ps.push(k*m+1);let T=ps.map(p=>roots(m,p)),cases=0,first=0,last=0,records=[],counts=[0,0,0,0];for(let n of divisors(m)){let N=n/gcd(n,2);if(!valid(N))continue;let y=m/n;for(let c=0;c<m;c++){cases++;let good=[];for(let w=0;w<m;w++)if(mod(T[0].dif[y]*T[0].dif[c]+T[0].sum[w],T[0].p)===0)good.push(w);if(good.length)first++;let ws=good.filter(w=>T.slice(1).every(t=>mod(t.dif[y]*t.dif[c]+t.sum[w],t.p)===0));if(ws.length)last++;for(let w of ws){let z=mod(w-120,m),g0=[0,240].includes(c)&&[0,240].includes(z),g1=[40,200,280,440].includes(c)&&[1,-1].some(a=>mod(2*(z-a*y),m)===0),g2=[1,-1].some(a=>[120,-120].some(b=>mod(c-a*y-b,m)===0))&&[1,-1].some(a=>mod(2*(z-a*2*y),m)===0);let g=g0?0:g1?1:g2?2:3;if(g===3&&N!==10)throw Error('unexpected non-golden');counts[g]++;records.push({N,y,c,z,w})}}}
let table=[];for(let {N,y,c,z,w} of records)if(N===10){let hit=false;for(let k=1;k<m;k++)if(gcd(k,m)===1){let R=div(fr(1,2),sinpi(2*k*y,m)),r0=abs(add(mul(R,cospi(2*(k*w-120),m)),cospi(2*k*c,m)));if(r0[0]*100n>158n*M){table.push([c,z,k,r0[0].toString()]);hit=true;break}}if(!hit){if(![[96,288],[144,432],[336,48],[384,192]].some(t=>t[0]===c&&t[1]===z))throw Error('final survivor');table.push([c,z,'r2=1'])}}
return{det:[...ds].sort((a,b)=>a-b),ps,cases,first,last,counts,records,table}}

const T=zeroAudit(),eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('count or case mismatch')};
eq(T.det,[0,4,8,16]);eq([T.cases,T.first,T.last],[1920,80,44]);eq(T.counts,[16,32,32,8]);eq(T.records.length,88);
eq(T.table.length,28);eq(T.table.filter(t=>t[2]==='r2=1').map(t=>t.slice(0,2)),[[96,288],[144,432],[336,48],[384,192]]);
console.log(JSON.stringify(T));
