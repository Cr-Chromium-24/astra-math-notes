// Independent Cold replay. Floating arithmetic proposes candidates only, with explicit existential compatibility checks.
// All accepted exclusions are outward interval comparisons. Every class lacking a validated witness survives.
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){let c=a%b;a=b;b=c}return a},mod=(a,m)=>(a%m+m)%m,lcm=(a,b)=>a/gcd(a,b)*b;
function assert(a,msg){if(!a)throw Error(msg)}
const PHI=new Uint32Array(945000),OMEGA=new Uint8Array(945000);for(let n=0;n<PHI.length;n++)PHI[n]=n;for(let p=2;p<PHI.length;p++)if(PHI[p]===p)for(let n=p;n<PHI.length;n+=p){PHI[n]-=PHI[n]/p;OMEGA[n]++;}
const units=n=>Array.from({length:n},(_,i)=>i).filter(j=>gcd(j,n)===1);
function Nlist(){let ret=[];for(let N=3;N<=3080;N++)if(N%3&&OMEGA[N]>=2){let good=false;for(let j=Math.ceil(19*N/120);120*j<=21*N;j++)if(gcd(j,N)===1){good=true;break}if(!good)ret.push(N);}return ret}
const SCALE=10n**14n;
function floor(a,b){if(b<0n)return floor(-a,-b);return a<0n?-((-a+b-1n)/b):a/b}
const ceil=(a,b)=>-floor(-a,b);
const I=(a,b=1)=>[floor(BigInt(a)*SCALE,BigInt(b)),ceil(BigInt(a)*SCALE,BigInt(b))];
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
const extrema=v=>[v.reduce((a,b)=>a<b?a:b),v.reduce((a,b)=>a>b?a:b)];
function mul(a,b){let [l,u]=extrema(a.flatMap(x=>b.map(y=>x*y)));return [floor(l,SCALE),ceil(u,SCALE)]}
function sq(a){let [l,u]=extrema([a[0]*a[0],a[1]*a[1]]);return[a[0]<=0n&&a[1]>=0n?0n:floor(l,SCALE),ceil(u,SCALE)]}
function abs(a){let [l,u]=extrema(a.map(x=>x<0n?-x:x));return[a[0]<=0n&&a[1]>=0n?0n:l,u]}
function inv(a){if(a[0]*a[1]<=0n)throw Error('invalid inv');return[floor(SCALE*SCALE,a[1]),ceil(SCALE*SCALE,a[0])]}
function root(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)/2n;if(y>=x)return x;x=y;}}
function sqrt(a){if(a[0]<0n)throw Error('invalid sqrt');let u=root(a[1]*SCALE);return[root(a[0]*SCALE),u*u===a[1]*SCALE?u:u+1n]}
let PI=I(3141592653589793n,1000000000000000n);PI=[PI[0],I(3141592653589794n,1000000000000000n)[1]];
// Prove the stored rational pi bounds by independently summing arctan alternating terms exactly.
let G=(a,b)=>b?G(b,a%b):(a<0n?-a:a),Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}let c=G(a,b);return[a/c,b/c]},qa=(a,b)=>Q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),qn=a=>[-a[0],a[1]],qs=(a,b)=>qa(a,qn(b)),qm=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),qc=(a,b)=>a[0]*b[1]-b[0]*a[1];
function at(q,K){let a=Q(0);for(let j=0;j<K;j++)a=qa(a,Q(j%2?-1:1,BigInt(2*j+1)*BigInt(q)**BigInt(2*j+1)));let e=Q(1,BigInt(2*K+1)*BigInt(q)**BigInt(2*K+1));return K%2?[qs(a,e),a]:[a,qa(a,e)]}
let x=at(5,14),y=at(239,5),piLo=qs(qm(Q(16),x[0]),qm(Q(4),y[1])),piHi=qs(qm(Q(16),x[1]),qm(Q(4),y[0]));
assert(qc(piLo,Q(3141592653589793n,1000000000000000n))>0n&&qc(piHi,Q(3141592653589794n,1000000000000000n))<0n,'Machin pi');
let cache=new Map;
function sin(a,b){a=mod(a,2*b);if(a>b)return neg(sin(a-b,b));if(2*a>b)return sin(b-a,b);let g=gcd(a,b);a/=g;b/=g;let key=a+'/'+b;if(cache.has(key))return cache.get(key);if(a===0)return I(0);if(2*a===b)return I(1);let t=mul(PI,I(a,b)),xx=sq(t),v=t,lo=0n,hi=0n;
for(let k=1;k<=10;k++){t=mul(mul(t,xx),I(1,(2*k)*(2*k+1)));v=k%2?sub(v,t):add(v,t);if(k===9)lo=v[0];if(k===10)hi=v[1];}let ans=[lo,hi];cache.set(key,ans);return ans}
const cos=(a,b)=>sin(b+2*a,2*b);
const half=I(1,2),one=I(1),coreBound=I(158,100),L2=inv(sqrt(I(3))),bands=[[half,L2],[L2,one],[mul(half,inv(sin(2,9))),mul(half,inv(sin(1,9)))],[one,sqrt(I(3))]];
function exactBase(N,n,k,j,sg){let R=mul(half,inv(sin(k,N))),A=mul(R,cos(2*j,n)),B=mul(R,sin(2*j,n)),D=sub(one,sq(B));if(D[0]<=0n)return null;let w=sqrt(D);return{R:abs(R),r:abs(sg===1?add(A,w):sub(A,w)),Mx:add(abs(A),w)}}
function normalBounds(){let lo=sq(mul(I(2),sin(19,120))),hi=sq(mul(I(2),sin(21,120)));assert(lo[0]>I(9,10)[1]&&hi[1]<I(11,10)[0],'forbidden phase');let R=I(13,5),a=sub(R,inv(R)),b=add(R,inv(R));assert(a[0]>add(mul(b,I(1,9)),mul(I(11,10),inv(a)))[1],'archimedean integer spoke margin')}
function conductorCensus(N){let d0=2*N,C=N===10?12:N,T=C*PHI[d0]/2**OMEGA[d0],max=N===10?3696:Number(BigInt(T)*65345280n/92160n);
let rows=[],uc=new Map;for(let n=3;n<=max;n++)if(n!==4){let g=gcd(n,d0),U=uc.get(g);if(!U){U=units(g);uc.set(g,U)}let b=new Uint8Array(g),todo=U.length;
for(let j=Math.floor(n/C);j>=1&&todo;j--)if(gcd(j,n)===1){for(let r of [j%g,mod(-j,g)])if(!b[r]){b[r]=1;todo--;}}
if(todo)for(let a of U)if(!b[a])rows.push([n,a]);}return{N,max,rows}}
function phasePropose(N,n,a){let g=gcd(n,2*N);for(let k=2*N-1;k>=1;k--)if(gcd(k,2*N)===1){let R=1/(2*Math.sin(Math.PI*k/N));for(let j=n-1;j>=0;j--)if(gcd(j,n)===1&&mod(j-a*k,g)===0){let u=2*Math.PI*j/n,D=1-R*R*Math.sin(u)**2;if(D>1e-9&&Math.abs(R*Math.cos(u))+Math.sqrt(D)>1.58000001){let B=exactBase(N,n,k,j,1);if(B&&B.Mx[0]>coreBound[1])return[k,j];}}}return null}
function markSeed(N,n,a){let d=gcd(n,2*N),j=units(n).find(k=>k%d===a),L=lcm(lcm(2*N,n),4);assert(j!==undefined,'seed compatibility');let T=5*PHI[L]/2**OMEGA[L];return{N,n,a,j,L,T}}
function baseProposals(s){let {N,n,j,L}=s,E=[];for(let k=L-1;k>=1;k--)if(gcd(k,L)===1){let R=1/(2*Math.sin(Math.PI*k/N)),u=2*Math.PI*k*j/n,D=1-R*R*Math.sin(u)**2;if(D<=1e-9)continue;for(let sign of [-1,1]){let r=Math.abs(R*Math.cos(u)+sign*Math.sqrt(D));if(r<=.50000001)continue;let actual=exactBase(N,n,k,k*j,sign);if(!actual||actual.r[0]<=half[1])continue;let t=sqrt(sub(sq(actual.r),I(1,4)));for(let ts of [-1,1])E.push({k,sgn:sign,sign:ts,R:Math.abs(R),r,t:ts*Math.sqrt(r*r-.25),actual:{R:actual.R,r:actual.r,t:ts===1?t:neg(t)}})}}return E}
const fpBands=[[.5,1/Math.sqrt(3)],[1/Math.sqrt(3),1],[1/(2*Math.sin(2*Math.PI/9)),1/(2*Math.sin(Math.PI/9))],[1,Math.sqrt(3)]];
function exactRatio(p,j,n){let den=abs(add(cos(j,n),mul(I(2),mul(p.actual.t,sin(j,n)))));if(p.actual.r[0]*100n>den[1]*158n)return 'core';if(den[0]<=0n)return null;let r=mul(p.actual.r,inv(den));if(abs(sub(r,p.actual.r))[0]>SCALE||abs(sub(r,p.actual.R))[0]>SCALE)return'adj';for(let b=0;b<bands.length;b++){let [l,u]=bands[b];if([r,p.actual.r,p.actual.R].every(a=>a[0]>l[1]&&a[1]<u[0]))return'band'+(b+1);}return null}
function ratioCensus(s){let E=baseProposals(s);assert(E.length,'seed no certified physical chart');let {N,L,T}=s,max=Number(BigInt(T)*1001n/3n),rows=[],tested=0,rej={},U=new Map;
for(let n=N;n<=max;n+=N){let g=gcd(n,L);if(PHI[n]*2**OMEGA[g]>5*PHI[g]*2**OMEGA[n])continue;let base=U.get(g);if(!base){base=units(g);U.set(g,base)}let alive=new Uint8Array(g),count=base.length;for(let a of base)alive[a]=1;tested+=count;
let J=units(n).map(j=>[j,Math.cos(Math.PI*j/n),Math.sin(Math.PI*j/n)]);for(let p of E){if(!count)break;let invk=units(g).find(a=>mod(a*p.k,g)===(1%g));assert(invk!==undefined,'inverse');for(let v=J.length-1;v>=0&&count;v--){let [j,c,s]=J[v],a=mod(j*invk,g);if(!alive[a])continue;let r=p.r/Math.abs(c+2*p.t*s);if(r>1.58000001||Math.abs(r-p.r)>1.0000001||Math.abs(r-p.R)>1.0000001||fpBands.some(([l,u])=>[p.R,p.r,r].every(q=>l+1e-7<q&&q<u-1e-7))){assert(gcd(p.k,L)===1&&gcd(j,n)===1&&mod(j-a*p.k,g)===0,'all actual phase congruences');let reason=exactRatio(p,j,n);if(reason){alive[a]=0;count--;rej[reason]=(rej[reason]||0)+1;}}}}
for(let a of base)if(alive[a])rows.push([n,a]);}
return{...s,tested,rej,rows}}
function run(){normalBounds();let Ns=Nlist();assert(Ns.join()==='10,14,20,22,26,28,34,38,46,50,58,62,70,74','N bounds');let A=Ns.map(conductorCensus),nclasses=A.reduce((a,x)=>a+x.rows.length,0),seeds=[];for(let {N,rows} of A)for(let [n,a] of rows)if(!phasePropose(N,n,a))seeds.push(markSeed(N,n,a));let result=seeds.map(ratioCensus),surv=result.filter(r=>r.rows.length);let tested=result.reduce((a,r)=>a+r.tested,0),reasons={};for(let r of result)for(let [k,v] of Object.entries(r.rej))reasons[k]=(reasons[k]||0)+v;
for(let s of surv){let Z=s.rows.flatMap(([n,a])=>units(n).filter(j=>j%gcd(n,s.L)===a).map(j=>[n,j]));if(s.N===10)assert(Z.every(([n,j])=>30%n===0),'not mu30');else{assert(s.N===20||s.N===22,'unexpected other outsider order');assert(Z.every(([n,j])=>n===s.N&&[1,n-1].includes(j)),'unexpected core twist');}}
assert(nclasses===13788&&seeds.length===154&&tested===123288&&surv.length===14&&surv.reduce((a,r)=>a+r.rows.length,0)===40,'independent coverage/count mismatch');return {Ns,census:A.map(({N,max,rows})=>[N,max,rows.length]),nclasses,seeds:seeds.length,maximumSeed:Math.max(...seeds.map(s=>s.L)),threshold:Math.max(...seeds.map(s=>s.T)),tested,reasons,survivors:surv.map(({N,n,a,L,rows})=>({N,n,a,L,rows}))};}
console.log(JSON.stringify(run()));
