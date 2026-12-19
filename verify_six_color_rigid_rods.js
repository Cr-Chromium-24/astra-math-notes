'use strict';
// Exact fixed-basis coordinates in Q(i,sqrt(3),sqrt(11),sqrt(399)), scaled by 2400.
// Basis mask bits in that order; square classes independent since 19 occurs only in 399.
const rad=[-1n,3n,11n,399n], D=2400n;
const A=(...terms)=>{let a=Array(16).fill(0n); for (const [i,x] of terms)a[i]+=BigInt(x);return a};
const plus=(a,b)=>a.map((x,i)=>x+b[i]), minus=(a,b)=>a.map((x,i)=>x-b[i]);
function mul(a,b){let c=A();for(let i=0;i<16;i++)for(let j=0;j<16;j++){
let x=a[i]*b[j];for(let k=0;k<4;k++)if(i&j&(1<<k))x*=rad[k];c[i^j]+=x}return c}
function divide(a,b){if(a.some(x=>x%b))throw Error('den not exact');return a.map(x=>x/b)}
const same=(a,b)=>a.every((x,i)=>x===b[i]);
const norm=a=>mul(a,a.map((x,i)=>i&1?-x:x)), scalar=x=>A([0,x]);
const dist=(x,y,k)=>same(norm(minus(x,y)),scalar(k*D*D));
function check(x){if(!x)throw Error('assertion failed')}
const n=10;let pts=[],idx=new Map(),edges=new Set();
function put(x){let k=x.join(',');if(!idx.has(k)){idx.set(k,pts.length);pts.push(x)}return idx.get(k)}
function edge(x,y){check(dist(x,y,1n));let a=put(x),b=put(y);edges.add(a<b?a+','+b:b+','+a)}
const land=j=>scalar(BigInt(j)*D);
const up=j=>plus(land(j),A([0,D/2n],[3,D/2n]));
let tri=[];for(let j=0;j<n;j++){tri.push([land(j),land(j+1),up(j)]);if(j+1<n)tri.push([land(j+1),up(j),up(j+1)])}
const spin=(z,t)=>plus(t,divide(mul(A([0,5],[5,1]),minus(z,t)),6n));
const beta=z=>divide(mul(A([0,199],[9,1]),z),200n);
function triangle(t,rot){for(let j=0;j<3;j++)edge(rot(t[j]),rot(t[(j+1)%3]))}
for(const rot of [(x=>x),beta]){
for(const t of tri)triangle(t,rot);
for(let j=0;j<tri.length-1;j++){
let s=tri[j].filter(x=>!tri[j+1].some(y=>same(x,y)));
let v=tri[j+1].filter(x=>!tri[j].some(y=>same(x,y)));
check(s.length===1&&v.length===1);const T=s[0],S=v[0];check(dist(T,S,3n));
const spinrot=z=>rot(spin(z,T));triangle(tri[j],spinrot);triangle(tri[j+1],spinrot);edge(rot(S),spinrot(S));
}}
edge(land(n),beta(land(n)));check(pts.length<=149);
const unit=land(1),v=beta(unit);
check(v[0]*200n===199n*D&&v[9]*200n===D&&v.every((x,i)=>i===0||i===9||x===0n));
const p=11,mm=x=>((x%p)+p)%p;let a=1,b=1;
for(const k of [8,7,0,7,8]){check(mm(18*(a+2*b)**2)===k);a=mm(5*a);b=mm(9*b)}
check(399===3*7*19&&399%11===25%11&&199%5!==0&&200%5===0);
console.log('PASS: '+pts.length+' distinct points, '+edges.size+' distinct selected unit edges, 36 forced diamond locks, 4 of 5 rotation levels.');

