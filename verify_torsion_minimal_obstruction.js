"use strict";
// All inputs and indices are combinatorial (no floating-point geometry).
const site=(j,k)=>3*((k+7)%7)+j, all=Array.from({length:21},()=>new Set);
for(let j=0;j<3;j++)for(let k=0;k<7;k++){const x=site(j,k);for(const y of [site((j+1)%3,k),site(j,k+j+1)]){all[x].add(y);all[y].add(x);}}
function sub(skip){const ids=Array.from({length:21},(_,i)=>i).filter(i=>!skip.includes(i));return ids.map(i=>[...all[i]].map(j=>ids.indexOf(j)).filter(j=>j>=0));}
function positive(adj){const n=adj.length,w=Array(n).fill(-1);function visit(t){if(!t)return true;let k=-1,best=4,bmask=0;for(let i=0;i<n;i++)if(w[i]<0){let mask=7;for(let j of adj[i])if(w[j]>=0)mask&=~(1<<w[j]);if(!mask)return false;const c=(mask&1)+((mask>>1)&1)+((mask>>2)&1);if(c<best){k=i;best=c;bmask=mask}}for(let c=0;c<3;c++)if(bmask&(1<<c)){w[k]=c;if(visit(t-1))return true;w[k]=-1}return false}
if(!visit(n))throw Error('no positive certificate');for(let i=0;i<n;i++)for(const j of adj[i])if(w[i]===w[j])throw Error('bad word')}
let iso=0,other=0,deleted=0;
for(let i=0;i<21;i++)for(let j=i+1;j<21;j++){if(i%3===j%3&&all[i].has(j)){iso++;continue}positive(sub([i,j]));other++;}
const h=sub([0,3]);for(let i=0;i<19;i++)for(const j of h[i])if(i<j){positive(h.map((row,k)=>row.filter(l=>!(k===i&&l===j||k===j&&l===i))));deleted++}
if(iso!==21||other!==189||deleted!==35)throw Error('counts');
console.log(JSON.stringify({heptagonalAdjacentPair:iso,allOther19Colorable:other,allEdgeDeletionsColorable:deleted}));
