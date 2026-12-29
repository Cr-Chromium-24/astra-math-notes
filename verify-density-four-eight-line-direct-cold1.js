// Independent direct test: every 8-element subset of 13 normalized F3^3
// projective directions has all 27 sums, by enumerating all 256 choices.
// Supersets inherit fullness; arbitrary 2-lists on each line translate
// the normalized {0,v} sumset. No dependence on original author's mask DP.
"use strict";
const V=[];
for(let a=0;a<3;a++)for(let b=0;b<3;b++)V.push([1,a,b]);
for(let a=0;a<3;a++)V.push([0,1,a]);
V.push([0,0,1]);
let combos=0, selectionCount=0, minsize=27;
function visit(start,chosen){
  if(chosen.length===8){
    combos++;
    const sumset=new Set();
    for(let k=0;k<256;k++){
      let a=0,b=0,c=0;
      for(let j=0;j<8;j++)if(k&(1<<j)){
        a+=V[chosen[j]][0]; b+=V[chosen[j]][1]; c+=V[chosen[j]][2];
      }
      sumset.add(a%3+3*(b%3)+9*(c%3)); selectionCount++;
    }
    minsize=Math.min(minsize,sumset.size);
    if(sumset.size!==27)throw Error("Nonfull 8-set "+JSON.stringify(chosen));
    return;
  }
  for(let i=start;i<=13-(8-chosen.length);i++)visit(i+1,[...chosen,i]);
}
visit(0,[]);
if(V.length!==13||combos!==1287||selectionCount!==329472||minsize!==27)throw Error("Count mismatch");
console.log({combos,selectionCount,minsize,verdict:"PASS"});
