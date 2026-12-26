/* Independent arithmetic checks; 28-decimal intervals, binary sqrt.
   Infinite seam and ownership proof is analytical. */
const S=10n**28n;
const check=(x,m)=>{if(!x)throw Error(m)};
const fl=(a,b)=>a>=0n?a/b:-((-a+b-1n)/b),ce=(a,b)=>-fl(-a,b);
const R=(a,b=1)=>{a=BigInt(a);b=BigInt(b);return[fl(a*S,b),ce(a*S,b)]};
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],minus=(a,b)=>[a[0]-b[1],a[1]-b[0]];
const min=z=>z.reduce((a,b)=>a<b?a:b),max=z=>z.reduce((a,b)=>a>b?a:b);
function mul(a,b){let z=a.flatMap(x=>b.map(y=>x*y));return[fl(min(z),S),ce(max(z),S)]}
function div(a,b){check(b[0]>0n,"divisor");return[min(a.flatMap(x=>b.map(y=>fl(x*S,y)))),max(a.flatMap(x=>b.map(y=>ce(x*S,y))))]}
function sq(a){let u=a[0]*a[0],v=a[1]*a[1];return[a[0]<=0n&&a[1]>=0n?0n:fl(min([u,v]),S),ce(max([u,v]),S)]}
function isqrt(n){let l=0n,h=1n;while(h*h<=n)h*=2n;while(h-l>1n){let m=(l+h)/2n;if(m*m<=n)l=m;else h=m;}return l}
function root(a){check(a[0]>=0n,"sqrt");let l=isqrt(a[0]*S),h=isqrt(a[1]*S);return[l,h*h===a[1]*S?h:h+1n]}
const lt=(a,b)=>a[1]<b[0],gt=(a,b)=>a[0]>b[1];
const m=R(249557,100000),b=R(6811,500000),D=R(19,500),E=R(7,250),H=R(1,2),q=R(1,4),M=root(plus(sq(m),R(1)));
const x0=div(minus(minus(M,H),b),m),x1=plus(x0,div(q,m)),W=plus(x0,x1);
const gmin=div(root(R(3)),R(2)),gmax=div(root(R(15)),R(4)),hmin=minus(W,gmax),hmax=minus(W,gmin),bx=div(b,m),Dx=div(D,m);
const old=[[bx,R(0)],[R(0),b],[R(0),minus(H,b)],[bx,H],[x0,H],[x1,q],[x0,R(0)]],base=[[Dx,R(0)],[R(0),D],[R(0),minus(H,D)],[Dx,H]],front=[[hmin,R(0)],[hmax,q],[hmin,H]];
const d=(a,b)=>root(plus(sq(minus(a[0],b[0])),sq(minus(a[1],b[1]))));
let oldCount=0,compCount=0;
for(let i=0;i<7;i++)for(let j=0;j<i;j++){check(lt(d(old[i],old[j]),R(1)),"old diameter");oldCount++}
for(let a of base)for(let b of front){check(lt(d(a,b),R(1)),"comp distance");compCount++}
check(lt(root(plus(sq(minus(hmax,hmin)),sq(H))),R(1)),"front-front");
check(lt(root(plus(sq(Dx),sq(H))),R(1)),"base-base");
check(gt(D,E)&&gt(E,mul(R(2),b))&&gt(m,R(1))&&lt(D,q),"cut range");
check(gt(hmin,Dx)&&gt(x0,Dx)&&gt(gmin,R(0))&&gt(W,Dx),"base nonempty and convex coefficient");
check([x1,gmax,hmax].every(x=>lt(x,R(1))),"width");
check(gt(W,R(1)),"far slab");
check(gt(mul(R(2),minus(W,Dx)),R(365,100)),"strip");
check(gt(minus(W,mul(R(2),Dx)),R(1))&&gt(minus(H,mul(R(2),D)),R(0)),"hole separation");
check(gt(sq(D),mul(R(2),sq(b))),"density direction");
// Independent finite adjacency-type enumeration for arbitrary nonconsecutive S:
// all length-4 seam membership patterns, confirm A/B directed successor rules.
let patterns=0;
for(let mask=0;mask<16;mask++){
 let s=Array.from({length:4},(_,i)=>!!(mask>>i&1));if(s.some((x,i)=>x&&s[i+1]))continue;
 // slab 1 and 2 are interior to four seams for A; reflect for B.
 function A(i){return s[i]?["L",0]:s[i+1]?["C",3]:["O",s[i-1]?2:1]}
 function B(i){return s[i+1]?["L",0]:s[i]?["C",3]:["O",s[i+2]?2:1]}
 for(let [F,T]of[[A(1),A(2)],[B(2),B(1)]]){
  if(F[0]==="O")check(T[1]>=1,"ordinary to positive");
  if(F[0]==="L")check(T[1]>=2,"lens to enlarged");
  if(F[0]==="C")check(T[0]==="L"&&T[1]===0,"companion to lens");
 }
 patterns++;
}
check(oldCount===21&&compCount===12&&patterns===8,"counts");
console.log(JSON.stringify({PASS:true,oldCount,compCount,patterns}));
