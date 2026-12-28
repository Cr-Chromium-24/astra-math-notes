// Exact standalone quadratic cyclotomic 111 exclusion verification.
// No numerical trig or floating optimization is used in acceptance. Native integer branch counters only.
// scalar inequalities, norm polynomial and Sturm replay, followed by outward interval cover.
function exactScalar(){
let gcd=(a,b)=>b?gcd(b,a%b):(a<0n?-a:a),Q=(x,y=1)=>{x=BigInt(x);y=BigInt(y);if(y<0n){x=-x;y=-y;}let g=gcd(x,y);return[x/g,y/g]},a=(x,y)=>Q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),n=x=>[-x[0],x[1]],s=(x,y)=>a(x,n(y)),m=(x,y)=>Q(x[0]*y[0],x[1]*y[1]),iv=x=>Q(x[1],x[0]),d=(x,y)=>m(x,iv(y)),pw=(x,q)=>Q(x[0]**BigInt(q),x[1]**BigInt(q)),cmp=(x,y)=>x[0]*y[1]-y[0]*x[1],ok=(b,t)=>{if(!b)throw Error(t)};
let a0=Q(153,100),a1=Q(43,25),R=pw(a0,4),E=a(iv(R),d(m(Q(4),R),pw(s(R,Q(1)),2)));
ok(cmp(s(m(s(a0,Q(1)),R),iv(m(a0,R))),E)>0n,'m2 upper');ok(cmp(s(m(s(Q(1),iv(a0)),R),d(a0,R)),E)>0n,'m2 lower');
function vals(x){let R=pw(x,2),A=a(R,iv(R)),B=s(R,iv(R));return[A,B]}
let [A0,B0]=vals(a0);ok(cmp(m(A0,B0),a(A0,d(Q(4),B0)))>0n,'n4');ok(cmp(A0,Q(2768,1000))>0n,'min A');let [A1,B1]=vals(a1);ok(cmp(s(pw(a1,3),iv(pw(a1,3))),a(A1,d(Q(4),B1)))>0n,'n3');ok(cmp(a(a1,iv(a1)),Q(76,33))<0n&&cmp(a(a1,iv(a1)),Q(23025,10000))<0n,'max trace');
ok(cmp(pw(Q(2645,1000),2),Q(7))<0n&&cmp(pw(Q(1732,1000),2),Q(3))<0n&&cmp(Q(4377,2000),a(a0,iv(a0)))>0n,'minimum trace');ok(cmp(pw(Q(3605,1000),2),Q(13))<0n,'fifth trace');
function atanBounds(k,N){let v=Q(0);for(let i=0;i<N;i++)v=a(v,Q((i%2?-1:1),BigInt(2*i+1)*BigInt(k)**BigInt(2*i+1)));let e=Q(1,BigInt(2*N+1)*BigInt(k)**BigInt(2*N+1));return N%2?[s(v,e),v]:[v,a(v,e)]}
let x=atanBounds(5,8),y=atanBounds(239,3),lp=s(m(Q(16),x[0]),m(Q(4),y[1])),hp=s(m(Q(16),x[1]),m(Q(4),y[0]));let pl=Q(31415926535n,10000000000n),pu=Q(31415926536n,10000000000n);ok(cmp(lp,pl)>0n&&cmp(hp,pu)<0n,'pi bracket');
let fac=1n;function cosBound(t,N){let v=Q(0),fac=1n;for(let j=0;j<=N;j++){if(j)fac*=BigInt(2*j-1)*BigInt(2*j);v=a(v,m(Q(j%2?-1:1,fac),pw(t,2*j)));}return v}
let cosL=cosBound(m(Q(2,7),pu),9),cosU=cosBound(m(Q(2,7),pl),10);let Vlo=a(Q(1),m(Q(2),cosL)),Vhi=a(Q(1),m(Q(2),cosU));
ok(cmp(Vlo,Q(219,100))>0n,'third >2.19');ok(cmp(pw(Q(223,100),2),Q(5))<0n,'second >2.19');ok(cmp(pw(Q(223,100),2),Q(5))<0n&&cmp(Q(1415,1000),Q(0))>0n&&cmp(pw(Q(1415,1000),2),Q(2))>0n&&cmp(d(Q(323,100),Q(1415,1000)),Q(219,100))>0n,'fourth >2.19');
let AL=s(pw(Vlo,2),Q(2)),AU=s(pw(Vhi,2),Q(2));ok(cmp(AL,Q(3048917,1000000))>0n&&cmp(AU,Q(3048918,1000000))<0n,'cos interval');
let L=Q(27912878,10000000),U=Q(27912879,10000000);ok(cmp(pw(s(m(Q(2),L),Q(1)),2),Q(21))<0n&&cmp(pw(s(m(Q(2),U),Q(1)),2),Q(21))>0n,'1st interval');ok(cmp(pw(s(Q(3236067,1000000),Q(1)),2),Q(5))<0n&&cmp(pw(s(Q(3236069,1000000),Q(1)),2),Q(5))>0n,'4th interval');
// Recompute the norm polynomial from the r=-1 exact reduced relation.
let ac=[-242,172,-8,-9].map(BigInt),bc=[-426,320,-8,-15].map(BigInt),pm=(a,b)=>{let c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c;},aa=pm(ac,ac),ab=pm(ac,bc),bb=pm(bc,bc),N=aa.map((x,i)=>5n*x-ab[i]-bb[i]);ok(N.join(',')==='8252,7112,-2320,-3168,-228,288,45','norm polynomial');
return {rationalChecks:true,norm:N.map(String)}}

