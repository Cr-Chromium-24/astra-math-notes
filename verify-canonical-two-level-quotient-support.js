'use strict';
// Exact integer optimization of canonical two-valuation projection support sizes.
const assert=(v,m)=>{if(!v)throw Error(m)};
const rows=[[9,1,2,27,109,7],[13,402,1000,48,290,8],[17,498,1000,96,770,7],[25,322,1000,152,1802,9],[29,340,1000,213,2973,9]];
function formula(q,A){
 let best=-1,witness=null;
 for(let r=0;r<=Math.min(q,A);r++){
  const t=Math.min(r,q-r),b=Math.min(A-r,(q-1)*t);
  let s=[r];if(t){for(let i=0;i<Math.floor(b/t);i++)s.push(t);if(b%t)s.push(b%t)}
  while(s.length<q)s.push(0);
  let val=s.reduce((z,x)=>z+x*x,0);
  assert(s.length===q&&s.every((x,i)=>x>=0&&x<=r&&s.every((y,j)=>i===j||x+y<=q))&&s.reduce((a,b)=>a+b,0)<=A,"feasible formula");
  if(val>best){best=val;witness=s;}
 }
 return {best,witness}
}
// Independent dynamic program over sorted support sizes with first entry fixed.
// It intentionally does not reuse the packed-squares formula.
function replay(q,A){
 let best=-1;
 for(let r=0;r<=Math.min(q,A);r++){
   const t=Math.min(r,q-r),memo=new Map;
   function dp(i,last,budget){
     if(i===q)return 0;
     const key=i+","+last+","+budget;
     if(memo.has(key))return memo.get(key);
     let v=0;
     for(let x=0;x<=Math.min(last,budget);x++)v=Math.max(v,x*x+dp(i+1,x,budget-x));
     memo.set(key,v);return v;
   }
   best=Math.max(best,r*r+dp(1,t,A-r));
 }
 return best;
}
for(let [q,Cn,Cd,A0,M0,chi0] of rows){
 let A=Math.floor(q*q*Cn/(Cn+Cd)),F=formula(q,A),M=replay(q,A),chi=Math.ceil(q**3/M);
 assert(A===A0&&M===M0&&F.best===M&&chi===chi0&&6*M<q**3,"bound mismatch");
 console.log(JSON.stringify({q,A,M,witness:F.witness,chi}));
}
