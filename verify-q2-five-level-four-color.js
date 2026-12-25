'use strict';
// True inverse-correlated split steps in Z[i]/(1+i)^N.
// Digit encoding x0 + x1*pi + ... + x_(N-1)*pi^(N-1), each xi=0 or 1.
const assert=(v,m)=>{if(!v)throw Error(m)};
function ring(N){
 const n=1<<N;
 function encode(a,b){let z=0;for(let i=0;i<N;i++){
   const d=(a+b)&1;z|=d<<i;a-=d;
   // Exact division of (a+bi) by 1+i after subtracting residue digit.
   const x=(a+b)/2,y=(b-a)/2;assert(Number.isInteger(x)&&Number.isInteger(y),"division");
   a=x;b=y;
 }return z}
 const dec=Array.from({length:n},(_,k)=>{let x=0,y=0,p=1,q=0;
   for(let i=0;i<N;i++){if((k>>i)&1){x+=p;y+=q}const a=p-q,b=p+q;p=a;q=b}
   assert(encode(x,y)===k,"digit uniqueness");return [x,y]});
 function add(a,b){return encode(dec[a][0]+dec[b][0],dec[a][1]+dec[b][1])}
 function mul(a,b){const [x,y]=dec[a],[z,t]=dec[b];return encode(x*z-y*t,x*t+y*z)}
 return {n,encode,dec,add,mul}
}
function color(x,y){
 const x0=x&1, x2=(x>>2)&1, x3=(x>>3)&1,
       y0=y&1, y3=(y>>3)&1;
 const t=x2^x3;
 return (y0^t)+2*(y3^x0);
}
for(let N of [4,5,6]){
 const {n,add,mul}=ring(N),inv=new Map;
 for(let a=1;a<n;a+=2){let v=[];for(let b=1;b<n;b+=2)if(mul(a,b)===1)v.push(b);
   assert(v.length===1,"unique unit inverse");inv.set(a,v[0])}
 const steps=new Set, per=[];
 for(let j=0;j<=4;j++){let SJ=new Set;
   for(let [a,b] of inv){const x=j>=N?0:mul(1<<j,a), y=4-j>=N?0:mul(1<<(4-j),b);
     assert(x!==0||y!==0,"no loop");SJ.add(x*n+y);steps.add(x*n+y)}
   per.push(SJ.size)
 }
 let checks=0;
 for(let t of steps){let dx=Math.floor(t/n),dy=t%n;
   for(let x=0;x<n;x++)for(let y=0;y<n;y++){
     assert(color(x,y)!==color(add(x,dx),add(y,dy)),"monochromatic unit step");
     checks++;
   }}
 const expected=[26,52,104][N-4];
 assert(steps.size===expected&&checks===expected*n*n,"step count");
 console.log(JSON.stringify({N,per,steps:steps.size,checks,colors:4}));
}
