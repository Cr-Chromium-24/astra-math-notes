// Node.js >=16, no dependencies. Finite checks accompany, not replace, the argument.
"use strict";
const assert=require("node:assert/strict");
const mod=x=>(x%3+3)%3;
const norms=[[1,0],[0,1],[1,1],[1,2]];
const pts=Array.from({length:9},(_,n)=>[n%3,Math.floor(n/3)]);
const stats={affine:0,covers:0,rows:0};
for(let mask=0;mask<16;mask++){
 const I=[0,1,2,3].filter(i=>mask>>i&1);
 for(let n=0;n<3**I.length;n++){
  let h=n;const b=I.map(()=>{const x=h%3;h=Math.floor(h/3);return x;});
  const zeros=pts.map(([x,y])=>I.filter((i,k)=>mod(norms[i][0]*x+norms[i][1]*y+b[k])===0));
  ++stats.affine;
  assert(zeros.some(z=>z.length<=1));
  if(!zeros.some(z=>z.length===0)){
   ++stats.covers;
   assert.equal(I.length,4);
   assert(I.every(i=>zeros.some(z=>z.length===1&&z[0]===i)));
  }
 }
}
for(let n=0;n<9**4;n++){
 let h=n;const cols=Array.from({length:4},()=>{const x=h%9;h=Math.floor(h/9);return pts[x];});
 ++stats.rows;
 if(cols.every(([x,y])=>x===0&&y===0))continue;
 // For any eligible exceptional index j (one remaining column is nonzero),
 // choose signs on the other indices such that the required ordered pair is nonzero.
 for(let j=0;j<4;j++){
  const others=[0,1,2,3].filter(i=>i!==j);
  if(!others.some(i=>cols[i][0]||cols[i][1]))continue;
  let good=false;
  for(let m=0;m<8;m++){
   let a=0,b=0;others.forEach((i,k)=>{const e=(m>>k&1)?1:-1;a+=e*cols[i][0];b+=e*cols[i][1];});
   if(mod(a)||mod(b))good=true;
  }
  assert(good);
 }
}
console.log(JSON.stringify(stats));
