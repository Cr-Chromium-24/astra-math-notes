"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const cap=5000,comp=new Uint8Array(cap);
for(let d=2;d*d<cap;d++)if(!comp[d])for(let j=d*d;j<cap;j+=d)comp[j]=1;
let npr=0,min=Infinity,worst=null,totalGood=0,totalBad=0;
for(let p=11;p<cap;p++)if(p%4===3&&!comp[p]){
 const target=p%8===3?p-2:2;
 const roots=[];for(let r=0;r<p;r++)if((r*r-target)%p===0)roots.push(r);
 check(roots.length===2,"root count");
 let good=-1;
 for(const e of roots){
   const pref=new Int32Array(2*p+1);
   for(let a=0;a<2*p;a++){const x=a%p;pref[a+1]=pref[a]+(3*x>=p&&3*x<=2*p?1:0)}
   let n=0;
   const l=Math.ceil(p/3),h=Math.floor(2*p/3);
   for(let b=l;b<=h;b++){
     let low=(l+e*b)%p;
     n+=pref[low+h-l+1]-pref[low];
   }
   if(good<0)good=n;else check(good===n,"sign symmetry");
 }
 // Exactly-two masks, four disjoint open twelfths, paired opposite.
 const c=[0,0,0,0];const lo=[1,4,7,10];
 for(let a=0;a<p;a++)for(let j=0;j<4;j++)if(lo[j]*p<12*a&&12*a<(lo[j]+1)*p)c[j]++;
 const bad=2*(c[0]*c[2]+c[1]*c[3]);
 check(good>bad,"strict margin "+p);
 if(worst===null||good*worst[2]<worst[1]*bad)worst=[p,good,bad];
 min=Math.min(min,good-bad);npr++;totalGood+=good;totalBad+=bad;
}
check(npr===337&&min===2&&JSON.stringify(worst)==="[47,74,64]","independent census");
const numerator=369n*432n*32000n-10000n*32000n-167n*10000n*432n;
const denominator=10000n*432n*32000n;
check(numerator*60000n**2n>denominator*4n*5012n**2n,"large margin");
console.log(JSON.stringify({PASS:true,primes:npr,worst,min,totalGood,totalBad}));
