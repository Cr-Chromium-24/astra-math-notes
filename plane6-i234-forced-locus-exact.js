
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b){let t=a%b;a=b;b=t}return a};
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);if(!b)throw Error("zero denominator");return[a/g,b/g]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>Q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sq=a=>mul(a,a),cmp=(a,b)=>{let t=a[0]*b[1]-b[0]*a[1];return t>0n?1:t<0n?-1:0},zero=Q(0),one=Q(1);
function atanBounds(d){let x=Q(1,d),x2=sq(x),p=x,S=zero;for(let i=0;i<40;i++){let a=div(p,Q(2*i+1));S=i%2?sub(S,a):add(S,a);p=mul(p,x2)}return[S,add(S,div(p,Q(81)))]}
let A=atanBounds(5),B=atanBounds(239),pi0=[sub(mul(Q(16),A[0]),mul(Q(4),B[1])),sub(mul(Q(16),A[1]),mul(Q(4),B[0]))];
const pi=[Q(3141592653589793238462643n,10n**24n),Q(3141592653589793238462644n,10n**24n)];
if(cmp(pi[0],pi0[0])>=0||cmp(pi[1],pi0[1])<=0)throw Error("Machin pi bracket");
const root3=[Q(1732050807568877293527446n,10n**24n),Q(1732050807568877293527447n,10n**24n)];
if(cmp(sq(root3[0]),Q(3))>=0||cmp(sq(root3[1]),Q(3))<=0)throw Error("sqrt3 bracket");
function series(x,sin){let term=sin?x:one,sum=term,x2=sq(x),lower=null,upper=null;for(let k=1;k<=10;k++){let d=sin?(2*k)*(2*k+1):(2*k-1)*(2*k);term=div(mul(term,x2),Q(d));sum=k%2?sub(sum,term):add(sum,term);if(k===9)lower=sum;if(k===10)upper=sum}return[lower,upper]}
function trigBounds(q,sin){if(cmp(q,zero)<0||cmp(q,Q(1,2))>=0)throw Error("angle range");let a=mul(pi[0],q),b=mul(pi[1],q);if(cmp(b,div(pi[0],Q(2)))>=0)throw Error("monotonic range");let low=series(a,sin),high=series(b,sin);return sin?[low[0],high[1]]:[high[0],low[1]]}
function LU(n){let q=Q(2,3*n),S=trigBounds(q,true),C=trigBounds(q,false);if(cmp(S[0],zero)<=0)throw Error("sin positive");return{L:[div(one,mul(Q(2),S[1])),div(one,mul(Q(2),S[0]))],U:[add(div(C[0],mul(Q(2),S[1])),div(root3[0],Q(2))),add(div(C[1],mul(Q(2),S[0])),div(root3[1],Q(2)))]}}
const cache=new Map();function sineSquared(q){if(cmp(q,zero)<=0)return[zero,zero];if(cmp(q,Q(1,2))>=0)return[one,one];let key=q.join("/");if(cache.has(key))return cache.get(key);let s=trigBounds(q,true);if(cmp(s[0],zero)<0)throw Error("negative sine");let out=s.map(sq);cache.set(key,out);return out}

