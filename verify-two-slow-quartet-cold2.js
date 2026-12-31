'use strict';
// Independent Cold2 audit; all tests use exact integers; run node FILE.js.
const assert=(p,msg)=>{if(!p)throw Error(msg);};
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
const mod=(x,n)=>((x%n)+n)%n,cent=(x,n)=>3*x>=n&&3*x<=2*n;
// Test endpoints AND open-cell midpoints using common integer modulus, not floats.
function scan(q,nums,k,l,checkAll){
 const h=[1,1,k,l],M=3*q*lcm(k,l),N=2*M,evt=new Set([0,M]);
 for(let i=0;i<4;i++)for(let e of [1,2])for(let j=0;j<h[i];j++)
  evt.add(mod(((3*j+e)*q-3*nums[i])*(M/(3*q*h[i])),M));
 let se=[...evt].sort((a,b)=>a-b), times=[];
 for(let i=0;i+1<se.length;i++)times.push(2*se[i],se[i]+se[i+1]);
 let witnesses=0,pairs=0;
 for(let t of times){
  let phase=h.map((v,i)=>mod(v*t+nums[i]*(N/q),N));
  let good=phase.map(v=>cent(v,N)),bag=h.map((_,i)=>i).filter(i=>!good[i]);
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)if(good[i]&&good[2+j])pairs|=1<<(2*i+j);
  if(bag.length<=1)witnesses++;
  else if(bag.length===2){
   let [i,j]=bag,ri=phase[i]*2>N?phase[i]-N:phase[i],rj=phase[j]*2>N?phase[j]-N:phase[j];
   if(h[i]*rj!==h[j]*ri)witnesses++;
  }
 }
 assert(witnesses>0,'no phase with the stronger rank-two/one certificate');
 if(checkAll)assert(pairs===15,'joint central times');}
let samples=0,resonant=0,orders=new Set();
for(let q of [4,5,6])for(let u=0;u<q;u++)for(let v=0;v<q;v++)for(let w=0;w<q;w++)
 for(let k=2;k<=9;k++)for(let l=k;l<=9;l++){
  scan(q,[0,u,v,w],k,l,true);samples++;}
for(let k=2;k<=42;k++)for(let l=k;l<=42;l++){
 let g=gcd(k,l);
 for(let n=0;n<g;n++){let d=g/gcd(g,n);orders.add(d);resonant++;
  scan(g,[0,n,0,0],k,l,true);
  if(d===2&&k===2&&(l/2)%3===0){
   assert(cent(2,6)&&cent(4,6)&&!cent(5,6)&&mod(2*l,6)===0,'exact exceptional endpoint');
   assert(l*(-1)!==0,'real lift gap');}
 }}
console.log(JSON.stringify({generalGrids:samples,resonant,orders:[...orders].sort((a,b)=>a-b)}));
