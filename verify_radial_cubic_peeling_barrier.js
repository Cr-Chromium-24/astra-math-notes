"use strict";
// 014,025,135,234 are the four independent odd triangle classes.
const ts=[[0,1,4],[0,2,5],[1,3,5],[2,3,4]].map(([a,b,c])=>[[a,b],[a,c],[b,c]]);
function pass(es){const a=Array.from({length:6},()=>new Set());for(const [i,j] of es){a[i].add(j);a[j].add(i)}
const alive=new Set([0,1,2,3,4,5]);for(let n=-1;alive.size!=n;){n=alive.size;for(let v of alive)if(v>=4&&[...a[v]].filter(w=>alive.has(w)).length<=1)alive.delete(v)}
const seen=new Set();for(let i of alive)if(!seen.has(i)){let Q=[i];seen.add(i);for(let p=0;p<Q.length;p++)for(let w of a[Q[p]])if(alive.has(w)&&!seen.has(w)){seen.add(w);Q.push(w)}if(Q.length>2&&Q.some(v=>v<4))return false}
return true} // Only two unrooted radii exist, hence any rootless component is three-colorable.
let min=0,all=0,good=0;for(let code=0;code<256;code++){let k=code,es=[];for(let t of ts){let i=k%4;k=Math.floor(k/4);es.push(...(i==3?t:[t[i]]))}all++;if(es.length==4)min++;if(pass(es))good++}
if(min!=81||all!=256||good!=0)throw Error("certificate failed");console.log(JSON.stringify({min,all,good}));
