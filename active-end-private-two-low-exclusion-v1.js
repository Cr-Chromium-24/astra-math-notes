// ES2022, no dependencies. Necessary signed rows for an endpoint-private edge with unconstrained Y robust graph with two low primaries.
"use strict";
const hues=[..."ahbcdk"], B=i=>1<<hues.indexOf(i), M=s=>[...s].reduce((q,i)=>q|B(i),0);
const pop=n=>hues.filter(h=>n&B(h)).length, subset=(n,m)=>!(n&~m);
const items=Array.from({length:63},(_,i)=>i+1).filter(n=>pop(n)<=3);
const txt=n=>hues.filter(h=>n&B(h)).join("");
const SY=M("ahbcd"), SX=M("ahbdk");
const YA=["ah","hb","bc"].map(M), YG=["dh","hc","ca","ab","bd","da","dc"].map(M);
const dis=(m,n)=>!(m&n), role=(L,h)=>L&B(h)?1:-1;
const fitGraph=(G,n)=>hues.every((h,i)=>hues.slice(i+1).every(j=>!subset(M(h+j),n)||G.includes(M(h+j))));
function search(d,adj){
 const queue=Array.from({length:d.length},(_,i)=>i);
 for(let k=0;k<queue.length;k++){
  const i=queue[k];if(!d[i].length)return false;
  for(const [j,f] of adj[i]){
    const a=d[j].filter(v=>d[i].some(u=>f(u,v)));if(!a.length)return false;
   if(a.length<d[j].length){d[j]=a;queue.push(j);}
  }
 }
 let i=-1;
 for(let j=0;j<d.length;j++)if(d[j].length>1&&(i<0||d[j].length<d[i].length))i=j;
 if(i<0)return true;
 return d[i].some(v=>{const u=d.slice();u[i]=[v];return search(u,adj);});
}

const U=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const ctr=[[0,0],[1,0],[0,1],[1,-1]];
const info=Array.from({length:48},(_,i)=>{
 const j=i%24,C=Math.floor(j/6),J=j%6,T=i<24?-1:1;
 const Q=ctr[C].map((a,k)=>a+U[J][k]);
 return {C,J,T,at:ctr.findIndex(x=>x[0]===Q[0]&&x[1]===Q[1])};
});
function proj(ray,rad,T){
 const d=(ray-rad+12)%12;
 return d===3?T:d===9?-T:d<3||d>9?1:-1;
}

const adj=Array.from({length:24},()=>[]);
function edge(i,j){adj[i].push([j,dis]);adj[j].push([i,dis]);}
for(let C=0;C<4;C++)for(let j=0;j<6;j++){
 edge(6*C+j,6*C+(j+1)%6);
 for(let R=C+1;R<4;R++)if(C!==2||R!==3)edge(6*C+j,6*R+j);
}

const SH=M("ahbd"), HBK=M("hbk"), BCK=M("bck");

