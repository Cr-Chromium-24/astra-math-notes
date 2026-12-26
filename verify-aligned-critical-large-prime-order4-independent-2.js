"use strict";
function ck(b,m){if(!b)throw Error(m)}
function prime(p){for(let t=2;t*t<=p;t++)if(p%t===0)return false;return p>=2}
let count=0,margin=Infinity,worst=null;
for(let p=11;p<5000;p++)if(p%4===3&&prime(p)){
 let q=p%8===3?p-2:2,e=Array.from({length:p},(_,j)=>j).find(j=>j*j%p===q);ck(e!==undefined,"root");
 let l=Math.ceil(p/3),h=Math.floor(2*p/3),proper=0;
 for(let b=l;b<=h;b++){let s=e*b%p;for(let k=0;k<=1;k++)proper+=Math.max(0,Math.min(h,h-s+k*p)-Math.max(l,l-s+k*p)+1)}
 let c=[1,4,7,10].map(a=>Math.floor(((a+1)*p-1)/12)-Math.floor(a*p/12));
 let bad=2*(c[0]*c[2]+c[1]*c[3]);ck(proper>bad,"strict");
 count++;margin=Math.min(margin,proper-bad);if(!worst||proper*worst[3]<worst[2]*bad)worst=[p,e,proper,bad];
}
ck(count===337&&margin===2&&JSON.stringify(worst)==="[47,7,74,64]","counts");
console.log(JSON.stringify({PASS:true,count,margin,worst}));
