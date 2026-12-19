"use strict";
// Angles at the center are in steps of 20 degrees; probe rays are in steps of 5.
const mod=(x,n)=>(x%n+n)%n, circ=(a,b,n)=>Math.min(mod(a-b,n),mod(b-a,n));
function geom(X,Y){
 const a=[0,3,6+X,9+X+Y],N=32,unit=Array.from({length:5},()=>[]),lens=[],far=[];
 function add(i,j,b){unit[i].push([j,mod(b,18)]);unit[j].push([i,mod(b+9,18)]);}
 for(let j=0;j<4;j++)add(0,j+1,a[j]);
 for(let i=0;i<4;i++)for(let j=0;j<i;j++){let dd=mod(a[j]-a[i],18),u=Math.min(dd,18-dd);
  if(u===3)add(i+1,j+1,a[i]+(dd===3?6:-6));
  else{far.push([i+1,j+1]);if(u<6)lens.push([i+1,j+1]);}}
 let rows=[],at=[];
 for(let i=0;i<5;i++){let masks=new Set;for(let t=0;t<72;t++){let m=1<<i;
  for(let [j,b] of unit[i])if(circ(t,4*b,72)<18)m|=1<<j;masks.add(m);}
  at.push([...masks]);for(let m of masks)rows.push([i,m]);}
 let clique=Array.from({length:N},(_,B)=>far.every(([i,j])=>!(B>>i&1)||!(B>>j&1))),ps=[[[]]];
 for(let S=1;S<N;S++){ps[S]=[];for(let B=S;B;B=(B-1)&S)if((B&(S&-S))&&clique[B])for(let tail of ps[S^B])ps[S].push([B,...tail]);}
 const all=(1n<<BigInt(rows.length))-1n;
 let menus=ps.map((ls,S)=>ls.flatMap(p=>{for(let i=0;i<5;i++)if(S>>i&1){if(!at[i].some(m=>p.includes(m&S)))return [];}
   let cover=0n;rows.forEach(([i,m],r)=>{if((S>>i&1)&&p.includes(m&S))cover|=1n<<BigInt(r);});return [{p,cover}];}));
 return {menus,lens,all};}
function proj(p,I){return p.map(bs=>bs.map(B=>I.reduce((v,k,i)=>v|((B>>k&1)<<i),0)).filter(Boolean).sort((a,b)=>a-b).join(",")).sort().join(";");}
function star(X,Y,f){
 const g=geom(X,Y);
 function words(w,k){if(w.length<5){for(let h=0;h<=k;h++)words([...w,h],Math.max(k,h+1));return;}
  if(g.lens.some(([i,j])=>w[i]===w[j]))return;
  const by=Array.from({length:6},(_,c)=>({c,L:g.menus[w.reduce((v,h,i)=>h===c?v:v|1<<i,0)]})).sort((a,b)=>a.L.length-b.L.length);
  const up=Array(7).fill(0n),p=[];for(let t=5;t>=0;t--)up[t]=up[t+1]|by[t].L.reduce((v,z)=>v|z.cover,0n);
  function rec(t,m){if((m|up[t])!==g.all)return;if(t===6){f(p,w);return;}for(let z of by[t].L){p[by[t].c]=z.p;rec(t+1,m|z.cover);}}rec(0,0n);}
 words([0],1);}
function phase(q){return q%3===0?"="+q/3:"+"+Math.floor(q/3);}
function cyc(s,r){return s.split(";").map(c=>c.split(",").map(Number).filter(Boolean).map(b=>((b>>r)|(b<<(3-r)))&7).sort((a,b)=>a-b).join(",")).sort().join(";");}
let seen=new Set,sideFree=new Set,exceptionFree=new Set,all=new Set,rows=[];
for(let X=0;X<=6;X++)for(let Y=0;X+Y<=6;Y++){const Z=6-X-Y,k=[X,Y,Z].map(phase).join("/");
 if(seen.has(k))continue;seen.add(k);let S=new Set,count=0;
 star(X,Y,(p,w)=>{S.add(proj(p,[0,1,2]));count++;});
 let glued=X===0||Z===0,bow=X===3&&Y===0&&Z===3;
 for(let s of S){all.add(s);if(!glued)sideFree.add(s);if(!glued&&!bow)exceptionFree.add(s);}
 rows.push({X,Y,Z,count,profiles:S.size});}
const cyclic=S=>[...S].filter(s=>S.has(cyc(s,1))&&S.has(cyc(s,2)));
console.log(JSON.stringify({cells:rows,all:all.size,allCompatible:cyclic(all).length,
sideFree:sideFree.size,sideFreeCompatible:cyclic(sideFree).length,
exceptionFree:exceptionFree.size,exceptionFreeCompatible:cyclic(exceptionFree).length}));
if(seen.size!==19||cyclic(exceptionFree).length!==0)throw Error("check");