const has=(L,h)=>Boolean(L&B(h)), opp=(L,m)=>pop(L&m)===1;
function* perms(s){if(!s.length){yield "";return;}for(const x of s)for(const u of perms(s.replace(x,"")))yield x+u;}
function roots(){
 const out=[];
 for(const q of perms("hbdk")){
  if(q[0]>q[3])continue;
  const z="a"+q,G=[...z].map((h,i)=>M(h+z[(i+1)%5]));
  const allPairs=items.filter(m=>pop(m)===2&&subset(m,SX)&&!G.includes(m));
  for(const iso of "ahbdk"){
   const H=allPairs.filter(m=>!(m&B(iso)));
   for(let r=1;r<63;r++){
    if(!subset(r,SH)||r===SH)continue;
    const C=G.filter(e=>subset(e,SH)&&opp(r,e));
    if(C.length!==1||![M("ah"),M("hb")].includes(C[0]))continue;
    for(const s of [-1,1])out.push({G,H,iso,r,s,Q:C[0]});
   }
  }
 }
 return out;
}
function low(root,L,lower){
 const {H,Q,s}=root;
 if(L===HBK&&[M("hk"),M("bk")].some(q=>!H.includes(q))||L===BCK&&!H.includes(M("bk")))return [];
 const S=L&SX, sig=[];
 for(let r=1;r<63;r++){
  if(!subset(r,S)||r===S)continue;
  if(hues.some(h=>has(S&Q,h)&&role(r,h)!==(lower?-s:s)))continue;
  sig.push({L,tau:r});
 }
 return sig;
}
function directions(data){
 const {root,P,V}=data,{r,s,Q}=root;
 const out=ctr.map(()=>Object.fromEntries(hues.map(i=>[i,new Set()])));
 const put=(C,w,angle)=>{if(w)for(const h of w)out[C][h].add(angle);};
 put(1,txt(Q),s===1?3:9);
 
 return {out,put};
}
function rlims(data,t,rays){
 const {root,P,V}=data,{G,H,iso,r,s,Q}=root;
 const miss=63^P.L;
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&B("k")||pop(m)===3||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&B("c")||pop(m)===3||H.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&miss)),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 const sharedP=P.L&SX;
 keep(0,m=>subset(m,SX)&&fitGraph(G,m)&&(t===s?m===Q:(m&B("k"))||YA.includes(m)&&subset(m&Q,B(iso))));
 keep(9,m=>subset(m,SY)&&fitGraph(YG,m));
 keep(1,m=>subset(m,P.L)&&hues.every(h=>!has(m&sharedP,h)||role(P.tau,h)===-t));
 keep(8,m=>subset(m,P.L));
 keep(16,m=>subset(m,SY)&&fitGraph(YG,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===t));
 keep(17,m=>subset(m,SX)&&fitGraph(G,m));
 {
  keep(5,m=>subset(m,V.L)&&hues.every(h=>!has(m&V.L&SX,h)||role(V.tau,h)===t));
  keep(10,m=>subset(m,V.L));
  {
   d.push(...Array.from({length:6},()=>items.filter(m=>m&(63^V.L))));
   keep(20,m=>subset(m,SY)&&fitGraph(YG,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===-t));
   keep(19,m=>subset(m,SX)&&fitGraph(G,m));
  }
 }
 for(let i=0;i<d.length;i++){
  const c=Math.floor(i/6),n=i%6;
  keep(i,m=>hues.every(h=>!has(m,h)||[...rays[c][h]].every(q=>proj(q,n*2,t)===proj([...rays[c][h]][0],n*2,t))));
 }
 return d;
}
function propagate(data){
 const local=adj.map(row=>row.slice());
 [SY,SX,data.P.L,data.V.L].forEach((L,C)=>{
   if(pop(L)<5)return;
   for(let j=0;j<3;j++){
    const i=6*C+j,f=(m,n)=>pop((m|n)&L)<=pop(L)-2;
    local[i].push([i+3,f]);local[i+3].push([i,f]);
   }
 });
 const d0=directions(data);if(!d0)return {failure:"impossible-pure-sector"};
 const {out:rays,put}=d0;
 const D=[...rlims(data,-1,rays),...rlims(data,1,rays)];
 const count=()=>D.reduce((s,d)=>s+d.length,0), runs=[];
 let again=true;
 while(again){
  again=false;const first=count();
  if(!D.every(x=>x.length))return {failure:"initial-domain",missing:D.map((v,i)=>v.length?-1:i).filter(i=>i>=0),runs};
  for(let j=0;j<48;j++){
   const {T,J,at:C}=info[j];if(C<0)continue;
   const forced=D[j].reduce((m,n)=>m&n,63), bearing=(2*J+3*T+12)%12;
   for(const h of hues)if((forced&B(h))&&!rays[C][h].has(bearing)){put(C,h,bearing);again=true;}
  }

  for(let j=0;j<48;j++){
   const {C,T,J}=info[j], old=D[j];
   
   const sign=h=>[...rays[C][h]].map(x=>proj(x,2*J,T));
   const own=[SY,SX,data.P.L,data.V.L][C];
   D[j]=old.filter(m=>{
    const actual=hues.filter(h=>has(m,h)).map(sign);
    if(!actual.every(q=>q.every(y=>y===q[0])))return false;
    if(pop(m)===2&&subset(m,own)&&actual.every(q=>q.length&&q[0]===actual[0][0]))return false;
    return true;
   });
   if(!D[j].length)return {failure:"true-direction:"+j,runs};
   if(D[j].length!==old.length)again=true;
  }

  for(let j=0;j<48;j++){
   const offset=j<24?0:24, old=D[j];
   D[j]=old.filter(m=>{const d=D.slice(offset,offset+24);d[j%24]=[m];return search(d,local);});
   if(!D[j].length)return {failure:"same-phase:"+j,runs};
   if(D[j].length!==old.length)again=true;
  }
  runs.push([first,count()]);
 }
 return {runs,D:D.map(w=>w.map(txt)),rays:rays.map(w=>Object.fromEntries(hues.map(h=>[h,[...w[h]]])))};
}


const av=[HBK,BCK],out=[],stats={};
for(const root of roots())for(const l of av)for(const n of av){
 if(l===HBK&&n===HBK)continue;
 const key=[txt(l),txt(n)].sort().join("/");
 const q=stats[key]??=[0,0,0];
 for(const P of low(root,l,false))for(const V of low(root,n,true)){
  const data={root,P,V},t=directions(data);if(!t)continue;
  q[0]++;
  if(![-1,1].every(s=>search(rlims(data,s,t.out),adj)))continue;
  q[1]++;
  const z=propagate(data);if(z.failure)continue;
  q[2]++;
  out.push({data,z});
 }
}


console.log(JSON.stringify(stats));
const thin=out.map(({data,z})=>({
 cut:txt(data.root.Q), s:data.root.s, P:txt(data.P.L), V:txt(data.V.L),
 x2:[z.D[8],z.D[32]], x4:[z.D[10],z.D[34]]
}));
console.log(JSON.stringify(thin));
if(JSON.stringify(stats["bck/hbk"])!=="[128,0,0]"||
   JSON.stringify(stats["bck/bck"])!=="[144,32,8]"||
   !thin.every(x=>x.cut==="hb"&&x.P==="bck"&&x.V==="bck"&&
      [...x.x2,...x.x4].every(dom=>dom.length&&dom.every(m=>m.includes("c")))))throw new Error("unexpected c-private two-low output");
