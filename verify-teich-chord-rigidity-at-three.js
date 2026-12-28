/* Exact polynomial/cyclotomic-residue computations for p=3 Teich chord rigidity. */
const assert=(x,m)=>{if(!x)throw Error(m)}
function add(...A){let r={};for(let a of A)for(let[k,v]of Object.entries(a))r[k]=(r[k]||0n)+v;return Object.fromEntries(Object.entries(r).filter(([k,v])=>v))}
function scale(a,c){return Object.fromEntries(Object.entries(a).map(([k,v])=>[k,v*c]))}
function prod(a,b){let r={};for(let[k,v]of Object.entries(a))for(let[l,w]of Object.entries(b)){let [i,j]=k.split(",").map(Number),[x,y]=l.split(",").map(Number),key=[i+x,j+y].join(",");r[key]=(r[key]||0n)+v*w}return r}
function pow(a,n){let r={"0,0":1n};while(n--)r=prod(r,a);return r}
let X={"1,0":1n},Y={"0,1":1n},Z=prod(X,Y),T=add(X,Y,Z),C={"0,0":3n},XP=prod(X,pow(add(X,C),2)),YP=prod(Y,pow(add(Y,C),2));
let diff=add(prod(add(XP,YP,prod(XP,YP)),Z),scale(prod(prod(prod(T,add(X,C)),add(Y,C)),add(pow(T,2),scale(Z,-3n))),-1n));let G={};for(let [k,v]of Object.entries(diff)){assert(v%3n===0n,"integral G");let [i,j]=k.split(",").map(Number);assert(i<=4&&j<=4,"degree");G[[4-i,4-j]]=v/3n}
function red(a){let r={};for(let[k,v]of Object.entries(a)){let w=Number((v%3n+3n)%3n);if(w)r[k]=w}return r}
assert(JSON.stringify(red(add(G,prod(pow(add(X,scale(Y,-1n)),2),add(pow(add(X,scale(Y,-1n)),2),{"0,0":1n})))))==="{}","G0 factor");
function math(mod){let M=mod;const modn=x=>((x%M)+M)%M;
function add(...A){let r=new Map;for(let a of A)for(let[k,v]of a){let w=modn((r.get(k)||0)+v);if(w)r.set(k,w);else r.delete(k)}return r}
function scale(a,c){let r=new Map;for(let[k,v]of a){let w=modn(v*c);if(w)r.set(k,w)}return r}
function mul(a,b){let r=new Map;for(let[k,v]of a)for(let[l,w]of b){let z=k+l,x=modn((r.get(z)||0)+v*w);if(x)r.set(z,x);else r.delete(z)}return r}
function pow(a,n){let r=new Map([[0,1]]);while(n--)r=mul(r,a);return r}
function compose(a){let X=new Map([[1000,1]]),Y=new Map([[1,1]]),u=add(pow(X,3),scale(pow(X,4),-6)),v=add(pow(Y,3),scale(pow(Y,4),-6)),up=[new Map([[0,1]])],vp=[new Map([[0,1]])],maxi=0,maxj=0;for(let[k,w]of a){maxi=Math.max(maxi,Math.floor(k/1000));maxj=Math.max(maxj,k%1000)}for(let i=1;i<=maxi;i++)up.push(mul(up[i-1],u));for(let j=1;j<=maxj;j++)vp.push(mul(vp[j-1],v));let r=new Map;for(let[k,w]of a){let i=Math.floor(k/1000),j=k%1000;r=add(r,scale(mul(up[i],vp[j]),w))}return r}
function frobDiff(a){let h=add(compose(a),scale(pow(a,3),-1)),r=new Map;for(let[k,w]of h){assert(w%3===0,"integral frob difference");if(w/3)r.set(k,w/3)}return r}
return {frobDiff}}
let G27=new Map(Object.entries(G).map(([key,v])=>{let [i,j]=key.split(",").map(Number);return [1000*i+j,Number((v%27n+27n)%27n)]}));let H2=math(27).frobDiff(G27),H3=math(9).frobDiff(H2);
// F9=F3[i], i^2=-1; integer a+3b encodes a+bi.
function fadd(a,b){return ((a%3+b%3)%3)+3*((Math.floor(a/3)+Math.floor(b/3))%3)}
function neg(a){return ((3-a%3)%3)+3*((3-Math.floor(a/3))%3)}
function fmul(a,b){let a0=a%3,a1=a/3|0,b0=b%3,b1=b/3|0;return ((a0*b0-a1*b1)%3+3)%3+3*((a0*b1+a1*b0)%3)}
function trim(a){while(a.length&&a[a.length-1]===0)a.pop();return a}
function plus(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,i)=>fadd(a[i]||0,b[i]||0)))}
function pmul(a,b){if(!a.length||!b.length)return [];let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=fadd(c[i+j],fmul(a[i],b[j]));return trim(c)}
function inv(a){for(let b=1;b<9;b++)if(fmul(a,b)===1)return b;throw Error("inverse")}
function divrem(a,b){a=a.slice();let q=Array(Math.max(0,a.length-b.length+1)).fill(0),ib=inv(b.at(-1));while(a.length>=b.length){let d=a.length-b.length,k=fmul(a.at(-1),ib);q[d]=k;for(let j=0;j<b.length;j++)a[d+j]=fadd(a[d+j],neg(fmul(k,b[j])));trim(a)}return [trim(q),a]}
function gcd(a,b){while(b.length){let r=divrem(a,b)[1];a=b;b=r}let c=inv(a.at(-1));return a.map(x=>fmul(x,c))}
function shift(A,q){let r=[];for(let k=A.length-1;k>=0;k--)r=plus(pmul(r,[q,1]),[A[k]]);return r}
function evaluate(H){let r=[],yp=[[1]],maxj=Math.max(...[...H.keys()].map(k=>k%1000));for(let j=1;j<=maxj;j++)yp.push(pmul(yp[j-1],[3,1]));for(let[k,w]of H){let i=Math.floor(k/1000),j=k%1000,v=w%3;if(v)r=plus(r,Array(i).fill(0).concat(yp[j].map(x=>fmul(x,v))))}return r}
let R=evaluate(H2),U=evaluate(H3);assert(JSON.stringify(R)==="[0,7,2,6,0,0,1,0,0,2]","mod27 polynomial");
let basic=[0,1,0,1];assert(JSON.stringify(gcd(R,shift(R,3)))===JSON.stringify(basic),"adjacent+");assert(JSON.stringify(gcd(R,shift(R,6)))===JSON.stringify(basic),"adjacent-");
let cubic=[1,5,1,2],factors=pmul(basic,pmul(pmul([7,1],[7,1]),pmul([8,1],cubic)));assert(JSON.stringify(R)===JSON.stringify(factors),"factorization");for(let x=0;x<9;x++)assert(shift(cubic,x)[0]!==0,"cubic root");
let G3=gcd(R,U),want=pmul(basic,pmul(pmul([7,1],[7,1]),[8,1]));assert(JSON.stringify(G3)===JSON.stringify(want),"mod81 gcd");
console.log("PASS p3 Teich: mod9 factor, mod27 R and two shift-gcds, F9 cubic, mod81 gcd");
