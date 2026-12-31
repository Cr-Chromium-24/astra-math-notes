"use strict";
// Cold2 independent finite-field check. No external packages.
const OK=(q,m)=>{if(!q)throw Error(m)};
const norm=s=>{let a=[...s].map(Number),k=a.find(Boolean)||0;return a.map(x=>x*k%3).join("")};
const all=d=>Array.from({length:3**d},(_,i)=>i.toString(3).padStart(d,"0"));
const project=d=>all(d).filter(s=>/^0*1/.test(s));
const plus=(s,t,c=1)=>[...s].map((x,i)=>(+x+c*(+t[i]))%3).join("");
const dot=(s,t)=>[...s].reduce((v,x,i)=>v+(+x)*(+t[i]),0)%3;
const span=(ls,d)=>{let V=new Set(["0".repeat(d)]);for(const u of ls)V=new Set([...V].flatMap(x=>[x,plus(x,u),plus(x,u,2)]));return V};
const line=(u,v)=>[...span([u,v],u.length)].filter(p=>/^0*1/.test(p)).sort();
const lists=s=>s.split(" ").map(norm);
const eq=(a,b,m)=>OK(JSON.stringify(a)===JSON.stringify(b),m+": "+JSON.stringify(a)+" <> "+JSON.stringify(b));
function tab(d,rows){
 const pts=project(d),hyper=project(d);
 const lines=new Map();for(const x of pts)for(const y of pts)if(x<y){let l=line(x,y);lines.set(l.join(" "),l)}
 const isPencil=S=>[...lines.values()].some(l=>l.every(x=>S.includes(x)));
 OK(!isPencil(rows),"input already has a pencil");
 OK(!hyper.some(h=>rows.every(x=>dot(h,x))),"feasible input");
 return rows.map((u,i)=>{
  let rest=rows.filter((_,j)=>j!==i);OK(span(rest,d).size===3**d,"deletion rank");
  let near=hyper.filter(h=>rest.every(x=>dot(h,x)));OK(near.length&&near.every(h=>!dot(h,u)),"near");
  return pts.filter(p=>near.every(h=>!dot(h,p))&&!isPencil([...rest,p])).sort();
 });
}
const x6=lists("001 010 100 011 102 220"),x7=lists("0001 0010 0100 0220 1000 1211 1122");
const f6=tab(3,x6),f7=tab(4,x7);
eq(f6,["001 122","010 111","100 112","011 112","102 111","110 122"].map(lists),"six rows");
const byAlt=new Map();for(let i=0;i<x6.length;i++){let w=f6[i].find(v=>v!==x6[i]);byAlt.set(w,[...(byAlt.get(w)||[]),x6[i]])}
OK(byAlt.size===3,"six clusters");let seen=new Set();for(const [w,ys] of byAlt){let g=[...ys,w];OK(g.length===3&&span(g,3).size===27&&!g.some(p=>seen.has(p)),"six ranks/disjoint");g.forEach(p=>seen.add(p))}
const expect=[["0102 0110 0012","0112 0100 0011"],["0011 0110 0101","0111 0010 0102"],["0012 0100 0111","0101 0010 0112"],["1120 1211 1001","1210 1122 1002"],["1001 1122 1212","1121 1000 1210"],["1002 1211 1121","1212 1000 1120"]];
const hit=[f7[0]];
eq(f7[0],lists("0001 0121"),"old tip");for(let j=1;j<7;j++){
 const obs=[],un=new Set();for(const w of f7[j].filter(p=>p!==x7[j])){
 const T=x7.map((p,i)=>i===j?w:p),rows=tab(4,T);
 const ids=rows.map((r,i)=>r.length===2?i:-1).filter(i=>i>=0);
 OK(ids.length===1,"successor not unique");const i=ids[0],self=T[i],p=rows[i].find(u=>u!==self);
 obs.push([w,self,p].join(" "));rows[i].forEach(v=>un.add(v));
 }
 eq(obs.sort(),expect[j-1].sort(),"successor "+j);hit.push([...un]);
}
const sides=[hit.slice(1,4),hit.slice(4,7)];
for(const s of sides)OK(!s[0].some(p=>s.every(h=>h.includes(p))),"common side hit");
const lr=sides.map(s=>new Set(s.flat()));OK(![...lr[0]].some(p=>lr[1].has(p))&&!hit[0].some(p=>lr.some(S=>S.has(p))),"not disjoint");
function minimumHit(fam){if(!fam.length)return 0;const f=fam[0];return 1+Math.min(...f.map(x=>minimumHit(fam.filter(r=>!r.includes(x)))))}
OK(minimumHit(hit)===5,"hitting");
function kernels(d,P,Q,z,q){let dual=project(d).filter(h=>P.every(p=>(dot(p,h)===0)===(p===z))&&Q.every(p=>(dot(p,h)===0)===(p===q)));OK(dual.length>0,"no compatible restrictions");return project(d).filter(x=>dual.every(h=>!dot(h,x)))}
for(const d of [3,4]){
 const P=d===3?line("100","010"):line("1000","0100");
 const Q=d===3?line("100","001"):line("0010","0001");
 let count=0;for(const z of P.filter(p=>!Q.includes(p)))for(const q of Q.filter(p=>!P.includes(p))){
 let A=kernels(d,P,Q,z,q);eq(A,line(z,q),"full annihilator");
 for(const L of Q.filter(x=>x!==q&&!P.includes(x))){let M=line(z,L);eq(M.filter(p=>Q.includes(p)),[L],"L intersection");eq(M.filter(p=>A.includes(p)),[z],"universal live");}
 eq(Q.filter(p=>A.includes(p)),[q],"q intersection");count++;
 }
 OK(count===(d===3?9:16),"joint model counts");console.log(d, count,"pairs of compatible kernel lines");
}
console.log("six clusters:",JSON.stringify([...byAlt]),"; seven exact hit:",minimumHit(hit),"; 12 successors verified");

