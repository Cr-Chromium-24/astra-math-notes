// Independent exact integer recomputation, using only actual cut endpoints and gap midpoints.
'use strict';
const gcd=(x,y)=>y?gcd(y,x%y):x;
const lcm=(x,y)=>x/gcd(x,y)*y;
const mod=(x,n)=>((x%n)+n)%n;
function certificate(h,A,Q){
  const L=h.reduce(lcm,1), E=3*Q*L, D=2*E;
  const C=new Set();
  for(let i=0;i<4;i++){const v=h[i];
    for(const w of [1,2]) for(let j=0;j<v;j++)
      C.add(mod((w*Q-3*A[i]+3*Q*j)*(L/v),E));
  }
  const end=Array.from(C).sort((x,y)=>x-y);
  const test=j=>{
    let bad=[];
    for(let i=0;i<4;i++){
      let p=mod((D/Q)*A[i]+h[i]*j,D);
      if(3*p>=D&&3*p<=2*D)continue;
      if(p>D/2)p-=D;
      bad.push([h[i],p]);
    }
    if(bad.length<2)return 1;
    return +(bad.length===2&&bad[0][0]*bad[1][1]!==bad[1][0]*bad[0][1])*2;
  };
  for(let j=0;j<end.length;j++){
    const k=end[j], l=j+1<end.length?end[j+1]:end[0]+E;
    for(const n of [2*k,k+l]){const r=test(n); if(r)return r;}
  }
  return 0;
}
const out=[];
for(const [Q,B] of [[3,8],[5,6]]){
 let total=0,count3=0,countDet=0;
 for(let a=1;a<=B;a++)for(let b=a;b<=B;b++)for(let c=b;c<=B;c++)for(let d=c;d<=B;d++){
    if(a===d)continue; // Keep nonprimitive tuples, duplicate speeds and zero phases.
    const h=[a,b,c,d];
    for(let a0=0;a0<Q;a0++)for(let a1=0;a1<Q;a1++)for(let a2=0;a2<Q;a2++)for(let a3=0;a3<Q;a3++){
      const A=[a0,a1,a2,a3], found=certificate(h,A,Q);
      if(!found)throw Error(JSON.stringify({h,A,Q}));
      total++; if(found===1)count3++;else countDet++;
    }
 }
 out.push({Q,B,total,firstTriple:count3,firstDeterminant:countDet});
}
console.log(JSON.stringify(out));
