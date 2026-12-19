"use strict";
// Exact axial arithmetic after multiplication by 4-zeta; squared unit length is 13.
const N=13, rot=([x,y])=>[-y,x+y], add=(a,b)=>[a[0]+b[0],a[1]+b[1]],
 sub=(a,b)=>[a[0]-b[0],a[1]-b[1]], norm=([x,y])=>x*x+x*y+y*y;
const D=[]; let u=[4,-1], v=[3,1];
for(let k=0;k<6;k++){D.push(u,v);u=rot(u);v=rot(v);}
const origin=[0,0], common=z=>z.every(x=>x%13===0), words=[];
function enumerate(i,z,E){
  if(i===12){if(E.length && E.at(-1)%2===1 && norm(z)===0) words.push(E);return;}
  if(i!==0)enumerate(i+1,z,E);
  if(E.length && E.at(-1)%2!==i%2 && !common(z))return;
  let y=z,W=E;for(let k=1;k<=2;k++){y=add(y,D[i]);W=W.concat(i);enumerate(i+1,y,W);}
}
enumerate(0,origin,[]);
function patch(E){
 let z=origin, marks=[],tips=[];
 for(let k=0;k<E.length;k++){
   const i=E[k],j=E[(k+E.length-1)%E.length];marks.push(z);
   if(i===j)for(const h of [-2,-4])marks.push(add(z,D[(12+i+h)%12]));
   if(i%2!==j%2)tips.push({point:z,type:i%2,start:i,end:(j+6)%12});
   z=add(z,D[i]);
 }
 return {marks,tips};
}
const shapes=words.map(patch);
function sector(a,b){return Array.from({length:(12+b-a)%12},(_,i)=>(a+i)%12);}
let trials=0,disjoint=0,separated=0,survive=0;
for(const A of shapes)for(const x of A.tips.filter(t=>t.type===0))
for(const B of shapes)for(const y of B.tips.filter(t=>t.type===1))
for(let r=0;r<6;r++){
 trials++;
 const S=sector(x.start,x.end),T=sector((y.start+2*r)%12,(y.end+2*r)%12);
 if(S.some(j=>T.includes(j)))continue;disjoint++;
 const all=A.marks.map(z=>sub(z,x.point));
 for(const q of B.marks){let z=sub(q,y.point);for(let j=0;j<r;j++)z=rot(z);all.push(z);}
 const P=[...new Map(all.map(z=>[z.join(","),z])).values()];
 let bad=false;for(let j=0;j<P.length;j++)for(let i=0;i<j;i++)if(norm(sub(P[i],P[j]))<N)bad=true;
 if(bad)continue;separated++;
 const seen=new Map();for(const z of P)for(const d of D){
   const key=add(z,d).join(","),n=1+(seen.get(key)||0);seen.set(key,n);if(n>4)bad=true;
 }
 if(!bad)survive++;
}
const stats=[words.length,trials,disjoint,separated,survive];
console.log("words:",JSON.stringify(words),"screen:",stats.join(","));
if(stats.join(",")!=="3,54,21,19,0")throw Error("unexpected screen");