function sturmCheck(){
const g=(a,b)=>b?g(b,a%b):(a<0n?-a:a),abs=x=>x<0n?-x:x;
function trim(a){while(a.length&&!a.at(-1))a.pop();return a}
function prim(a){let h=a.reduce((x,y)=>g(x,y),0n);return h?a.map(x=>x/h):a}
function rem(a,b){a=[...a];let bl=b.at(-1),sg=bl<0n?-1n:1n;while(a.length>=b.length&&a.length){let d=a.length-b.length,al=a.at(-1),v=a.map(x=>x*abs(bl));for(let i=0;i<b.length;i++)v[i+d]-=al*sg*b[i];a=prim(trim(v));}return prim(a.map(x=>-x))}
const f=[8252n,7112n,-2320n,-3168n,-228n,288n,45n],D=f.slice(1).map((x,i)=>x*BigInt(i+1)),S=[f,prim(D)];while(S.at(-1).length){let z=rem(S.at(-2),S.at(-1));if(!z.length)break;S.push(z)}
const ev=(f,x)=>f.reduceRight((a,c)=>a*x+c,0n),sg=x=>x>0n?1:x<0n?-1:0,at=x=>S.map(s=>sg(ev(s,x))).filter(v=>v!==0),varn=s=>s.slice(1).filter((x,i)=>x!==s[i]).length;
let L=at(-2n),R=at(2n);if(varn(L)-varn(R)!==1||[-2n,-1n,0n,1n,2n].some(x=>ev(f,x)===0n))throw Error('failed');
return {S:S.map(p=>p.map(String)),signs:[L,R],count:varn(L)-varn(R),integer:[-2n,-1n,0n,1n,2n].map(x=>String(ev(f,x)))};
}
function coreEllipseCheck(){
const S=1000000000n,gcd=(a,b)=>b?gcd(b,a%b):a;
const fdiv=(a,b)=>a<0n?-((-a+b-1n)/b):a/b;
const cdiv=(a,b)=>-fdiv(-a,b);
const I=(p,q=1)=>{p=BigInt(p);q=BigInt(q);return [fdiv(p*S,q),cdiv(p*S,q)]};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));let lo=v.reduce((x,y)=>x<y?x:y),hi=v.reduce((x,y)=>x>y?x:y);return [fdiv(lo,S),cdiv(hi,S)]};
const sq=a=>{let x=a[0]*a[0],y=a[1]*a[1];return [a[0]*a[1]<=0n?0n:fdiv(x<y?x:y,S),cdiv(x>y?x:y,S)]};
const M=(a,k)=>mul(a,I(k)),sum=(...a)=>a.reduce(add,I(0)),prod=(...a)=>a.reduce(mul,I(1)),half=a=>mul(a,I(1,2)),one=I(1),two=I(2),four=I(4);
function data(A,p,r,n){let u=mul(p,r),h=add(p,r),q2=mul(sub(one,sq(p)),sub(one,sq(r))),D=mul(sub(A,M(p,2)),sub(A,M(r,2))),K=M(sub(one,u),2),L=sub(D,K),J=add(D,K),T=half(add(one,u)),S0=M(add(one,u),2),U=half(sub(one,u)),B2=sub(sq(A),four),An=mul(add(A,two),n===1?one:sq(sub(A,one))),Bn=mul(sub(A,two),n===1?one:sq(add(A,one)));
let re=sum(mul(sq(A),sub(mul(add(sq(L),M(q2,4)),T),M(mul(L,q2),2))),M(prod(A,h,sub(mul(K,L),M(q2,4))),2),mul(add(sq(K),M(q2,4)),S0),M(mul(K,q2),-8));
let im=mul(B2,sub(mul(add(sq(J),M(q2,4)),U),M(mul(J,q2),2)));
let ore=sum(mul(sq(A),sum(M(mul(L,T),4),neg(half(sq(L))),M(q2,-2))),M(prod(A,h,sub(K,L)),4),M(sq(K),2),M(mul(K,S0),-4),M(q2,8));
let oim=mul(B2,sum(half(sq(J)),M(mul(J,U),-4),M(q2,2)));
return [sub(add(mul(re,Bn),mul(im,An)),prod(sq(D),An,Bn)),add(mul(ore,Bn),mul(oim,An))]}
function run(A0,n,mode){let todo=[[A0,[-S,S],[-S,S],0]],cnt={vis:0,discard:0,good:0,max:0};
while(todo.length){let [A,p,r,dep]=todo.pop();cnt.vis++;cnt.max=Math.max(cnt.max,dep);let C=sub(M(sub(one,sq(p)),4),mul(sub(A,two),sub(A,M(p,2))));if(C[1]<0n){cnt.discard++;continue;}let [E,O]=data(A,p,r,n);
if((mode==='positive'&& E[0]>0n)||(mode==='negative'&&E[1]<0n)||(mode==='odd'&&(O[0]>0n||E[0]>0n||E[1]<0n))){cnt.good++;continue;}
let v=[A,p,r],i=0;for(let j=1;j<3;j++)if(v[j][1]-v[j][0]>v[i][1]-v[i][0])i=j;let z=v[i],mid=(z[0]+z[1])/2n;if(mid<=z[0]||mid>=z[1]||dep>60)throw Error('undecided '+JSON.stringify([A,p,r].map(x=>x.map(String))));for(let b of [[z[0],mid],[mid,z[1]]]){let w=v.slice();w[i]=b;todo.push([...w,dep+1]);}}
return cnt;}
let r=[run([I(2768,1000)[0],I(10,3)[1]],1,'positive'),run([I(3)[0],I(10,3)[1]],3,'negative'),run([I(27912878,10000000)[0],I(27912879,10000000)[1]],3,'odd')];return r;
}