const scale=1000000000,sc=BigInt(scale),S2=sc*sc,maxN=2048;
const LOs={4:[732050807,1000000000,1000000000,1732050807,1732050807],5:[732050807,1000000000,1229296667,1732050807,1989043790]},HIs={4:[777861914,1229296668,1229296668,1777861914,2229296668],5:[777861914,1229296668,1461902201,1777861914,2229296668]};
const P1=[[0,1,4],[0,2,4],[0,3,4],[3,2,4],[1,3,4],[2,1,4],[2,3,0],[3,1,0],[1,2,0]],P2=[[0,1,4],[0,2,4],[0,3,4],[2,3,4],[3,1,4],[1,2,4],[3,2,0],[1,3,0],[2,1,0]];
function constants(k){let A=LU(3),B=LU(4),C=LU(5),D=LU(6),lo=LOs[k],hi=HIs[k],rat=x=>Q(x,scale);
 if(cmp(sub(B.U[0],one),rat(lo[0]))<0||cmp(A.L[1],rat(hi[0]))>0||
 cmp(C.L[1],rat(hi[1]))>0||cmp(B.U[0],rat(lo[3]))<0||cmp(add(A.L[1],one),rat(hi[3]))>0||cmp(add(C.L[1],one),rat(hi[4]))>0)throw Error("rounding");
 if(k===4){if(cmp(C.L[1],rat(hi[2]))>0||cmp(B.U[0],rat(lo[4]))<0)throw Error("k4 rounding")}
 else if(k===5){if(cmp(C.L[0],rat(lo[2]))<0||cmp(D.L[1],rat(hi[2]))>0||cmp(C.U[0],rat(lo[4]))<0)throw Error("k5 rounding")}else throw Error("bad bin");
}
function clip(lo,hi){lo=lo.slice();hi=hi.slice();for(let[a,b] of [[0,3],[1,4]]){hi[b]=Math.min(hi[b],hi[a]+scale);lo[a]=Math.max(lo[a],lo[b]-scale)}for(let i=1;i<5;i++)lo[i]=Math.max(lo[i],lo[i-1]);for(let i=3;i>=0;i--)hi[i]=Math.min(hi[i],hi[i+1]);return lo.some((x,i)=>x>hi[i])?null:[lo,hi]}
function isqrt(n){if(n<0n)throw Error("sqrt negative");if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));for(;;){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function sqrtLow(a){let S=10n**24n;return Q(isqrt(a[0]*S*S/a[1]),S)}
function arcRange(lo,hi,i,j){if(j===undefined)return[Q(S2,4n*BigInt(hi[i])**2n),Q(S2,4n*BigInt(lo[i])**2n)];let dn=BigInt(Math.max(0,lo[i]-hi[j],lo[j]-hi[i]));if(dn>sc)return null;
 function f(x,y){x=BigInt(x);y=BigInt(y);return Q(S2-(x-y)**2n,4n*x*y)}
 let vals=[f(lo[i],lo[j]),f(lo[i],hi[j]),f(hi[i],lo[j]),f(hi[i],hi[j])].sort(cmp),low=cmp(vals[0],zero)<0?zero:vals[0],high=vals[3];
 // Each edge has at most one interior maximum at the stationary point.
 for(let[A,B] of [[i,j],[j,i]])for(let r0 of [lo[A],hi[A]]){let r=BigInt(r0),ss=r*r-S2;if(ss>0n&&BigInt(lo[B])**2n<=ss&&ss<=BigInt(hi[B])**2n){let val=mul(Q(1,2),sub(one,sqrtLow(Q(ss,r*r))));if(cmp(val,high)>0)high=val}}
 if(cmp(high,one)>0)high=one;if(cmp(high,zero)<0)throw Error("negative whole chord range");return[low,high]}

const L=[577350269,815000000,1000000000,1544000000,1753000000],H=[777861913,820000000,1229296668,1550000000,1759000000],n=13;
const b1=Q(1,4),b2=Q(37,200),band=(q,b)=>[div(add(Q(q),sub(Q(2,3),b)),Q(2*n)),div(add(Q(q),add(Q(1,3),b)),Q(2*n))];
const C=[[arcRange(L,H,3),Q(4,3*n),Q(5,3*n)],
[arcRange(L,H,1),div(sub(Q(3),Q(1,3)),Q(n)),div(sub(Q(3),b1),Q(n))],
[arcRange(L,H,4),div(add(Q(1),b2),Q(n)),Q(4,3*n)],
[arcRange(L,H,3,1),...band(2,b1)],
[arcRange(L,H,3,4),...band(2,b2)]];
let checks=0;for(let [v,l,h] of C){if(!v||cmp(v[0],sineSquared(l)[1])<0||cmp(v[1],sineSquared(h)[0])>0)throw Error("phase box failed");checks+=2}
console.log(JSON.stringify({PASS:true,checks,n,beta1:b1.join("/"),beta2:b2.join("/"),Lo:L,Hi:H}));