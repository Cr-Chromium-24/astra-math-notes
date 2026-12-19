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

const vec=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]], Vkey=(x,y)=>x+","+y;
const near=(p,q)=>vec.findIndex(([a,b])=>p[0]+a===q[0]&&p[1]+b===q[1]);
let kstars=new Map;
function realstars(){for(let X=0;X<=6;X++)for(let Y=0;X+Y<=6;Y++){let Z=6-X-Y,key=[X,Y,Z].map(phase).join("/");
 if(kstars.has(key))continue;let ang=[0,3,6+X,9+X+Y],mp=new Map;
 star(X,Y,(p,w)=>{let sub=[0,...ang.flatMap((j,r)=>j%3===0?[r+1]:[])];let s=proj(p,sub);mp.set(s,s.split(";").map(g=>g.split(",").filter(Boolean).map(Number)));});
 kstars.set(key,{ang:ang.filter(t=>t%3===0).map(t=>t/3),P:[...mp.values()]});}}
function admissible(shape,saturated){
 const allows=[];
 for(let i=0;i<shape.length;i++){
  let around=new Map;shape.forEach((q,j)=>{let t=near(shape[i],q);if(t>=0)around.set(t,j);});
  let dirs=[...around.keys()].sort((a,b)=>a-b),I=[i,...dirs.map(t=>around.get(t))],S=new Set;
  let ta=dirs.find(t=>around.has((t+1)%6));if(ta===undefined||dirs.length>4){allows.push({I,S});continue;}
  for(let st of kstars.values()){let ang=st.ang.map(t=>(t+ta)%6);if(dirs.some(t=>!ang.includes(t)))continue;
   if(saturated && ang.some(t=>ang.includes((t+1)%6)&&!(around.has(t)&&around.has((t+1)%6))))continue;
   let order=[0,...dirs.map(t=>ang.indexOf(t)+1)];for(let p of st.P)S.add(proj(p,order));}
  allows.push({I,S});
 }return allows;}

const qnorm=([x,y])=>x*x+x*y+y*y,subs=(p,q)=>p.map((x,i)=>x-q[i]),vax=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
function gpatch(sh){let n=sh.length,at=[],r=[],N=1<<n;
 let q=(i,j)=>qnorm(subs(sh[j],sh[i])),cl=Array.from({length:N},(_,b)=>sh.every((p,i)=>sh.every((z,j)=>!(b>>i&1)||!(b>>j&1)||q(i,j)<=1)));
 for(let i=0;i<n;i++){let dirs=sh.map((p,j)=>vax.findIndex(z=>z.every((x,k)=>x===p[k]-sh[i][k]))),M=new Set;
 for(let t=0;t<24;t++){let m=1<<i;dirs.forEach((d,j)=>{if(d<0)return;let diff=Math.abs(t-4*d);if(Math.min(diff,24-diff)<6)m|=1<<j;});M.add(m);}
 at.push([...M]);for(let m of M)r.push([i,m]);}return {cl,at,r,n,full:(1n<<BigInt(r.length))-1n};}
function choose(g,p,cb,onlyOne=false){const i=g.n-1,b=1<<i;
 let L=p.map(bs=>[bs,[...bs,b],...bs.flatMap((v,j)=>g.cl[v|b]?[bs.map((a,k)=>k===j?a|b:a)]:[])].flatMap(c=>{
 let S=c.reduce((a,b)=>a|b,0);
 for(let j=0;j<g.n;j++)if((S>>j&1)&&!g.at[j].some(m=>c.includes(m&S)))return [];
 let cover=0n;g.r.forEach(([j,m],k)=>{if((S>>j&1)&&c.includes(m&S))cover|=1n<<BigInt(k);});return [{c,cover}];}));let upper=Array(7).fill(0n);
 for(let j=5;j>=0;j--)upper[j]=upper[j+1]|L[j].reduce((a,t)=>a|t.cover,0n);
 let tmp=[];function rec(t,m){if((m|upper[t])!==g.full)return false;if(t===6){if(tmp.every(C=>C.some(v=>v&b)))return false;return cb(tmp.slice());}
 for(let z of L[t]){tmp[t]=z.c;if(rec(t+1,m|z.cover)&&onlyOne)return true;}return false;}
 return rec(0,0n);}
function satellites(shape){let U=new Map;for(let [x,y] of shape)for(let [a,b] of vax){let p=[x+a,y+b];if(!shape.some(q=>q[0]===p[0]&&q[1]===p[1]))U.set(p.join(','),p);}return [...U.values()];}

function run(label,shape,probeSets){
 let a=admissible(shape,true),b=admissible(shape,false);
 for(let i=3;i<a.length;i++)a[i]=b[i];
 let order=a[0].I;if(order.length!==shape.length)throw Error("incomplete star");
 let menus=[...a[0].S].map(s=>s.split(";").map(t=>t.split(",").filter(Boolean).map(Number).map(B=>shape.reduce((v,p,i)=>v|((B>>order.indexOf(i)&1)<<i),0))))
 .filter(p=>a.every(z=>z.S.has(proj(p,z.I))));
 let counts=[menus.length];
 for(let pair of probeSets){let [A,B]=pair,G=gpatch([...shape,A]),F=gpatch([...shape,A,B]);
  const k=(p,i)=>p.filter(C=>C.some(z=>z>>i&1)).length,n=shape.length;
  menus=menus.filter(p=>choose(G,p,c=>k(c,n)<=4&&choose(F,c,d=>k(d,n+1)<=4,true),true));counts.push(menus.length);}
 return counts;}
realstars();
const diamond=run("diamond",[[0,0],[1,0],[0,1],[1,-1]],[[[-1,1],[1,1]],[[0,-1],[2,-1]]]);
const bow=run("bow",[[0,0],[1,0],[0,1],[-1,0],[0,-1]],[[[-1,1],[1,-1]]]);
console.log(JSON.stringify({diamond,bow}));
if(diamond.join()!=="4,2,0"||bow.join()!=="75,0")throw Error("leaf check");
