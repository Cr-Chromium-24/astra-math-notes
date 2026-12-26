"use strict";
// Exact low-prime count for nonproportional order4, plus rational high-prime bounds.
function ck(x,m){if(!x)throw Error(m)}
function prime(p){if(p%2===0)return p===2;for(let d=3;d*d<=p;d+=2)if(p%d===0)return false;return p>1}
// f^3 > 369/10000, f <=167/500 for p>=5000, low frequency correction <= 1/432, tail <=167/32000.
ck(4999n**3n*10000n>369n*15000n**3n,"f cubic");
ck(5001n*500n<=167n*15000n,"f upper");
ck(5000-2*32*32>54*54,"frequency");
let lhsN=369n*432n*32000n-10000n*32000n-167n*10000n*432n,lhsD=10000n*432n*32000n;
// bad fraction <=4(1/12+1/5000)^2
ck(lhsN*(12n*5000n)**2n>lhsD*4n*(5000n+12n)**2n,"high count");
let primes=0,worst=null,margin=Infinity;
for(let p=11;p<5000;p+=4)if(prime(p)){
 let target=p%8===3?p-2:2,e=1;while(e<p&&e*e%p!==target)e++;
 ck(e<p,"root");
 let l=Math.floor(p/3)+1,h=Math.floor(2*p/3),n=h-l+1,proper=0;
 for(let b=l;b<=h;b++){let k=e*b%p;proper+=Math.max(0,n-Math.min(k,p-k))}
 let cs=new Int32Array(16);for(let a=0;a<p;a++){let mask=0;for(let j=0;j<4;j++){let t=(4*a+j*p)%(4*p);if(3*Math.min(t,4*p-t)<=4*p)mask|=1<<j}cs[mask]++}
 let bad=0;for(let i=0;i<16;i++)for(let j=0;j<16;j++)if(!(i&j))bad+=cs[i]*cs[j];
 ck(proper>bad,"proper count p="+p);primes++;
 if(!worst||proper*worst[3]<worst[2]*bad)worst=[p,e,proper,bad];
 margin=Math.min(margin,proper-bad);
}
ck(primes===337&&JSON.stringify(worst)==="[47,7,74,64]","census");
console.log(JSON.stringify({PASS:true,primes,worst,margin}));
