// Quartic zero-spoke full exclusion: finite N, crossing conductor, core ratio census.
// Numerical calculations below ONLY propose witnesses. Every removed class receives an exact outward certificate.
// No rejection is based on a failed search or a floating comparison.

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

function gc(a,b){while(b){let t=a%b;a=b;b=t}return a}
function fact(n){let a=[];for(let p=2;p*p<=n;p++)if(n%p===0){a.push(p);while(n%p===0)n/=p}if(n>1)a.push(n);return a}
function phi(n){let d=n;for(let p of fact(n))d=d/p*(p-1);return d}
function prim(a,n){return gc(a,n)===1}
function conductors(){let Ns=[10,14,20,22,26,28,34,38,46,50,58,62,70,74],out=[];
for(let N of Ns){let M=2*N,C=N===10?12:N,T=C*phi(M)/2**fact(M).length,max=N===10?3696:Number(BigInt(T)*65345280n/92160n),units=new Map,rows=[];
for(let n=3;n<=max;n++){if(n===4)continue;let d=gc(n,M),A=units.get(d);if(!A){A=Array.from({length:d},(_,i)=>i).filter(i=>prim(i,d));units.set(d,A)}let B=new Set,lim=Math.floor(n/C);for(let j=1;j<=lim&&B.size<A.length;j++)if(prim(j,n)){let u=j%d;B.add(u);B.add((d-u)%d)}if(B.size===A.length)continue;for(let a of A)if(!B.has(a))rows.push([n,a])}
out.push({N,max,count:rows.length,last:Math.max(...rows.map(x=>x[0])),rows})}return out}

function geometryProposals(data){let out=[];for(let {N,rows} of data){let d=2*N,ys=Array.from({length:d},(_,i)=>i).filter(k=>gc(k,d)===1).map(k=>[k,1/(2*Math.sin(Math.PI*k/N))]),surv=[],witnesses=[];for(let [n,a] of rows){let g=gc(n,d),hit=null;outer:for(let [k,R] of ys)for(let j=0;j<n;j++)if(gc(j,n)===1&&(j-a*k)%g===0){let t=2*Math.PI*j/n,dis=1-R*R*Math.sin(t)**2;if(dis>1e-8&&Math.abs(R*Math.cos(t))+Math.sqrt(dis)>1.58){hit=[N,n,a,k,j];break outer}}if(hit)witnesses.push(hit);else surv.push([n,a])}out.push({N,surv,witnesses})}return out}

function zeroGeom(N,n,k,j,sg){let R=div(fr(1,2),sinpi(k,N)),A=mul(R,cospi(2*j,n)),B=mul(R,sinpi(2*j,n)),D=minus(bi(1),sqr(B));if(D[0]<=0n)return null;let root=sqrt(D);return {R:abs(R),r:sg===1?add(A,root):minus(A,root),max:add(abs(A),root)}}
function verifyGeom(list){let failed=[],count=0,min=null;for(let x of list)for(let [N,n,a,k,j] of x.witnesses){let q=zeroGeom(N,n,k,j,1);if(!q||100n*q.max[0]<=158n*M){failed.push([N,n,a,k,j]);continue}count++;if(min===null||q.max[0]<min)min=q.max[0]}return{count,failed,min:min?.toString()}}

function invmod(a,m){if(m===1)return 0;let x=0,y=1,b=m,c=a;while(c){let q=Math.floor(b/c);[b,c]=[c,b-q*c];[x,y]=[y,x-q*y]}return ((x%m)+m)%m}
function ratioScreen(seeds){
const bands=[[.5,1/Math.sqrt(3)],[1/Math.sqrt(3),1],[1/(2*Math.sin(2*Math.PI/9)),1/(2*Math.sin(Math.PI/9))],[1,Math.sqrt(3)]];
let out=[];for(let [N,n0,a0,m0,Tlim] of seeds){let d0=gc(n0,2*N),z0=Array.from({length:n0},(_,j)=>j).find(j=>gc(j,n0)===1&&j%d0===a0),physical=[];for(let k=1;k<m0;k++)if(gc(k,m0)===1){let R=1/(2*Math.sin(Math.PI*k/N)),ang=2*Math.PI*z0*k/n0,D=1-R*R*Math.sin(ang)**2;if(D<=1e-9)continue;for(let sg of [1,-1]){let r=R*Math.cos(ang)+sg*Math.sqrt(D);if(r*r<=.25000001)continue;let t=Math.sqrt(r*r-.25);for(let sign of [1,-1])physical.push({k,R:Math.abs(R),r:Math.abs(r),t:sign*t,sg,sign})}}
let rows=[],ws=[],lim=Number(BigInt(Tlim)*1001n/3n),cnt=0;
if(!physical.length){out.push({N,n0,a0,m0,z0,noPhysical:true,rows,ws});continue}
for(let n=N;n<=lim;n+=N){let d=gc(n,m0);if(phi(n)*2**fact(d).length>5*phi(d)*2**fact(n).length)continue;let A=new Set(Array.from({length:d},(_,i)=>i).filter(i=>gc(i,d)===1));cnt+=A.size;let J=[];for(let j=0;j<n;j++)if(gc(j,n)===1)J.push([j,Math.cos(Math.PI*j/n),Math.sin(Math.PI*j/n)]);
for(let p of physical){let iv=invmod(p.k,d);for(let [j,c,s] of J){let a=j*iv%d;if(!A.has(a))continue;let v=p.r/Math.abs(c+2*p.t*s),bad=v>1.58?'core':Math.abs(v-p.r)>1.0000001||Math.abs(v-p.R)>1.0000001?'adj':bands.some(([a,b])=>[p.R,p.r,v].every(x=>x>a+1e-7&&x<b-1e-7))?'band':null;if(bad){A.delete(a);ws.push([n,a,p.k,j,p.sg,p.sign,bad])}}if(!A.size)break}
for(let a of A)rows.push([n,a])}out.push({N,n0,a0,m0,z0,phys:physical.length,cnt,rows,ws})}return out}

