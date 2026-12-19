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
function inf(s,I){return s.split(";").map(t=>t.split(",").filter(Boolean).map(Number).map(B=>I.reduce((a,k,j)=>a|((B>>j&1)<<k),0)));}
function unify(A,B){let c=[...A,...B];for(let i=0;i<c.length;i++){for(let j=i+1;j<c.length;j++)if(c[i]&c[j]){c[i]|=c[j];c.splice(j,1);i=-1;break;}}return c.sort((a,b)=>a-b)}
function pairJoin(A,B,inter,cb){let restrict=C=>C.map(b=>b&inter).filter(Boolean).sort((a,b)=>a-b).join(","),F=A.map(restrict),H=B.map(restrict),pp=[];
function hunt(k,mask){if(k===6)return !!cb(pp.slice());for(let r=0;r<6;r++)if(!(mask>>r&1)&&F[k]===H[r]){pp[k]=unify(A[k],B[r]);if(hunt(k+1,mask|1<<r))return true;}return false;}return hunt(0,0);}
function testTuple(p,g){let M=0n;for(let c of p){let S=c.reduce((v,b)=>v|b,0);if(c.some(v=>!g.cl[v]))return false;
for(let j=0;j<g.n;j++)if((S>>j&1)&&!g.at[j].some(m=>c.includes(m&S)))return false;
g.r.forEach(([j,m],k)=>{if((S>>j&1)&&c.includes(m&S))M|=1n<<BigInt(k);});}return M===g.full;}
function listStars(sh){let z=admissible(sh,false);return z.map(t=>({...t,L:[...t.S].map(s=>inf(s,t.I))}));}
function overlaps(t,u){return t.I.reduce((a,j)=>(u.I.includes(j)?a|1<<j:a),0);}
function extendG(shape,p,cb,maxC=5,minC=0){
 let key=JSON.stringify(shape);let g=cacheG.get(key);if(!g){g=gpatch(shape);g.L=new Map;cacheG.set(key,g);}let i=g.n-1,b=1<<i;function choices(C){let idx=C.join();if(g.L.has(idx))return g.L.get(idx);let ret=[C,[...C,b],...C.flatMap((v,j)=>g.cl[v|b]?[C.map((a,k)=>k===j?a|b:a)]:[])].flatMap((c,u)=>{
 let S=c.reduce((a,b)=>a|b,0);
 for(let j=0;j<g.n;j++)if((S>>j&1)&&!g.at[j].some(m=>c.includes(m&S)))return [];
 let cover=0n;g.r.forEach(([j,m],k)=>{if((S>>j&1)&&c.includes(m&S))cover|=1n<<BigInt(k);});return [{c,cover,inc:!!u}];});g.L.set(idx,ret);return ret;}
 let L=p.map((C,j)=>[choices(C),j]).sort((a,b)=>a[0].length-b[0].length),upper=Array(7).fill(0n);
 for(let j=5;j>=0;j--)upper[j]=upper[j+1]|L[j][0].reduce((a,t)=>a|t.cover,0n);
 let tmp=[];function rec(t,m,n){if(n>maxC||n+6-t<minC||(m|upper[t])!==g.full)return false;if(t===6)return !!cb(tmp.slice());let [l,j]=L[t];for(let z of l){tmp[j]=z.c;if(rec(t+1,m|z.cover,n+z.inc))return true;}return false;}
 return rec(0,0n,0);}
let cacheG=new Map;
function assertJoin(sh,A,B){
 for(let i of A)if(!B.includes(i))for(let j of B)if(!A.includes(j))
  if(qnorm(subs(sh[i],sh[j]))<=1)throw Error("optional fusion not excluded");}
function hexBridge(){
 let P=[[-1,0],[0,0],[1,0],[2,0],[-1,1],[0,-1],[1,1],[2,-1]],ord=P.map((_,i)=>i);
 let z=listStars(P),g=gpatch(P),t=z[1],u=z[2],F=new Set;assertJoin(P,t.I,u.I);
 for(let a of t.L)for(let b of u.L)pairJoin(a,b,overlaps(t,u),p=>{
   if(testTuple(p,g)&&z.every(w=>w.S.has(proj(p,w.I))))F.add(proj(p,ord));
   return false;});
 let ms=[...F].map(s=>inf(s,ord)),A=[0,1],B=[1,-1];
 let one=ms.filter(p=>extendG([...P,A],p,()=>true,4));
 let two=one.filter(p=>extendG([...P,A],p,c=>extendG([...P,A,B],c,()=>true,4),4));
 return [t.S.size,u.S.size,ms.length,one.length,two.length];}
function extendedTip(){
 let P=[[0,0],[1,0],[2,0],[0,1],[1,1],[0,2]],ord=P.map((_,i)=>i);
 let z=listStars(P),g=gpatch(P),t=z[1],u=z[3],F=new Set;assertJoin(P,t.I,u.I);
 for(let a of t.L)for(let b of u.L)pairJoin(a,b,overlaps(t,u),p=>{
   if(testTuple(p,g)&&z.every(w=>w.S.has(proj(p,w.I))))F.add(proj(p,ord));return false;});
 let sh=[...P,[-1,0],[0,-1]],w=listStars(sh)[0],g2=gpatch(sh),A=[-1,1],B=[1,-1];
 assertJoin(sh,ord,w.I);let joint=new Set,ord8=sh.map((_,i)=>i);
 for(let f of F)for(let q of w.L)pairJoin(inf(f,ord),q,overlaps({I:ord},w),d=>{
   if(testTuple(d,g2))joint.add(proj(d,ord8));return false;});
 let ms=[...joint].map(s=>inf(s,ord8)),one=ms.filter(p=>extendG([...sh,A],p,()=>true,4));
 let two=one.filter(p=>extendG([...sh,A],p,e=>extendG([...sh,A,B],e,()=>true,4),4));
 return [t.S.size,u.S.size,F.size,w.S.size,ms.length,one.length,two.length];}
realstars();
let bridge=hexBridge(),tip=extendedTip(); console.log(JSON.stringify({bridge,tip}));
if(bridge.join()!=="72,72,7752,50,0"||tip.join()!=="287,287,134,862,1240,7,0")throw Error("replay");
