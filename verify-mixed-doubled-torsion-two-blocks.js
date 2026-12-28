'use strict';
// Exact Boolean transfer. A BigInt stores all 243 destination states of one row.
let mod=(x,n)=>(x%n+n)%n,S=243, states=Array.from({length:S},(_,s)=>[Math.floor(s/81),Math.floor(s/27)%3,Math.floor(s/9)%3,Math.floor(s/3)%3,s%3]),idx=(a,b,c,d,e)=>81*a+27*b+9*c+3*d+e;
let MAT=[],bits=Array.from({length:S},(_,i)=>1n<<BigInt(i)),I=bits.slice(),coeff=1n;
for(let a=0;a<3;a++)for(let c=0;c<3;c++)MAT.push(states.map(([l,i,j,k,m])=>{let z=0n;for(let L=0;L<3;L++){if(l===L)continue;for(let B=0;B<3;B++)if(B!==i&&B!==a&&B!==L)for(let D=0;D<3;D++)if(D!==k&&D!==L&&D!==c)z|=bits[idx(L,j,B,m,D)]}return z}));
const small=Array.from({length:256},(_,k)=>Array.from({length:8},(_,i)=>i).filter(i=>k>>i&1));
let tabs=new WeakMap();function times(A,B){let tab=tabs.get(B);if(!tab){tab=Array.from({length:31},(_,g)=>Array.from({length:256},(_,k)=>{let v=0n;for(let i of small[k])v|=(B[8*g+i]||0n);return v}));tabs.set(B,tab)}let cache=new Map();return A.map(a=>{if(cache.has(a))return cache.get(a);let k=a,v=0n;for(let g=0;k;k>>=8n,g++)v|=tab[g][Number(k&255n)];cache.set(a,v);return v})}
const eq=(A,B)=>A.every((x,i)=>x===B[i]),traceNonzero=A=>A.some((x,i)=>(x&bits[i])!==0n),mprod=v=>v.reduce(times,I);
function word(n,d,h){let col=t=>n%3===1&&t===n-1?1:t%3;return Array.from({length:n},(_,t)=>3*col(t)+(col((t+d)%n)+h)%3)}

function check(x,msg){if(!x)throw Error(msg)}
let periodic=0;
for(let a=0;a<3;a++)for(let c=0;c<3;c++){
 let T=mprod([0,1,2].map(u=>MAT[3*((a+u)%3)+(c+u)%3]));
 let T2=times(T,T),T4=times(T2,T2);check(eq(T2,T4),'periodic power');periodic++;
}
let positive=0,ns=[];
for(let n=4;n<=24;n++){if(n!==4&&(n%2===0||n%3===0))continue;ns.push(n);
 for(let d=0;d<n;d++)for(let h=0;h<3;h++){let W=word(n,d,h);
   const fixed=t=>n%3===1&&t===n-1?1:t%3;
   for(let t=0;t<n;t++)check(fixed(t)!==fixed((t+1)%n),'fixed self');
   check(traceNonzero(mprod(W.map(k=>MAT[k]))),'negative '+[n,d,h]);positive++}}
console.log(JSON.stringify({states:S,periodic_power_identities:periodic,finite_orders:ns,positive_panels:positive}));
