// ES2022, no dependencies. Necessary four-rim signed rows for a-private, both primaries low.
"use strict";
const hues=[..."ahbcdk"], B=i=>1<<hues.indexOf(i), M=s=>[...s].reduce((q,i)=>q|B(i),0);
const pop=n=>hues.filter(h=>n&B(h)).length, subset=(n,m)=>!(n&~m);
const items=Array.from({length:63},(_,i)=>i+1).filter(n=>pop(n)<=3);
const txt=n=>hues.filter(h=>n&B(h)).join("");
const SY=M("ahbcd"), SX=M("hbcdk"), a=B("a"), k=B("k");
const YA=["ah","hb","bc"].map(M), YG=["dh","hc","ca","ab","bd","da"].map(M);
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

// Bearings in units of 30 degrees. For a perpendicular, use the signed offset.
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

const shared="hbcd", sharedM=M(shared), XX="hbcdk";
const allp=[];
function perms(s){if(!s.length)return [""];return [...s].flatMap(i=>perms(s.replace(i,"")).map(t=>i+t));}
for(const q of perms("bcdk")){
 if(q[0]>q[3])continue;const u="h"+q, G=[...u].map((h,i)=>M(h+u[(i+1)%5]));
 for(const iso of XX){const H=[...XX].flatMap((h,i)=>[...XX.slice(i+1)].filter(k=>h!==iso&&k!==iso).map(k=>M(h+k))).filter(e=>!G.includes(e));allp.push({G,H,iso});}
}
const opp= (m,p)=>pop(m&p)===1;

const AHK=M("ahk"), HBK=M("hbk"), HK=M("hk"), BK=M("bk");
const pureY=({r,ls})=>{
 const arr=Object.fromEntries(hues.map(i=>[i,[]]));
 for(let j=0;j<2;j++)if(ls[j]===AHK){
  const t=role(r,"c"), bb=role(r,"b"), dd=role(r,"d");
  const bearing=j?(t===1?1:7):(t===1?11:5);
  arr.c.push(bearing);
  if(bb===t&&dd===t)return null;
  if(bb===t)arr.d.push((bearing+6)%12);
  if(dd===t)arr.b.push((bearing+6)%12);
 }
 return arr;
};
function mk(data,s){
 const {H,iso,Q,ls,T}=data, rays=pureY(data);
 if(!rays)return null;
 const xPhi=data.s;
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&k||pop(m)===3||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&a||pop(m)===3||H.includes(m))),
  ...ls.flatMap(L=>Array.from({length:6},()=>items.filter(m=>m&(63^L)))),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 keep(0,m=>subset(m,SX)&&(s===xPhi?m===Q:(m&k)||YA.includes(m)&&txt(m).split("").every(h=>!(Q&B(h))||h===iso)));
 keep(9,m=>subset(m,SY)&&fitGraph(YG,m));
 for(let j=0;j<6;j++)keep(j,m=>hues.every(h=>!(m&B(h))||rays[h].every(u=>proj(u,2*j,s)===proj(rays[h][0],2*j,s))));

 for(let j=0;j<2;j++){
  const L=ls[j], t=T[j], yslot=j?5:1,xslot=j?4:2;
  const yd=j?s:-s;
  keep(yslot,m=>subset(m,L)&&[...XX].every(h=>!(m&B(h))||role(t,h)===yd));
  keep(6+xslot,m=>subset(m,L));
 }
 return d;
}


const two={profiles:0,roles:0,pairs:0,negative:0,positive:0,both:0};
for(const {G,H,iso} of allp)for(let r=1;r<63;r++){
 if(!subset(r,sharedM)||r===sharedM)continue;
 const E=G.filter(g=>subset(g,sharedM)&&opp(r,g)); if(E.length!==1||![M("hb"),M("bc")].includes(E[0]))continue;
 const Q=E[0];
 if(["hc","hd"].map(M).some(g=>opp(r,g)&&!H.includes(g)))continue;
 two.profiles++;
 for(const ls of [[AHK,AHK],[AHK,HBK],[HBK,AHK]]){
  if(!H.includes(HK)||ls.includes(HBK)&&!H.includes(BK))continue;
  for(const s of [-1,1]){
   const data={G,H,iso,r,Q,ls,s};
   const rays=pureY(data);if(!rays)continue;
   const Ts=ls.map((L,j)=>Array.from({length:63},(_,i)=>i+1).filter(t=>{
     const sharedWithX=L&SX;
     if(!subset(t,sharedWithX)||t===sharedWithX)return false;
     return hues.every(h=>!(sharedWithX&B(h))||!(Q&B(h))||role(t,h)===(j?-s:s));
   }));
   two.roles++;
   for(const T of Ts[0])for(const W of Ts[1]){
    data.T=[T,W];two.pairs++;
    const left=mk(data,-1),right=mk(data,1);
    const N=left&&search(left,adj), P=right&&search(right,adj);
    if(N)two.negative++;
    if(P)two.positive++;
    if(N&&P)two.both++;
   }
  }
 }
}
console.log(JSON.stringify(two));
if(two.profiles!==82||two.roles!==84||two.pairs!==184||two.negative!==52||two.positive!==52||two.both!==0)throw new Error("unexpected necessary menu counts");
