"use strict";
function ck(b,m){if(!b)throw Error(m)}
const P=[];for(let i=0;i<3;i++)P.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
let triangles=0,linked=0,unlinked=[];
for(let n=1;n<31;n++){
 let U=Array.from({length:5},(_,i)=>1+(n>>i&1)),F=Array.from({length:5},()=>new Set);
 for(let[i,j,k]of P)if((U[i]===U[j])!==(U[i]===U[k])){let a=U[i]===U[j]?j:k;F[i].add(a);F[a].add(i)}
 if(F.some((s,i)=>[...s].some(j=>[...F[j]].some(k=>F[k].has(i))))){triangles++;continue}
 if(P.some(([i,j,k])=>U[i]!==U[j]&&U[j]===U[k]&&F[j].has(k))){linked++;continue}
 // Only one different core, all other classes identical. Its three paths
 // and opposite forced pairs follow exactly from the selector.
 let i=[0,1,2].find(i=>U.every((v,j)=>j===i||v===U[3])&&U[i]!==U[3]);
 ck(i!==undefined,"unlinked structure");
 let a=(i+1)%3,b=(i+2)%3;
 for(let I of[[i,a,3],[i,b,4],[i,3,4]])ck(P.some(Q=>Q.every((x,j)=>x===I[j])),"unlinked path");
 ck(F[a].has(4)&&F[b].has(3),"opposite forced pairs");
 unlinked.push(U.join(""));
}
ck(triangles+linked+unlinked.length===30&&JSON.stringify(unlinked.sort())===JSON.stringify(["21111","12111","11211","22122","21222","12222"].sort()),"binary census");
const K=1000n,threshold=(5n*K)**8n;
ck(4n*216n<K,"Fourier constant exceeds tail");
ck(threshold>1000000n,"large prime regime");
// Exact mask intervals: period denominator 24, every break point at a
// multiple of 1/12; test an integer midpoint in each open segment.
let m2={},m4={};
for(let L of[2,4])for(let x=1;x<24;x+=2){let m=0;for(let j=0;j<L;j++){let u=(x+j*24/L)%24;if(3*Math.min(u,24-u)<=24)m|=1<<j}if((L===2&&[1,2].includes(m))||(L===4&&[3,6,12,9].includes(m))) (L===2?m2:m4)[m]=[...((L===2?m2:m4)[m]||[]),x]}
ck(JSON.stringify(m2)==="{\"1\":[1,3,21,23],\"2\":[9,11,13,15]}","order2 masks");
ck(JSON.stringify(m4)==="{\"3\":[21],\"6\":[15],\"9\":[3],\"12\":[9]}","order4 masks");
console.log(JSON.stringify({PASS:true,triangles,linked,unlinked:unlinked.length,K:K.toString(),threshold:threshold.toString(),mask2:m2,mask4:m4}));