function classify(s,columnsByType){
 const dP=project(s),v=all(s),enc=x=>parseInt(x,3);
 const shifts=dP.map(p=>v.map(x=>[enc(plus(x,p)),enc(plus(x,p,2))]));
 const dp=Array(1<<dP.length);dp[0]=new Set([0]);const minimal=new Set;
 for(let m=1;m<dp.length;m++){let i=Math.floor(Math.log2(m)),n=m^(1<<i);let Y=new Set();for(let x of dp[n])for(let t of shifts[i][x])Y.add(t);dp[m]=Y;
 if(Y.has(0))continue;
 const idx=dP.map((_,k)=>k).filter(k=>(m>>k)&1);
 if(idx.every(k=>dp[m^(1<<k)].has(0))&&span(idx.map(k=>dP[k]),s).size===3**s)minimal.add(m);
 }
 const keySet=vs=>vs.reduce((m,v)=>m|(1<<dP.indexOf(norm(v))),0);
 const gens=[];for(let i=0;i<s;i++)for(let j=0;j<s;j++){
 gens.push(dP.map(x=>{let a=[...x].map(Number);a[i]=(a[i]+a[j])%3;return dP.indexOf(norm(a.join('')))}));
 }
 let matches=[];for(const cols of columnsByType){
 const S=new Set([keySet(cols)]);for(const m of S)for(const perm of gens){let a=0;for(let k=0;k<dP.length;k++)if((m>>k)&1)a|=1<<perm[k];S.add(a)}
 for(const m of S)OK(minimal.delete(m),"not unique minimal kernel");matches.push(S.size)
 }
 OK(minimal.size===0,"unclassified kernel");console.log("minimal kernel orbits",s,matches.join(","));
}
const kernel=S=>{const d=S.length,V=all(d),m=S[0].length;let B=[],U=new Set(["0".repeat(d)]);for(const z of V){
 if(!S[0].split("").every((_,j)=>dot(z,S.map(x=>x[j]).join(""))===0)||U.has(z))continue;
 B.push(z);U=span(B,d)
}return S.map((_,j)=>B.map(x=>x[j]).join(""))};
classify(1,[[ "1" ]]);classify(2,[kernel(line("10","01"))]);classify(3,[kernel(x6),kernel(x7)]);
