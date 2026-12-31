// Exact independent checks for the two-row classification. Run: node replay.js
"use strict";
const mod = (x,n) => (x%n+n)%n;
const mid = (x,n) => 3*mod(x,n)>=n && 3*mod(x,n)<=2*n;
const eql = (x,y,n) => mod(x-y,n)===0;
const assert = (p,s) => {if (!p) throw Error(s);};
function twoRows(cap,e) {
  let total=0,miss=0,doubling=0,shifted=0,both=0;
  for (let n=9;n<=cap;n+=9) {
    const live=Array.from({length:n},(_,j)=>j).filter(j=>j%3!==0&&mid(j,n));
    for(let a=0;a<n;a++) if(a%3!==0) {
      const D=(e===1&&([2,-2].some(x=>eql(a,x,n))||[1,-1].some(x=>eql(2*a,x,n))))
               ||(e===2&&[1,-1].some(x=>eql(a,x,n)));
      const S=e===1&&[-1,1].some(x=>[-1,1].some(t=>eql(a,x+t*n/3,n)));
      // Use the two actual square roots, integer residues modulo 2n; no block-stabilizer test.
      const ok=live.some(k=> e===1 ? mid(a*k,n) : [0,1].some(d=>mid(a*k+d*n,2*n)));
      assert(ok===!(D||S),JSON.stringify({n,a,e,ok,D,S}));
      total++;if(!ok)miss++;if(D)doubling++;if(S)shifted++;if(D&&S)both++;
    }
  }
  return {e,cap,total,miss,doubling,shifted,both};
}
function lifts9(){
 const bin=[0,0,0,0];
 for (let masks=0;masks<81;masks++){
   const c=Array.from({length:4},(_,j)=>Math.floor(masks/3**j)%3);
   const rows=[[1,0],[0,1],[1+3*c[0],1+3*c[1]],[1+3*c[2],-1+3*c[3]]];
   let triangle=false,hit=false;
   for (let absent=0;absent<4;absent++){
     const s=rows.filter((_,j)=>j!==absent);
     for (const a of [-1,1]) for (const b of [-1,1])
       if ([0,1].every(t=>eql(s[0][t]+a*s[1][t]+b*s[2][t],0,9))) triangle=true;
   }
   for (let u=0;u<9;u++)for(let v=0;v<9;v++)
     if((u%3||v%3)&&rows.every(([x,y])=>mid(x*u+y*v,9)))hit=true;
   bin[2*Number(triangle)+Number(hit)]++;
 }
 return {noTriangleNoHit:bin[0],noTriangleHit:bin[1],triangleNoHit:bin[2],triangleHit:bin[3]};
}
function abstractFamily(n) {
 let live=0,yes=0;
 for(let u=0;u<n;u++)for(let v=0;v<n;v++){
   if(u%3===0&&v%3===0)continue;
   live++;
   const z=[u,v,-u-v,(1+n/3)*u+(n/3-1)*v];
   if(z.every(x=>eql(x,0,n)||mid(x,n)))yes++;
 }
 return {n,live,yes};
}
const results=[twoRows(342,1),twoRows(720,2),lifts9(),...[9,27,81,243].map(abstractFamily)];
for(const item of results)console.log(JSON.stringify(item));

