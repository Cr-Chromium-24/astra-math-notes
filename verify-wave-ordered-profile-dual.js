/* Exact dual certificate for arbitrary horizontal interval fronts in the Pritikin two-stack skeleton. */
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let r=a%b;a=b;b=r}return a}
function q(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),pow=(a,n)=>q(a[0]**BigInt(n),a[1]**BigInt(n)),cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const chk=(x,msg)=>{if(!x)throw Error(msg)};
const Z=q(0),ONE=q(1),TWO=q(2),H=q(1,2),Q=q(1,4),E=q(1,8),THREE8=q(3,8),n=q(33448254,10000000000),L=q(133435473,10000000000),K=32;
chk(cmp(n,Z)>0n&&cmp(L,mul(TWO,n))>0n&&cmp(L,Q)<0n,'dual intervals');
const a0=sub(H,mul(TWO,n)),a1=H,b0=sub(Q,L),b1=add(b0,mul(TWO,n)),t=add(THREE8,div(L,TWO)),len=sub(L,mul(TWO,n));
for(let z of [a0,a1,b0,b1,t])chk(cmp(z,Z)>=0n&&cmp(z,H)<=0n,'series range');
// sqrt(1-t^2)=1-sum_{k>=1}c_k t^{2k}, c_1=1/2 and c_(k+1)=c_k(2k-1)/(2k+2).
function seriesUpper(t){let s=ONE,c=q(1,2);for(let k=1;k<=K;k++){s=sub(s,mul(c,pow(t,2*k)));c=mul(c,q(2*k-1,2*k+2))}return {s,c}}
function seriesIntegralUpper(a,b){let s=sub(b,a),c=q(1,2);for(let k=1;k<=K;k++){let h=div(sub(pow(b,2*k+1),pow(a,2*k+1)),q(2*k+1));s=sub(s,mul(c,h));c=mul(c,q(2*k-1,2*k+2))}return s}
const B=seriesUpper(t),tail=div(mul(B.c,pow(H,2*K+2)),sub(ONE,pow(H,2))); // coefficients nonincreasing, t<=1/2
const BLo=sub(B.s,tail),BHi=B.s;
const IHi=div(add(seriesIntegralUpper(a0,a1),seriesIntegralUpper(b0,b1)),TWO);
const ILo=sub(IHi,mul(mul(TWO,n),tail)); // total integration length after factor 1/2 is 2n
const CLo=sub(mul(len,BLo),IHi),CHi=sub(mul(len,BHi),ILo);
chk(cmp(CLo,q(2,1000000000000))>0n,'C lower bound');chk(cmp(CHi,q(202,100000000000000))<0n,'C upper bound');
const delta=mul(q(8),sub(mul(TWO,n),div(L,TWO)));
chk(cmp(delta,q(1430172,10000000000))===0n,'delta exact');
function decBounds(a,scale=10n**30n){let floor=a[0]*scale/a[1],r=a[0]*scale%a[1];if(r<0n)floor--;let ceil=floor+(r===0n?0n:1n);return [floor.toString(),ceil.toString()]}
console.log({n:n.map(String),L:L.map(String),terms:K,scale:"10^30",Clo:decBounds(CLo),Chi:decBounds(CHi),tail:decBounds(tail),delta:delta.map(String),strict:"C>2e-12, delta>0.0001430172"});