function verifyRatios(list){
let low=div(bi(1),sqrt(bi(3))),bands=[[fr(1,2),low],[low,bi(1)],[div(fr(1,2),sinpi(2,9)),div(fr(1,2),sinpi(1,9))],[bi(1),sqrt(bi(3))]],cache=new Map,failed=[],counts={},nOK=0;
for(let seed of list){let {N,n0,z0,ws}=seed;for(let [n,a,k,j,sg,sgnt,why] of ws){let key=[N,n0,z0,k,sg,sgnt].join(),p=cache.get(key);if(!p){let v=zeroGeom(N,n0,k,k*z0,sg);if(!v){failed.push([N,n0,z0,n,a,k,j,'nonreal']);continue}let T=minus(sqr(v.r),fr(1,4));if(T[0]<=0n){failed.push([N,n0,z0,n,a,k,j,'nonphysical']);continue}let t=sqrt(T);p={R:v.R,r:abs(v.r),t:sgnt===1?t:ng(t)};cache.set(key,p)}
let D=abs(add(cospi(j,n),mul(bi(2),mul(p.t,sinpi(j,n))))),bad='';
if(100n*p.r[0]>158n*D[1])bad='core';else if(D[0]>0n){let v=div(p.r,D);if(abs(minus(v,p.R))[0]>M||abs(minus(v,p.r))[0]>M)bad='adj';else for(let b=0;b<bands.length;b++){let [a,h]=bands[b];if([p.R,p.r,v].every(x=>x[0]>a[1]&&x[1]<h[0])){bad='band'+(b+1);break}}}
if(!bad){failed.push([N,n0,z0,n,a,k,j,sg,sgnt,why]);continue}counts[bad]=(counts[bad]||0)+1;nOK++}}
return{nOK,counts,failed}}

function verifyN(){
let low=sqr(mul(bi(2),sinpi(19,120))),high=sqr(mul(bi(2),sinpi(21,120)));if(10n*low[0]<=9n*M||10n*high[1]>=11n*M)throw Error('angle interval');let out=[];for(let N=3;N<=3080;N++){if(N%3===0||fact(N).length<2)continue;let hit=false;for(let j=Math.ceil(19*N/120);120*j<=21*N;j++)if(gc(j,N)===1){hit=true;break}if(!hit)out.push(N)}
// Rational margin R>=13/5: (8R-10/R)/9 > (11/10)/(R-1/R).
let a=fr(13,5),left=div(minus(mul(bi(8),a),div(bi(10),a)),bi(9)),right=div(fr(11,10),minus(a,div(bi(1),a)));if(left[0]<=right[1])throw Error('spoke bound');
return out}
const EQ=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('census mismatch')};
let Ns=verifyN();EQ(Ns,[10,14,20,22,26,28,34,38,46,50,58,62,70,74]);
let COND=conductors();EQ(COND.map(q=>q.N),Ns);
let G=geometryProposals(COND),gcert=verifyGeom(G);if(gcert.failed.length)throw Error('invalid geometric witness '+JSON.stringify(gcert.failed[0]));
let lcm=(a,b)=>a/gc(a,b)*b,SEEDS=[];for(let {N,surv} of G)for(let [n,a] of surv){let m=lcm(lcm(2*N,n),4),T=5*phi(m)/2**fact(m).length;SEEDS.push([N,n,a,m,T])}
EQ(SEEDS.length,154);EQ(gcert.count,13634);EQ(Math.max(...SEEDS.map(x=>x[3])),444);EQ(Math.max(...SEEDS.map(x=>x[4])),180);
let RR=ratioScreen(SEEDS);if(RR.some(x=>x.noPhysical))throw Error('no physical witness');let RC=verifyRatios(RR);if(RC.failed.length)throw Error('invalid shifted witness '+JSON.stringify(RC.failed[0]));
EQ(RR.reduce((s,x)=>s+x.cnt,0),123288);EQ(RC.nOK,123248);
let survivors=RR.filter(x=>x.rows.length).map(({N,n0,a0,m0,rows})=>({N,n0,a0,m0,rows}));EQ(survivors.length,14);EQ(survivors.reduce((s,x)=>s+x.rows.length,0),40);
for(let {N,m0,rows} of survivors){let actual=[];for(let [n,a] of rows)for(let j=0;j<n;j++)if(gc(j,n)===1&&(j-a)%gc(n,m0)===0)actual.push([n,j]);if(N===10){if(!actual.every(([n,j])=>30%n===0))throw Error('not mu30');}
else if(N===20||N===22){if(!actual.every(([n,j])=>n===N&&[1,N-1].includes(j)))throw Error('unexpected ratio');}
else throw Error('unexpected N');}
console.log(JSON.stringify({Ns,conductorStats:COND.map(({N,max,count,last})=>[N,max,count,last]),geometry:gcert,seeds:SEEDS.length,ratio:RC,survivors}));
