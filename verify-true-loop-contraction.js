"use strict";
// Exact standalone integer/F3 checks for the flexible reserve and actual nine-axis example.
const check=(ok,msg)=>{if(!ok)throw Error(msg);};
const mod=x=>(x%3+3)%3;
const vec=[];for(let x=0;x<3;x++)for(let y=0;y<3;y++)if(x||y)vec.push([x,y]);
const det=([a,b],[c,d])=>mod(a*d-b*c);
let reserves=0;
for(const c of vec)for(const d of vec)if(!det(c,d))
for(const e of vec)if(det(c,e))for(const f of vec)if(det(c,f)){
  const slots=[c,d,e,f],image=new Set;
  for(let mask=0;mask<16;mask++){
    let x=0,y=0; slots.forEach(([a,b],j)=>{const v=mask>>j&1?1:-1;x+=v*a;y+=v*b;});
    image.add(3*mod(x)+mod(y));
  }
  check(image.size===9,"incomplete affine reserve"); reserves++;
}
check(reserves===576,"reserve count");
const u=[3,0,3,0],v=[0,3,0,3],w=[-3,3,-3,3],F=[u,v,w,[1,0,0,0],[0,1,0,0],[-1,1,0,0],[0,0,1,0],[0,0,0,1],[0,0,-1,1]];
function rank(rows,ternary){
  const t=rows.map(r=>r.map(BigInt)),reduce=x=>ternary?(x%3n+3n)%3n:x;
  t.forEach(r=>r.forEach((x,j)=>r[j]=reduce(x)));
  let i=0;for(let j=0;j<4&&i<t.length;j++){
    let k=i;while(k<t.length&&t[k][j]===0n)k++;
    if(k===t.length)continue;[t[k],t[i]]=[t[i],t[k]];
    for(k=i+1;k<t.length;k++){const a=t[i][j],b=t[k][j];
      for(let l=j;l<4;l++)t[k][l]=reduce(a*t[k][l]-b*t[i][l]);}
    i++;
  }return i;
}
let worst=-10;
for(let mask=0;mask<512;mask++){const X=F.filter((_,i)=>mask>>i&1);
  worst=Math.max(worst,X.length-rank(X,false)-rank(X,true));}
check(worst===1&&rank(F,false)===4&&rank(F,true)===4,"physical mixed surplus");
const vals=F.map(r=>((r[1]*5+r[2]*4)%9+9)%9);
check(vals.join(",")==="3,6,3,0,5,5,4,0,5","explicit ninths");
check(rank(F.filter((_,i)=>vals[i]===0),false)===2,"independent bad marks");
let failed=0;for(let k=0;k<81;k++){const h=Array.from({length:4},(_,i)=>Math.floor(k/3**i)%3);
  if(F.slice(0,3).every(r=>mod(r.reduce((s,b,i)=>s+b*h[i],0))===0))failed++;}
check(failed===81&&u.every((x,i)=>x+w[i]===v[i]),"odd loop relation");
console.log("PASS:",reserves,"oriented four-slot reserves; 512 hereditary sublists, worst",worst,"; all",failed,"ambient ternary phases fail the odd-triple test; repaired ninths",vals.join(","));
