"use strict";
// Independent arithmetic sanity checks. All arithmetic for phases below uses integers; no approximate endpoint decisions.
function assert(t,m){if(!t)throw Error(m||"assertion");}
const mod=(x,n)=>((x%n)+n)%n;
function eg(a,b){if(!b)return [a,1,0];const [d,x,y]=eg(b,a%b);return [d,y,x-Math.floor(a/b)*y];}
function bez(cs){let g=0,u=[];for(const c of cs){const [d,x,y]=eg(g,c);u=u.map(z=>z*x);u.push(y);g=d;}return [g,u];}
function centralNumer(n,d){n=mod(n,d);return 3*n>=d&&3*n<=2*d;}
let blocks=0,nonprimitive=0,negative=0;
for(let a=1;a<=8;a++)for(let b=1;b<=8;b++)for(let c=0;c<=8;c++)for(let d=0;d<=4;d++){
 const raw=[a,b,c,d].filter(x=>x),[g]=bez(raw);if(g>1)nonprimitive++;
 const cs=raw.map(x=>x/g),[gg,u]=bez(cs),t=cs.reduce((a,b)=>a+b);assert(gg===1&&u.reduce((a,x,i)=>a+x*cs[i],0)===1);
 const j=Math.ceil(t/3);assert(3*j<=2*t);
 const xs=u.map(z=>j-j*z*t); // scaled by t, coordinate correction = -j*z
 assert(xs.every(x=>centralNumer(x,t))&&xs.reduce((a,x,i)=>a+x*cs[i],0)===0);
 if(xs.some(x=>x<0))negative++;blocks++;
}
const N=18,A=Array.from({length:N},(_,i)=>i),isC=x=>centralNumer(x,N);
let tuples=0,res=0;
for(let a=0;a<N;a++)for(let b=a;b<N;b++)for(let c=b;c<N;c++)for(let d=c;d<N;d++){
 const v=[a,b,c,d],good=A.some(j=>{const bad=v.filter(x=>!isC(x+j));return bad.length<=1||bad.length===2&&bad[0]!==bad[1];});
 const exception=a===b&&c===d&&Math.min(c-a,N-(c-a))>N/3;
 assert(!good===exception,"equal-height residual");tuples++;if(!good)res++;}
let translates=0;
for(const n of [3,6,15,30,93])for(let x=0;x<n;x++){assert([0,1,2].some(j=>centralNumer(x+j*n/3,n)));translates++;}
console.log(JSON.stringify({blocks,nonprimitive,negative,equalHeight:[tuples,res],translates}));
