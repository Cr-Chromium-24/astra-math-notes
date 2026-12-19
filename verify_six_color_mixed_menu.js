'use strict';
// Scaled exact coordinates in independent mask basis {i,sqrt(3),sqrt(11),sqrt(91),sqrt(2491)}.
const rad=[-1n,3n,11n,91n,2491n],D=15000n;
const A=(...terms)=>{let a=Array(32).fill(0n);for(const [k,x] of terms)a[k]+=BigInt(x);return a};
const add=(a,b)=>a.map((x,i)=>x+b[i]),sub=(a,b)=>a.map((x,i)=>x-b[i]);
function mul(a,b){let c=A();for(let i=0;i<32;i++)if(a[i])for(let j=0;j<32;j++)if(b[j]){
let x=a[i]*b[j];for(let k=0;k<5;k++)if(i&j&(1<<k))x*=rad[k];c[i^j]+=x}return c}
function div(a,b){if(a.some(x=>x%b))throw Error('division');return a.map(x=>x/b)}
const same=(a,b)=>a.every((x,i)=>x===b[i]),norm=a=>mul(a,a.map((x,i)=>i&1?-x:x));
const dist=(a,b,k)=>same(norm(sub(a,b)),A([0,k*D*D]));
const at=j=>A([0,BigInt(j)*D]),up=j=>add(at(j),A([0,D/2n],[3,D/2n]));
const spin=(z,t)=>add(t,div(mul(A([0,5],[5,1]),sub(z,t)),6n));
let numLocks=0,vs=[],map=new Map(),es=new Set();
function ck(c){if(!c)throw Error('failed assertion')}
function point(x){let k=x.join(',');if(!map.has(k)){map.set(k,vs.length);vs.push(x)}return map.get(k)}
function edge(x,y){ck(dist(x,y,1n));let a=point(x),b=point(y);es.add(a<b?a+','+b:b+','+a)}
function triangle(t,move){for(let j=0;j<3;j++)edge(move(t[j]),move(t[(j+1)%3]))}
function rod(n,move){const tri=[];for(let j=0;j<n;j++){tri.push([at(j),at(j+1),up(j)]);if(j+1<n)tri.push([at(j+1),up(j),up(j+1)])}
for(const t of tri)triangle(t,move);
for(let j=0;j<tri.length-1;j++){let a=tri[j].filter(x=>!tri[j+1].some(y=>same(x,y))),b=tri[j+1].filter(x=>!tri[j].some(y=>same(x,y)));ck(a.length===1&&b.length===1);
let t=a[0],s=b[0];ck(dist(t,s,3n));const nested=z=>move(spin(z,t));triangle(tri[j],nested);triangle(tri[j+1],nested);edge(move(s),nested(s));numLocks++}}
rod(25,x=>x);
for(const [n,im,d] of [[5n,9,91n],[25n,17,2491n]]){
ck(d===4n*n*n-9n);const B=z=>div(mul(A([0,2n*n*n-9n],[im,3]),z),2n*n*n);
const W=z=>add(at(n),div(mul(A([0,-3],[im,1]),z),2n*n));
rod(Number(n),B);rod(3,W);ck(same(B(at(n)),W(at(3))));ck(same(W(at(0)),at(n)));ck(dist(B(at(n)),at(n),9n));
}
ck(vs.length<=457&&numLocks===112);ck(91===7*13&&2491===47*53&&91%11===25%11&&2491%11===16%11);
console.log('PASS: '+vs.length+' distinct points, '+es.size+' distinct selected unit edges, '+numLocks+' spindle locks.');

