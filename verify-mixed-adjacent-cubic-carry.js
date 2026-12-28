// Node.js 18+, no external packages. Coefficient arrays are in ascending powers.
// F9 = F3[i] with i^2=-1; a+bi is coded a+3b (coordinates 0,1,2).
'use strict';
const M=n=>(n%3+3)%3, mk=(a,b=0)=>M(a)+3*M(b),re=z=>z%3,im=z=>Math.floor(z/3);
const ff=(a,b)=>mk(re(a)+re(b),im(a)+im(b)),nf=a=>mk(-re(a),-im(a)),sf=(a,b)=>ff(a,nf(b)),mf=(a,b)=>mk(re(a)*re(b)-im(a)*im(b),re(a)*im(b)+im(a)*re(b));
const pf=(a,n)=>{let o=1;for(;n;n=Math.floor(n/2),a=mf(a,a))if(n%2)o=mf(o,a);return o},iv=a=>pf(a,7),i=3;
const trim=a=>{while(a.length&&!a.at(-1))a.pop();return a},o=[1],X=[0,1],I=[i];
function add(a,b){return trim(Array.from({length:Math.max(a.length,b.length)},(_,j)=>ff(a[j]||0,b[j]||0)))}
const sc=(a,n)=>trim(a.map(v=>mf(v,n))),sub=(a,b)=>add(a,sc(b,2));
function mul(a,b){let c=new Array(Math.max(0,a.length+b.length-1)).fill(0);for(let j=0;j<a.length;j++)if(a[j])for(let k=0;k<b.length;k++)if(b[k])c[j+k]=ff(c[j+k],mf(a[j],b[k]));return trim(c)}
function pow(a,n){let b=o;for(;n;n=Math.floor(n/2),a=n?mul(a,a):a)if(n%2)b=mul(b,a);return b}
function div(a,b){if(!b.length)throw Error("0 div");let c=[];a=a.slice();while(a.length>=b.length){let d=a.length-b.length,k=mf(a.at(-1),iv(b.at(-1)));c[d]=k;for(let j=0;j<b.length;j++)a[j+d]=sf(a[j+d],mf(k,b[j]));trim(a)}return [Array.from(c,k=>k||0),a]}
function gcd(a,b){while(b.length){let r=div(a,b)[1];a=b;b=r}return a.length?sc(a,iv(a.at(-1))):[]}
function frac(a,b=o){if(!b.length)throw Error('zero');if(!a.length)return [[],o];let g=gcd(a,b);a=div(a,g)[0];b=div(b,g)[0];let m=iv(b.at(-1));return [sc(a,m),sc(b,m)]}
const plus=([a,b],[c,d])=>frac(add(mul(a,d),mul(b,c)),mul(b,d)),times=([a,b],[c,d])=>frac(mul(a,c),mul(b,d)),minus=(a,[c,d])=>plus(a,[sc(c,2),d]),pr=([a,b],n)=>[pow(a,n),pow(b,n)],co=k=>[[k],o],rr=x=>[x,o],fscale=([a,b],k)=>[sc(a,k),b];
function fK(x,k){let u=plus(frac(x[1],x[0]),co(2)),a=co(2),b=u;for(let j=2;j<=k;j++)[a,b]=[b,minus(times(u,b),a)];let y=minus(b,co(2));return frac(y[1],y[0])}
function need(k){let d=minus(fK(rr(add(X,I)),k),fK(rr(X),k));return plus(pr(d,2),co(1))}

const must=(x,m)=>{if(!x)throw Error(m)};
const coefficient=(b,k)=>b.get(k)||0;
function plusL(A,B,c=1){let D=new Map(A);for(let [k,x]of B){let v=M(coefficient(D,k)+c*x);if(v)D.set(k,v);else D.delete(k)}return D}
function mulL(A,B){let D=new Map();for(let [k,u]of A)for(let [l,v]of B){let [a,b]=k.split(',').map(Number),[c,d]=l.split(',').map(Number);D=plusL(D,new Map([[(a+c)+','+(b+d),M(u*v)]]))}return D}
const P=new Map([['1,0',1],['-1,0',1],['0,0',1]]),Q=new Map([['0,1',1],['0,-1',1],['0,0',1]]);
let R=plusL(P,Q,-1),U=mulL(P,Q),H=plusL(mulL(R,R),mulL(U,U));
let supp=[...H.keys()].map(s=>s.split(',').map(Number));
must(supp.length===21&&supp.every(v=>v.every(x=>Math.abs(x)<=2)),'support');
let primes=Array.from({length:20},(_,j)=>j+2).filter(p=>p!==3&&Array.from({length:p-2},(_,j)=>j+2).every(q=>p%q!==0));
let Mbound=primes.reduce((x,y)=>x*y,1);must(Mbound===3233230,'prime product');for(let D=1;D<=32;D++)must((Mbound*D)%37&&(Mbound*D)%41,'coprimality');
let a=need(37)[0],b=need(41)[0],g=gcd(a,b),want=mul(sub(pow(X,9),X),[7,1]);
must(JSON.stringify(g)===JSON.stringify(want),'gcd');
let golden=0;for(let s=0;s<9;++s){let value=g.reduceRight((a,c)=>ff(mf(s,a),c),0);must(!value,'X^9-X does not vanish')}
console.log(JSON.stringify({support:supp.length,prime_product:Mbound,degrees:[a.length-1,b.length-1],gcd:g,extra_factor:[7,1]},null,2));
// Verify the first Teichmuller carry by Laurent arithmetic modulo 9.
// After substituting P=1/S, Q=1/T the polynomial tested equals
// S^4 T^4 P Q (W'-H(W))/3 = -(S-T)^2((S-T)^2+1) mod 3.
const L=(x,y,c=1)=>new Map([[x+','+y,c]]);
const lplus=(A,B,c=1)=>{let out=new Map(A);for(let [k,x] of B){let v=((out.get(k)||0)+c*x)%9;v=(v+9)%9;if(v)out.set(k,v);else out.delete(k)}return out};
const lmul=(A,B)=>{let out=new Map();for(let[k,x]of A)for(let[j,y]of B){let a=k.split(',').map(Number),b=j.split(',').map(Number);out=lplus(out,L(a[0]+b[0],a[1]+b[1],x*y))}return out};
const lp=(a,k)=>k?lmul(a,lp(a,k-1)):L(0,0),p=L(-1,0),q=L(0,-1),pq=lmul(p,q),p3=lplus(p,L(0,0,3)),q3=lplus(q,L(0,0,3)),w=lplus(lplus(p,q),pq),pp=lmul(p,lp(p3,2)),qq=lmul(q,lp(q3,2)),wp=lplus(lplus(pp,qq),lmul(pp,qq));
let carry=lmul(L(4,4),lplus(lmul(pq,wp),lmul(lmul(p3,q3),lmul(w,lplus(lp(w,2),pq,-3))),-1));
for(let[k,x]of carry){must(x%3===0,'integrality');carry.set(k,x/3)}
const dd=lplus(L(1,0),L(0,1),-1),right=lmul(lp(dd,2),lplus(lp(dd,2),L(0,0)));
must([...lplus(carry,right).values()].every(x=>x%3===0),'first carry');
