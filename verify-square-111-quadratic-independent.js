// Independent Cold verification of quadratic cyclotomic 111 exclusion.
// 10^12 directed intervals, formal q-even/odd algebra, 64 quadrant charts,
// finite-difference cubic and ordinary rational Sturm division. Standalone.
const M=1000000000000n;
function floor(a,b){if(b<0n)return floor(-a,-b);let q=a/b;return a<0n&&a%b!==0n?q-1n:q}
const ceil=(a,b)=>-floor(-a,b),B=x=>[BigInt(x)*M,BigInt(x)*M],Q=(a,b)=>[floor(BigInt(a)*M,BigInt(b)),ceil(BigInt(a)*M,BigInt(b))],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,neg(b));
function mul(a,b){let x=a[0]*b[0],y=a[0]*b[1],z=a[1]*b[0],w=a[1]*b[1],l=x<y?x:y,u=x>y?x:y;if(z<l)l=z;if(w<l)l=w;if(z>u)u=z;if(w>u)u=w;return [floor(l,M),ceil(u,M)]}
function sq(a){let l=a[0]*a[0],u=a[1]*a[1];return [a[0]<=0n&&a[1]>=0n?0n:floor(l<u?l:u,M),ceil(l>u?l:u,M)]}
function div(a,b){if(b[0]<=0n)throw Error('div');return mul(a,[floor(M*M,b[1]),ceil(M*M,b[0])])}
const C=(a,k)=>mul(a,B(k)),sum=(...x)=>x.reduce(add,B(0)),prod=(...x)=>x.reduce(mul,B(1)),half=a=>[floor(a[0],2n),ceil(a[1],2n)],one=B(1),two=B(2),four=B(4);
function ell(A,n){if(n===1)return[add(A,two),sub(A,two)];if(n===2)return[sq(A),sub(sq(A),four)];return[mul(add(A,two),sq(sub(A,one))),mul(sub(A,two),sq(add(A,one)))]}
function evenodd(A,p,r,n){
let v=mul(p,r),h=add(p,r),Y=mul(sub(one,sq(p)),sub(one,sq(r))),D=mul(sub(A,C(p,2)),sub(A,C(r,2)));
const P=a=>[a,B(0)],pa=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])],pn=a=>a.map(neg),ps=(a,b)=>pa(a,pn(b)),pm=(a,b)=>[add(mul(a[0],b[0]),prod(a[1],b[1],Y)),add(mul(a[0],b[1]),mul(a[1],b[0]))],pq=a=>[add(sq(a[0]),mul(sq(a[1]),Y)),C(mul(a[0],a[1]),2)],pt=(a,k)=>a.map(x=>mul(x,k));
let K=[C(sub(one,v),2),B(-2)],L=ps(P(D),K),J=pa(P(D),K),T=[half(add(one,v)),Q(-1,2)],S=[C(add(one,v),2),B(2)],U=[half(sub(one,v)),Q(1,2)];
let re=pa(pa(pt(pm(pq(L),T),sq(A)),pt(pm(K,L),C(mul(A,h),2))),pm(pq(K),S)),im=pt(pm(pq(J),U),sub(sq(A),four)),[an,bn]=ell(A,n);
return ps(pa(pt(re,bn),pt(im,an)),P(prod(sq(D),an,bn)))}
function scalarF(A,[p,si],[r,t],n){
let pr=mul(p,r),q=mul(si,t),D=mul(sub(A,C(p,2)),sub(A,C(r,2))),K=C(sub(sub(one,pr),q),2),L=sub(D,K),J=add(D,K),T=half(sub(add(one,pr),q)),S=C(add(add(one,pr),q),2),U=half(add(sub(one,pr),q));
let re=add(add(prod(sq(A),sq(L),T),C(prod(A,K,L,add(p,r)),2)),mul(sq(K),S)),im=prod(sub(sq(A),four),sq(J),U),[an,bn]=ell(A,n);return sub(add(mul(re,bn),mul(im,an)),prod(sq(D),an,bn))}
function chart(x,P,Q){let d=add(one,sq(x)),u=div(sub(one,sq(x)),d),v=div(C(x,2),d);return [P>0?u:neg(u),Q>0?v:neg(v)]}
function split(box){let k=0;for(let i=1;i<box.length;i++)if(box[i][1]-box[i][0]>box[k][1]-box[k][0])k=i;let [a,b]=box[k],m=floor(a+b,2n);if(m<=a||m>=b)throw Error('no split');return [[a,m],[m,b]].map(t=>box.map((x,i)=>i===k?t:x))}
let outZero=[];function runZero(A,n,mode){let todo=[[[A,[-M,M],[-M,M]],0]],vis=0,rej=[0,0],max=0;while(todo.length){let [box,depth]=todo.pop();vis++;max=Math.max(max,depth);let [A,p,r]=box,Z=sub(C(sub(one,sq(p)),4),mul(sub(A,two),sub(A,C(p,2))));if(Z[1]<0n){rej[0]++;continue}let [E,O]=evenodd(A,p,r,n);
if(mode===0?E[0]>0n:mode===1?E[1]<0n:O[0]>0n||E[0]>0n||E[1]<0n){rej[1]++;continue}if(depth>=60)throw Error('undecided zero');for(let b of split(box))todo.push([b,depth+1])}return {vis,rej,max}}
const RANGES=[[Q(27912878,10000000)[0],Q(27912879,10000000)[1]],B(3),[Q(3048917,1000000)[0],Q(3048918,1000000)[1]],[Q(3236067,1000000)[0],Q(3236069,1000000)[1]]];
function runTriple(A){let todo=[],vis=0,rej=[0,0,0],max=0;for(let s of [-1,1])for(let t of [-1,1])for(let u of [-1,1])for(let v of [-1,1])for(let w of [-1,1])for(let r of [-1,1])todo.push([[A,[0n,M],[0n,M],[0n,M]],[s,t,u,v,w,r],0]);
while(todo.length){let [box,sg,dep]=todo.pop();vis++;max=Math.max(max,dep);let [A,x,y,z]=box,T=[chart(x,sg[0],sg[1]),chart(y,sg[2],sg[3]),chart(z,sg[4],sg[5])],ok=false;for(let j of [0,1,2]){let f=scalarF(A,T[j],T[(j+1)%3],j+1);if(f[0]>0n||f[1]<0n){rej[j]++;ok=true;break}}if(ok)continue;if(dep>=65)throw Error('undecided triple');for(let b of split(box))todo.push([b,sg,dep+1])}return {vis,rej,max}}
function zeroRuns(){return [runZero([Q(2768,1000)[0],Q(10,3)[1]],1,0),runZero([B(3)[0],Q(10,3)[1]],3,1),runZero(RANGES[0],3,2)]}
function isqrt(n){if(n<0n)throw Error('sqrt');if(n<2n)return n;let x=n,y=(x+1n)>>1n;while(y<x){x=y;y=(x+n/x)>>1n}return x}
const sqrt=a=>[isqrt(a[0]*M),isqrt(a[1]*M)+1n],pw=(a,n)=>n===0?one:n===1?a:mul(pw(a,n>>1),mul(pw(a,n>>1),n%2?a:one)),inv=a=>div(one,a),gt=(a,b)=>a[0]>b[1];
function check(b,s){if(!b)throw Error(s)}
function atanInv(q,n){let z=B(0);for(let k=0;k<n;k++){let t=Q(1n,BigInt(2*k+1)*BigInt(q)**BigInt(2*k+1));z=add(z,k%2?neg(t):t)}let r=Q(1n,BigInt(2*n+1)*BigInt(q)**BigInt(2*n+1));return n%2?[z[0]-r[1],z[1]]:[z[0],z[1]+r[1]]}
function cosBound(x){let t=one,z=one,x2=sq(x);for(let k=1;k<=10;k++){t=mul(mul(t,x2),Q(1,(2*k-1)*(2*k)));z=add(z,k%2?neg(t):t)}let d=mul(mul(t,x2),Q(1,21*22));return[z[0]-d[1],z[1]]}
function scalars(){
let a0=Q(153,100),a1=Q(43,25),h0=add(a0,inv(a0)),h1=add(a1,inv(a1)),r=pw(a0,4),E=add(inv(r),div(C(r,4),sq(sub(r,one))));
check(gt(sub(mul(sub(a0,one),r),inv(mul(a0,r))),E),'m2 upper');
check(gt(sub(mul(sub(one,inv(a0)),r),div(a0,r)),E),'m2 lower');
function vals(a){let R=sq(a);return [add(R,inv(R)),sub(R,inv(R))]}
let [A0,B0]=vals(a0),[A1,B1]=vals(a1);
check(gt(mul(A0,B0),add(A0,div(four,B0))),'n4');check(gt(A0,Q(2768,1000)),'A floor');
check(gt(sub(pw(a1,3),inv(pw(a1,3))),add(A1,div(four,B1))),'n3');check(gt(Q(76,33),h1),'CMS cutoff');
let pi=sub(C(atanInv(5,14),16),C(atanInv(239,5),4)),H=[half(add(sqrt(B(7)),sqrt(B(3)))),sqrt(B(5)),add(one,C(cosBound(mul(Q(2,7),pi)),2)),div(add(one,sqrt(B(5))),sqrt(B(2))),half(add(one,sqrt(B(13))))];
check(gt(H[0],h0),'gap > a0');for(let h of H.slice(1))check(gt(h,H[0]),'gap minimum');check(gt(H[4],h1),'fifth too high');
for(let i=0;i<4;i++){let A=sub(sq(H[i]),two),target=RANGES[i];if(i===1)continue; /* sqrt(5)^2-2=3 exactly. */ check(A[0]>=target[0]&&A[1]<=target[1],'A interval '+i)}
return {pi:pi.map(String),H:H.map(t=>t.map(String)),A0:A0.map(String),gap:h0.map(String),upperTrace:h1.map(String)}}
// Q(A), A²=A+5, independently derive the cubic by exact finite differences.
const aa=(a,b)=>[a[0]+b[0],a[1]+b[1]],nn=a=>[-a[0],-a[1]],ss=(a,b)=>aa(a,nn(b)),mm=(a,b)=>[a[0]*b[0]+5n*a[1]*b[1],a[0]*b[1]+a[1]*b[0]+a[1]*b[1]],dd=(a,k)=>{if(a.some(x=>x%k!==0n))throw Error('div component');return a.map(x=>x/k)},cc=x=>[BigInt(x),0n],xx=[0n,1n],zz=[0n,0n];
function fval(W){let W0=cc(W),D=mm(ss(xx,W0),aa(xx,cc(2))),K=aa(cc(2),W0),H=ss(ss(mm(xx,xx),mm(aa(xx,cc(1)),W0)),cc(2)),Am=ss(xx,cc(1)),Ap=aa(xx,cc(1)),p=(...a)=>a.reduce(mm,cc(1));
return ss(aa(p(ss(cc(2),W0),H,H,Ap,Ap),p(aa(cc(2),W0),aa(D,K),aa(D,K),Am,Am)),p(cc(4),ss(xx,W0),ss(xx,W0),aa(xx,cc(2)),Am,Am,Ap,Ap))}
function cubic(){let V=[0,1,2,3].map(fval),d1=ss(V[1],V[0]),d2=aa(ss(V[2],mm(cc(2),V[1])),V[0]),d3=ss(aa(ss(V[3],mm(cc(3),V[2])),mm(cc(3),V[1])),V[0]);let a3=dd(d3,6n),a2=ss(dd(d2,2n),mm(cc(3),a3)),a1=ss(ss(d1,a2),a3);return [V[0],a1,a2,a3].map(t=>dd(t,-4n))}
function norm(c){let p=Array(7).fill(0n);for(let i=0;i<c.length;i++)for(let j=0;j<c.length;j++){let [b,a]=c[i],[d,e]=c[j];p[i+j]+=5n*a*e-a*d-b*d}return p}
function sturm(f){
function g(a,b){return b===0n?(a<0n?-a:a):g(b,a%b)}function q(a,b=1n){if(b<0n){a=-a;b=-b}let d=g(a,b);return [a/d,b/d]}
let a=(x,y)=>q(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),s=(x,y)=>a(x,[-y[0],y[1]]),m=(x,y)=>q(x[0]*y[0],x[1]*y[1]),d=(x,y)=>q(x[0]*y[1],x[1]*y[0]);function trim(t){while(t.length&&t.at(-1)[0]===0n)t.pop();return t}
function rem(P,Q){let R=P.slice();while(R.length>=Q.length&&R.length){let t=R.length-Q.length,x=d(R.at(-1),Q.at(-1));for(let j=0;j<Q.length;j++)R[j+t]=s(R[j+t],m(x,Q[j]));trim(R)}return R.map(t=>[-t[0],t[1]])}
let F=f.map(x=>q(x)),G=f.slice(1).map((x,i)=>q(x*BigInt(i+1))),L=[F,G];while(L.at(-1).length){let t=rem(L.at(-2),L.at(-1));if(!t.length)break;L.push(t)}function ev(p,x){return p.reduceRight((v,t)=>a(m(v,q(x)),t),q(0n))[0]}
let signs=[-2n,2n].map(x=>L.map(p=>Number(ev(p,x)>0n)-Number(ev(p,x)<0n)).filter(x=>x!==0)),variation=s=>s.slice(1).filter((x,i)=>x!==s[i]).length,c=variation(signs[0])-variation(signs[1]),integers=[-2n,-1n,0n,1n,2n].map(x=>ev(F,x));check(c===1&&integers.every(x=>x!==0n),'Sturm');return {signs,c,integers:integers.map(String),chain:L.map(p=>p.map(t=>t.map(String)))}}
function normSturm(){let c=cubic(),f=norm(c);check(f.map(String).join(',')==='8252,7112,-2320,-3168,-228,288,45','norm');return {c:c.map(t=>t.map(String)),f:f.map(String),sturm:sturm(f)}}

let scalar=scalars(),normResult=normSturm(),zeros=zeroRuns(),triples=RANGES.map(runTriple);
const eq=(a,b)=>{if(JSON.stringify(a)!==JSON.stringify(b))throw Error('replay count mismatch')};
eq(zeros.map(t=>t.vis),[18603,1431,677]);eq(zeros.map(t=>t.rej),[[551,8751],[116,600],[44,295]]);
eq(triples.map(t=>t.vis),[105452,48536,42124,23868]);eq(triples.map(t=>t.rej),[[15498,9468,27792],[7266,2566,14468],[6466,1878,12750],[3638,380,7948]]);
console.log(JSON.stringify({scalar,norm:normResult,zeros,triples}));
