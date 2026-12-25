'use strict';
// Integer-only certificate of finite-field Kloosterman constants.
// Analytic conductor proof is in the companion manuscript.
const assert=(z,m)=>{if(!z)throw Error(m)}, S=10n**30n;
const ceil=(a,b)=>(a+b-1n)/b;
function atanBounds(d){
  d=BigInt(d);
  function trunc(kmax,lower){let sum=0n;
    for(let k=0;k<=kmax;k++){
      const den=BigInt(2*k+1)*d**BigInt(2*k+1);
      const lo=S/den, hi=ceil(S,den);
      sum+= k%2 ? -(lower?hi:lo) : lower?lo:hi;
    }
    return sum;
  }
  return [trunc(49,true),trunc(48,false)];
}
const [a,b]=atanBounds(5),[c,d]=atanBounds(239);
const piLo=16n*a-4n*d,piHi=16n*b-4n*c;
assert(piLo>3141592653589793238462643380000n&&piHi<3141592653589793238462643390000n,"Machin bounds");
function cosBounds(t,p){
 t=((t%p)+p)%p;t=Math.min(t,p-t);
 if(t===0)return [S,S];
 if(2*t===p)return [-S,-S];
 if(p===3)return [-S/2n,-S/2n];
 const xLo=2n*piLo*BigInt(t)/BigInt(p), xHi=ceil(2n*piHi*BigInt(t),BigInt(p));
 assert(xHi<piHi&&xHi<4n*S,"angle range");
 function trunc(kmax,lower){let r=S,fact=1n;
   for(let k=1;k<=kmax;k++){
     fact*=BigInt(2*k-1)*BigInt(2*k);
     const den=fact*S**BigInt(2*k-1);
     const pos=(k%2===0),X=(pos===lower?xLo:xHi);
     const num=X**BigInt(2*k);
     r+=pos?(lower?num/den:ceil(num,den)):-(lower?ceil(num,den):num/den);
   }
   return r;
 }
 return [trunc(21,true),trunc(20,false)];
}
function field(p,nr){
 const q=nr===null?p:p*p, mod=x=>((x%p)+p)%p;
 function add(a,b){return nr===null?mod(a+b):mod(a%p+b%p)+p*mod(Math.floor(a/p)+Math.floor(b/p))}
 function mul(a,b){if(nr===null)return mod(a*b);let x=a%p,y=Math.floor(a/p),u=b%p,v=Math.floor(b/p);return mod(x*u+nr*y*v)+p*mod(x*v+y*u)}
 function inv(a){let bs=[];for(let b=1;b<q;b++)if(mul(a,b)===1)bs.push(b);assert(bs.length==1,"field inverse");return bs[0]}
 return {q,add,mul,inv,trace:x=>nr===null?x:2*(x%p)%p}
}
const items=[
 // p,nonsquare or null, upper C numerator/denominator, lower strict threshold, desired first m giving chi>6
 [2,null,2,1,2,1,11],
 [3,2,1,2,2,5,3],
 [5,null,81,100,4,5,5],
 [5,2,322,1000,1,5,2],
 [7,5,243,1000,1,5,2],
 [13,null,402,1000,2,5,3],
 [17,null,498,1000,2,5,3],
 [29,null,340,1000,1,5,2]
];
let out=[];
for(let [p,nr,Cn,Cd,Ln,Ld,mFirst] of items){
 const {q,add,mul,inv,trace}=field(p,nr);
 const cc=Array.from({length:p},(_,t)=>cosBounds(t,p));
 assert(BigInt(Cn)*BigInt(q-1)>=2n*BigInt(Cd),"two shallow endpoints bound");
 let minLo=null,minHi=null,checked=0;
 for(let b=1;b<q;b++){
   let lo=0n,hi=0n;
   for(let a=1;a<q;a++){
     let T=trace(add(a,mul(b,inv(a))));
     lo+=cc[T][0];hi+=cc[T][1];checked++;
   }
   assert(BigInt(Cd)*lo>=-BigInt(Cn)*BigInt(q-1)*S,"Kloosterman lower bound "+q+","+b);
   if(minLo===null||lo<minLo)minLo=lo;
   if(minHi===null||hi<minHi)minHi=hi;
 }
 // Prove actual C is large enough that the preceding m is not excluded by THIS spectral test.
 const CgeShallow=2n*BigInt(Ld)>=BigInt(Ln)*BigInt(q-1);
 const CgeKloos=-minHi*BigInt(Ld)>=BigInt(Ln)*BigInt(q-1)*S;
 assert(CgeShallow||CgeKloos,"lower comparison for C");
 assert(BigInt(mFirst)*BigInt(Cd)>5n*BigInt(Cn),"first excluded menu");
 assert(BigInt(mFirst-1)*BigInt(Ld)<=5n*BigInt(Ln),"previous not excluded by C lower threshold");
 out.push({q,upperC:Cn+"/"+Cd,lowerC:Ln+"/"+Ld,mFirst,checked});
}
console.log(JSON.stringify({piLo:piLo.toString(),piHi:piHi.toString(),scale:S.toString(),outputs:out,total:out.reduce((s,x)=>s+x.checked,0)},null,2));