function core123(){
const S=1000000000n;
const fdiv=(a,b)=>a<0n?-((-a+b-1n)/b):a/b,cdiv=(a,b)=>-fdiv(-a,b);
const I=(p,q=1)=>{p=BigInt(p);q=BigInt(q);return[fdiv(p*S,q),cdiv(p*S,q)]};
const add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
const mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y)),lo=v.reduce((x,y)=>x<y?x:y),hi=v.reduce((x,y)=>x>y?x:y);return[fdiv(lo,S),cdiv(hi,S)]};
const sq=a=>{let x=a[0]*a[0],y=a[1]*a[1];return[a[0]*a[1]<=0n?0n:fdiv(x<y?x:y,S),cdiv(x>y?x:y,S)]};
const inv=a=>{if(a[0]<=0n)throw Error('bad reciprocal');return[fdiv(S*S,a[1]),cdiv(S*S,a[0])]};
const M=(a,k)=>mul(a,I(k)),sum=(...a)=>a.reduce(add,I(0)),prod=(...a)=>a.reduce(mul,I(1)),half=a=>mul(a,I(1,2)),one=I(1),two=I(2),four=I(4);
function chart(t,s){let t2=sq(t),D=add(one,t2),p=mul(sub(one,t2),inv(D)),q=mul(M(t,2),inv(D));if(s<0){p=neg(p);q=neg(q)}return [p,q];}
function F(A,P,Q,n){let [p,s]=P,[r,t]=Q,pr=mul(p,r),q=mul(s,t),h=add(p,r),D=mul(sub(A,M(p,2)),sub(A,M(r,2))),K=M(sum(one,neg(pr),neg(q)),2),T=half(sum(one,pr,neg(q))),S2=M(sum(one,pr,q),2),U=half(sum(one,neg(pr),q)),B2=sub(sq(A),four),L=sub(D,K),J=add(D,K),An=n===1?add(A,two):n===2?sq(A):mul(add(A,two),sq(sub(A,one))),Bn=n===1?sub(A,two):n===2?B2:mul(sub(A,two),sq(add(A,one)));
let Re=sum(prod(sq(A),sq(L),T),M(prod(A,K,L,h),2),mul(sq(K),S2)),Im=prod(B2,sq(J),U);return sub(add(mul(Re,Bn),mul(Im,An)),prod(sq(D),An,Bn))}
function run(A){let st=[],cnt={vis:0,max:0,reject:[0,0,0]};for(let a of [-1,1])for(let b of [-1,1])for(let c of [-1,1])st.push([A,[-S,S],[-S,S],[-S,S],[a,b,c],0]);
while(st.length){let [A,x,y,z,s,dep]=st.pop();cnt.vis++;cnt.max=Math.max(cnt.max,dep);let P=[chart(x,s[0]),chart(y,s[1]),chart(z,s[2])],hit=false;for(let i=0;i<3;i++){let f=F(A,P[i],P[(i+1)%3],i+1);if(f[0]>0n||f[1]<0n){cnt.reject[i]++;hit=true;break;}}if(hit)continue;
let v=[A,x,y,z],i=0;for(let j=1;j<4;j++)if(v[j][1]-v[j][0]>v[i][1]-v[i][0])i=j;let b=v[i],mid=(b[0]+b[1])/2n;if(mid<=b[0]||mid>=b[1]||dep>70)throw Error('undecided '+JSON.stringify([v,s].map(x=>x.map(String))));
for(let b2 of [[b[0],mid],[mid,b[1]]]){let w=v.slice();w[i]=b2;st.push([...w,s,dep+1]);}}
return cnt;}
return [[I(27912878,10000000)[0],I(27912879,10000000)[1]],I(3),[I(3048917,1000000)[0],I(3048918,1000000)[1]],[I(3236067,1000000)[0],I(3236069,1000000)[1]]].map(run)
}
function reduceSpecialPolynomial(){
const ae=(x,y)=>[x[0]+y[0],x[1]+y[1]],ne=x=>[-x[0],-x[1]],me=(x,y)=>[x[0]*y[0]+5n*x[1]*y[1],x[0]*y[1]+x[1]*y[0]+x[1]*y[1]],p0=()=>[0n,0n];
const C=(x,y=0)=>[[BigInt(x),BigInt(y)]],A=C(0,1),T=[[0n,0n],[1n,0n]];
const add=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>ae(a[i]||p0(),b[i]||p0())),neg=a=>a.map(ne),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>{let c=Array.from({length:a.length+b.length-1},p0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=ae(c[i+j],me(a[i],b[j]));return c},prod=(...a)=>a.reduce(mul,C(1)),sq=a=>mul(a,a);
const D=prod(sub(A,T),add(A,C(2))),K=add(C(2),T),H=sub(sub(sq(A),mul(add(A,C(1)),T)),C(2));
const F=sub(add(prod(sub(C(2),T),sq(H),sq(add(A,C(1)))),prod(add(C(2),T),sq(add(D,K)),sq(sub(A,C(1))))),prod(C(4),sq(sub(A,T)),add(A,C(2)),sq(sub(A,C(1))),sq(add(A,C(1)))));
const expect=[[-1704n,-968n],[1280n,688n],[-32n,-32n],[-60n,-36n]];if(F.length!==4||F.some((x,i)=>x[0]!==expect[i][0]||x[1]!==expect[i][1]))throw Error('special polynomial reduction');return F.map(x=>x.map(String));}

const result={specialPolynomial:reduceSpecialPolynomial(),scalar:exactScalar(),sturm:sturmCheck(),zeroPatterns:coreEllipseCheck(),triple123:core123()};
const z=result.zeroPatterns.map(o=>o.vis).join(','),t=result.triple123.map(o=>o.vis).join(',');
if(z!=='18603,1431,677'||t!=='105508,48592,42180,23924')throw Error('unexpected coverage counts');
console.log(JSON.stringify(result));
