"use strict";
function ck(x,m){if(!x)throw Error(m)}
const P=[];for(let i=0;i<3;i++)P.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
let V=[];for(let n=0;n<3125;n++){let a=Array.from({length:5},(_,i)=>Math.floor(n/5**i)%5);if(Math.max(...a)+1!==new Set(a).size)continue;if(P.some(I=>{let q=I.map(i=>a[i]).sort((x,y)=>x-y);return q[1]===q[2]}))continue;V.push(a)}ck(V.length===188,"weak orders");
function partitions(){let out=[];function f(A){if(A.length===5){if(new Set(A).size===3)out.push(A);return}for(let i=0;i<=Math.max(...A)+1;i++)f([...A,i])}f([0]);return out}
const key=(a,b)=>[a,b].sort().join("");
let stats={R0:0,R1:0,R2:0,oneDoubling:0,twoGraphDoublingChoices:0,ownLinked:0,otherLinked:0,C4PositionTests:0};
for(let A of partitions()){
 let R=new Map,E=new Map;for(let[i,j,k]of P){
  if(A[i]!==A[j]&&A[j]===A[k]){let r=key(A[i],A[j]);if(!R.has(r))R.set(r,[]);R.get(r).push([i,j,k])}
  if((A[i]===A[j])!==(A[i]===A[k])){let a=A[i]===A[j]?j:k,b=a===j?k:j,r=key(i,a);if(!E.has(r))E.set(r,new Set);E.get(r).add(A[b])}
 }
 ck(R.size<=2,"R size");
 if(R.size===0){stats.R0++;ck(A.join("")==="00012","R0 pattern");for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)ck(E.get(key(i,j)).size===2,"both mixed");continue}
 stats[R.size===1?"R1":"R2"]++;
 // Test each possible single doubling pair in R. All distinct triples safe
 // (cannot all three classes in C4 coset when one ratio is doubling).
 for(let d of R.keys()){
  let safe=P.filter(([i,j,k])=>new Set([A[i],A[j],A[k]]).size===3||A[i]!==A[j]&&A[j]===A[k]&&key(A[i],A[j])===d);
  let keep=V.filter(v=>safe.every(I=>{let q=I.map(i=>v[i]).sort((x,y)=>x-y);return q[0]===q[1]}));
  ck(!keep.length,"doubling weak order");stats[R.size===1?"oneDoubling":"twoGraphDoublingChoices"]++;
 }
 if(R.size===1){
  let paths=[...R.values()][0];
  if(paths.some(([i,j,k])=>E.get(key(j,k))?.has(A[i]))){stats.ownLinked++;continue}
  let cert=false;
  for(let[i,j,k]of paths){
   let u=A[j],c=A[i],v=[0,1,2].find(x=>x!==u&&x!==c);
   if(!E.get(key(j,k))?.has(v))continue;
   let members=A.map((x,h)=>x===u?h:-1).filter(h=>h>=0);
   if(members.length!==3)continue;let allV=true,both=false;
   for(let x=0;x<3;x++)for(let y=x+1;y<3;y++){let s=E.get(key(members[x],members[y]));if(!s?.has(v))allV=false;if(s?.has(c)&&s?.has(v))both=true}
   if(allV&&both)cert=true;
  }
  ck(cert,"third-class linked triangle");stats.otherLinked++;
 }else{
  for(let b=1;b<4;b++)for(let c=1;c<4;c++)if(b!==c){let T=[0,b,c],ok=P.some(([i,j,k])=>new Set([A[i],A[j],A[k]]).size===3&&((T[A[i]]-T[A[j]])%2===0||(T[A[i]]-T[A[k]])%2===0));ck(ok,"C4 safe distinct");stats.C4PositionTests++;}
 }
}
ck(stats.R0+stats.R1+stats.R2===25,"partitions");ck(stats.R1===stats.ownLinked+stats.otherLinked,"linked partition");
console.log(JSON.stringify({PASS:true,weakOrders:V.length,stats}));
