// Exact equality-pattern check for infinite-self full-square direction reduction.
'use strict';
const parts=[];
function rec(a){if(a.length===5){if(Math.max(...a)>0)parts.push(a);return;}for(let i=0;i<=Math.max(...a)+1;i++)rec(a.concat(i));}rec([0]);
function dAllowed(v,M,L,O){
 if(v[M]===v[L]&&v[L]===v[O])return[-1,v[M]];
 return [...new Set([v[M],v[O]])].filter(d=>[v[M],v[L]].some(e=>e!==d));
}
const survive=[];
for(const v of parts){const D=[];
 for(let j=0;j<3;j++){const k=(j+1)%3,a=dAllowed(v,j,k,3),b=dAllowed(v,k,j,4);D.push(a.filter(x=>b.includes(x)));}
 if(D.every(x=>x.length))survive.push({v,D});
}
if(parts.length!==51||survive.length!==14)throw Error('census');
for(const {v,D} of survive){
 if(v[3]!==v[4])throw Error('outsider directions');
 for(let j=0;j<3;j++){let k=(j+1)%3;for(const d of D[j])if(d!==v[3]&&!(d===-1&&v[j]===v[3]&&v[k]===v[3]))throw Error('core direction');}
 // Strengthening by three both-outsider paths: any core outside common outsider line
 // must have BOTH spoke directions nonzero outside W (each core cross is in W),
 // but both-outsider path forces those two spokes into {core line,W},
 // impossible independent cross directions. Check that a core outside W exists.
 if(!v.slice(0,3).some(x=>x!==v[3]))throw Error('all equal');
}
console.log({total:parts.length,survivors:survive.length,survive});
console.log('PASS equality-pattern reduction. Human angular lemmas separately justify rank2 path rules.');
