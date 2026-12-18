// Dependency-free ES2022 replay. Directions are in 30-degree units.
const activeWords=["ah","hd","db","bc","ca"], privateY="d";
"use strict";
const hues=[..."ahbcdk"], B=i=>1<<hues.indexOf(i), M=s=>[...s].reduce((q,i)=>q|B(i),0);
const pop=n=>hues.filter(h=>n&B(h)).length, subset=(n,m)=>!(n&~m);
const items=Array.from({length:63},(_,i)=>i+1).filter(n=>pop(n)<=3);
const txt=n=>hues.filter(h=>n&B(h)).join("");
const SY=M("ahbcd"), SX=63^B(privateY);
const YA=activeWords.map(M), YG=items.filter(m=>pop(m)===2&&subset(m,SY)&&!YA.includes(m));
const dis=(m,n)=>!(m&n), role=(L,h)=>L&B(h)?1:-1;
const fitGraph=(G,n)=>hues.every((h,i)=>hues.slice(i+1).every(j=>!subset(M(h+j),n)||G.includes(M(h+j))));
function search(d,adj){
 const queue=Array.from({length:d.length},(_,i)=>i);
 for(let k=0;k<queue.length;k++){
  const i=queue[k];if(!d[i].length)return false;
  for(const [j,f] of adj[i]){
   if(j>=d.length)continue;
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

const SH=SY&SX, py=B(privateY), pk=B("k");

const neigh=YA.filter(m=>m&py).map(m=>m^py);
const lowPal=YA.filter(m=>!(m&py)).map(m=>({L:m|pk,need:hues.filter(h=>m&B(h)).map(h=>B(h)|pk),own:"X",pair:m}));
if(neigh.length===2)lowPal.push({L:neigh[0]|neigh[1]|py,need:[neigh[0]|neigh[1]],own:"Y"});
for(const b of neigh)lowPal.push({L:b|py|pk,need:[b|pk],own:"B"});

const has=(L,h)=>Boolean(L&B(h)), opp=(L,m)=>pop(L&m)===1, phase=j=>j?1:-1;
function* perms(s){if(!s.length){yield "";return;}for(const x of s)for(const u of perms(s.replace(x,"")))yield x+u;}
function roots(){
 const out=[];
 const xs=txt(SX);
 for(const q of perms(xs.slice(1))){
  if(q[0]>q[3])continue;
  const z=xs[0]+q,G=[...z].map((h,i)=>M(h+z[(i+1)%5]));
  const allPairs=items.filter(m=>pop(m)===2&&subset(m,SX)&&!G.includes(m));
  for(const iso of xs){
   const H=allPairs.filter(m=>!(m&B(iso)));
   for(let r=1;r<63;r++){
    if(!subset(r,SH)||r===SH)continue;
    const C=G.filter(e=>subset(e,SH)&&opp(r,e));

    if(C.length<1||C.length>2||C.some(x=>!YA.includes(x))||C.length===2&&(C[0]&C[1]))continue;

    const A=YG.filter(e=>subset(e,SH)&&opp(r,e));
    if(A.length<1||A.length>2||A.some(e=>!H.includes(e))||A.length===2&&(A[0]&A[1]))continue;
    for(const base of [[C[0],C[1]??0],[C[1]??0,C[0]]])
     for(const ybase of [[A[0],A[1]??0],[A[1]??0,A[0]]])
      if(base.every((q,j)=>hues.every(h=>!has(q&ybase[1-j],h)||role(r,h)===1))&&
         base.every((q,j)=>hues.every(h=>!has(q&ybase[j],h)||role(r,h)===-1)))
       out.push({G,H,iso,r,base,ybase});
   }
  }
 }
 return out;
}
function low(root,L,lower){
 const {H,base}=root;
 if(!lowPal.find(w=>w.L===L)?.need.every(q=>H.includes(q)))return [];
 const S=L&SX, sig=[];
 for(let r=1;r<63;r++){
  if(!subset(r,S)||r===S)continue;
  if(base.some((q,j)=>hues.some(h=>has(S&q,h)&&role(r,h)!==(lower?-phase(j):phase(j)))))continue;

  if(root.G.some(e=>subset(e,S)&&opp(r,e)))continue;
  const R=L&SY;
  for(let sigma=1;sigma<63;sigma++){
   if(!subset(sigma,R)||sigma===R||YG.some(e=>subset(e,R)&&opp(sigma,e)))continue;
   if(root.ybase.some((q,j)=>hues.some(h=>has(q&R,h)&&role(sigma,h)!==(lower?phase(j):-phase(j)))))continue;
   sig.push({L,tau:r,sigma});
  }
 }
 return sig;
}
function directions(data){
 const out=ctr.map(()=>Object.fromEntries(hues.map(h=>[h,new Set()])));
 const put=(C,w,angle)=>{for(const h of w)out[C][h].add(angle);};
 for(const [j,q] of data.root.base.entries())put(1,txt(q),j?3:9);
 for(const [j,q] of data.root.ybase.entries())put(0,txt(q),j?9:3);
 return {out,put};
}
function rlims(data,t,rays){
 const {root,P,V}=data,{G,H,iso,r,base,ybase}=root;
 const miss=63^P.L;
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&B("k")||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&py||pop(m)===3||H.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&miss)),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 const sharedP=P.L&SX, j=t===1?1:0;
 keep(0,m=>subset(m,SX)&&fitGraph(G,m)&&(base[j]?m===base[j]:(m&B("k"))||YA.includes(m)&&subset(m&base[1-j],B(iso))));

 keep(9,m=>subset(m,SY)&&fitGraph(YG,m)&&
   (ybase[j]?m===ybase[j]:(m&py)||H.includes(m)&&!(m&ybase[1-j]))&&
   base.every((q,i)=>hues.every(h=>!has(m&q,h)||role(r,h)===-phase(i)*t)));
 keep(0,m=>ybase.every((q,i)=>hues.every(h=>!has(m&q,h)||role(r,h)===-phase(i)*t)));
 keep(1,m=>subset(m,P.L)&&hues.every(h=>!has(m&sharedP,h)||role(P.tau,h)===-t));
 keep(8,m=>subset(m,P.L));

 keep(16,m=>subset(m,SY)&&fitGraph(YG,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===t));
 keep(8,m=>hues.every(h=>!has(m&P.L&SY,h)||role(P.sigma,h)===t));
 keep(17,m=>subset(m,SX)&&fitGraph(G,m));
 keep(5,m=>subset(m,V.L)&&hues.every(h=>!has(m&V.L&SX,h)||role(V.tau,h)===t));
 keep(10,m=>subset(m,V.L)&&hues.every(h=>!has(m&V.L&SY,h)||role(V.sigma,h)===-t));
 d.push(...Array.from({length:6},()=>items.filter(m=>m&(63^V.L))));
 keep(20,m=>subset(m,SY)&&fitGraph(YG,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===-t));
 keep(19,m=>subset(m,SX)&&fitGraph(G,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===t));

 for(let i=0;i<d.length;i++){
  const c=Math.floor(i/6),n=i%6;
  keep(i,m=>hues.every(h=>!has(m,h)||[...rays[c][h]].every(q=>proj(q,n*2,t)===proj([...rays[c][h]][0],n*2,t))));
 }
 return d;
}
const Qs=info.map(({C,J})=>ctr[C].map((v,k)=>v+U[J][k]));
const qdiff=(a,b)=>a.map((v,j)=>v-b[j]);
const dt=(a,b)=>2*a[0]*b[0]+a[0]*b[1]+a[1]*b[0]+2*a[1]*b[1];
// Sign of |spoke(t)-fixed|^2-1, exact for a unit limiting separation.
const nearS=(i,Q)=>{
 const {C,J,T}=info[i], q=Qs[i], r=qdiff(q,Q);
 if(dt(r,r)!==2)throw Error("not unit");
 const l=dt(r,U[(J+1)%6])-dt(r,U[(J+5)%6]);
 return l!==0 ? Math.sign(l)*T : Math.sign(2-dt(r,U[J]));
};
const qnear=Qs.map((q,i)=>Qs.map((z,j)=>({j,d:qdiff(q,z)})).filter(({d})=>dt(d,d)===2).map(({j})=>({j,k:nearS(i,Qs[j])*nearS(j,q)})));
function optionalPure(data,j,m,rays){
 const {C,J,T}=info[j];
 if(C>1||pop(m)!==2||!(C===0?YA:data.root.H).includes(m))return true;
 const G=C===0?YG:data.root.G, L=C===0?SY:SX, E=G.filter(q=>!(q&m)), s=(L&~m)&~E.reduce((a,b)=>a|b,0);
 if(pop(s)!==1)throw Error("exact C5 deletion");
 const h=txt(s);
 const {root,P,V}=data;
 const fix=(u)=> (C===0?[[1,0,root.r,SH],[2,2,P.sigma,P.L&SY],[3,10,V.sigma,V.L&SY]]:[[0,6,root.r,SH],[2,4,P.tau,P.L&SX],[3,8,V.tau,V.L&SX]])
 .filter(z=>z[3]&B(u));
 const active=C===0?YA:root.H;
 const strict=h=> C===0||root.iso!==h;
 function possibly(h,a,actual){
  if(strict(h)&&rays[C][h].has((a+6)%12))return false;
  for(const e of active)if(e&B(h)){
   const other=txt(e^B(h));
   if(rays[C][other].has(a))return false;
  }
  return fix(h).every(([d,f,mask])=>{
   // Shared opposite parent is a true source; low primary only when a ray there
   // is strictly off the unit circle of the center being studied.
   if(!actual&&d>=2&&![...rays[d][h]].some(q=>(q-f+12)%6!==3))return true;
   return proj(a,f,-T)===role(mask,h);
  });
 }
 return [3,9].map(q=>(2*J+q)%12).some(a=>
   possibly(h,a,true)&&[...txt(E[0])].some(u=>possibly(u,(a+6)%12,false)));


}
function propagate(data,usePure){
 const local=adj.map(row=>row.slice());
 [SY,SX,data.P.L,data.V.L].forEach((L,C)=>{
   if(pop(L)<5)return;
   for(let j=0;j<3;j++){
    const i=6*C+j,f=(m,n)=>pop((m|n)&L)<=pop(L)-2;
    local[i].push([i+3,f]);local[i+3].push([i,f]);
   }
 });
 const {out:rays,put}=directions(data);
 const D=[...rlims(data,-1,rays),...rlims(data,1,rays)];
 const count=()=>D.reduce((s,d)=>s+d.length,0), runs=[];
 let again=true;
 while(again){
  again=false;const first=count();
  if(!D.every(x=>x.length))return {failure:"initial-domain",missing:D.map((v,i)=>v.length?-1:i).filter(i=>i>=0),runs};
  for(let j=0;j<48;j++){
   const {at:C,T,J}=info[j];
   if(C<0)continue;
   const forced=D[j].reduce((m,n)=>m&n,63), bearing=(2*J+3*T+12)%12;
   for(const h of hues)if((forced&B(h))&&!rays[C][h].has(bearing)){put(C,h,bearing);again=true;}
  }
  
  const F=D.map(w=>w.reduce((m,n)=>m&n,63));
  // A whole signed branch through each compulsory letter, even at exterior coordinates.
  if(usePure)for(let i=0;i<48;i++){
   const taboo=qnear[i].reduce((m,{j,k})=> m|(k<0?F[j]:0),0);
   const old=D[i];
   D[i]=old.filter(v=>!(v&taboo));
   if(!D[i].length)return {failure:"global-arcs:"+i,runs};
   if(D[i].length!==old.length)again=true;
  }
  for(let j=0;j<48;j++){
   const {C,T,J}=info[j], old=D[j];
   
   const sign=h=>[...rays[C][h]].map(x=>proj(x,2*J,T));
   const own=[SY,SX,data.P.L,data.V.L][C];
   D[j]=old.filter(m=>{
    if(usePure&&!optionalPure(data,j,m,rays))return false;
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



const ownedSingles=[];
function assertOppositeOwned(data,z){
 const reflected=txt(data.P.L)!=="hbd";
 const nr=reflected?data.P:data.V;
 if(txt(nr.L)!=="bck"&&txt(nr.L)!=="ahk")throw Error("unexpected two singles");
 const reversal=txt(nr.L)==="ahk";
 const map=w=>reversal?txt(M([...w].map(x=>({a:"c",c:"a",b:"h",h:"b"}[x]??x)).join(""))):w;
 const rule=(C,J,T)=>{
   if(reflected){C=C<2?C:5-C;J=(6-J)%6;T=-T;}
   return z.D[(T===1?24:0)+6*C+J].map(map);
 };
 const G=data.root.G.map(n=>map(txt(n))).sort().join("/");
 const H=data.root.H.map(n=>map(txt(n))).sort().join("/");
 if(G!=="ab/ak/bc/hc/hk"||H!=="bk/ck/hb")throw Error("unexpected strict graph");
 const fields=[
  [0,0,-1,"bc"],[0,0,1,"k"],[0,1,-1,"d"],[0,1,1,"d"],
  [0,5,1,"bc"],[1,4,-1,"ck"],[1,4,1,"bk"],
  [3,1,-1,"a"],[3,1,1,"h"],[1,0,-1,"d"],[1,0,1,"ahb"],
  [3,0,-1,"h"],[3,0,1,"d"],[1,1,1,"ck"],
 ];
 for(const [C,J,T,w] of fields)if(!rule(C,J,T).every(m=>[...w].every(h=>m.includes(h))))
  throw Error("required field missing "+JSON.stringify({C,J,T,w,D:rule(C,J,T),reflected,reversal}));
 ownedSingles.push({reflected,reversal,fields:fields.map(([C,J,T])=>rule(C,J,T))});
}

const twins=[];
function assertTwoDoubles(data,z){
 if(Boolean(data.root.base[0])===Boolean(data.root.base[1]))throw Error('expected exactly one actual X-origin cut');
 const reflected=data.root.base[0]===0;
 const reversal=txt(data.root.r)==="a";
 const map=w=>reversal?txt(M([...w].map(x=>({a:"c",c:"a",b:"h",h:"b"}[x]??x)).join(""))):w;
 const rule=(C,J,T)=>{
   if(reflected){C=C<2?C:5-C;J=(6-J)%6;T=-T;}
   return z.D[(T===1?24:0)+6*C+J].map(map);
 };
 const P=map(txt((reflected?data.V:data.P).L));
 const V=map(txt((reflected?data.P:data.V).L));
 if(V!=="hdk"||!["hdk","bdk"].includes(P)||map(txt(data.root.r))!=="c")
  throw Error("incorrect double/double normalization");
 const Q=map(txt(data.root.base[reflected?1:0]));
 if(Q!=="bc"&&Q!=="ac")throw Error("incorrect original true cut");
 const words=[
  [0,5,1,"hd"], // V true h, bearing 30
  [1,4,-1,"hk"], // V true h, bearing 150
  [3,1,1,"c"], // X true c, bearing 150; original cut also gives 270
  [1,5,-1,"d"], // F carries d
  [1,5,1,Q==="bc"?"bk":"ak"],
  [3,0,-1,Q==="bc"?"a":"b"],
 ];
 for(const [C,J,T,w] of words)if(!rule(C,J,T).every(m=>[...w].every(h=>m.includes(h))))
  throw Error("double/double field "+JSON.stringify({C,J,T,w,P,V,Q,word:rule(C,J,T)}));
 twins.push({reflected,reversal,Q,P,V,fields:words.map(([C,J,T])=>rule(C,J,T))});
}
const stats={};
for(const root of roots())for(const p of lowPal)for(const v of lowPal){
 // Repeated X-owned single is already excluded by spanning-path repeated-row theorem;
 // distinct X-owned singles are impossible by k's active degree.
 if(p.own==="X"&&v.own==="X")continue;
 const k=[txt(p.L),txt(v.L)].sort().join("/"), count=stats[k]??=[0,0,0,0];
 for(const P of low(root,p.L,false))for(const V of low(root,v.L,true)){
  const data={root,P,V}, {out:rays}=directions(data);
  count[0]++;
  if(![-1,1].every(t=>search(rlims(data,t,rays),adj)))continue;
  count[1]++;
  if(!propagate(data,false).failure)count[2]++;
  const z=propagate(data,true);
  if(!z.failure){
   if((p.own==="B")!==(v.own==="B"))throw Error("mixed double/single");
   if(p.own!=="B")assertOppositeOwned(data,z);
   else assertTwoDoubles(data,z);
   count[3]++;
  }
 }
}
const total=Object.values(stats).reduce((a,b)=>a.map((x,i)=>x+b[i]),[0,0,0,0]);
console.log(JSON.stringify({total,stats}));

if(JSON.stringify(total)!==JSON.stringify([736,80,28,16]))throw Error("unexpected replay");

console.log(JSON.stringify({ownedSingles}));
if(ownedSingles.length!==4)throw Error('expected four normalized opposite owner profiles');

console.log(JSON.stringify({twins}));
if(twins.length!==12||new Set(twins.map(r=>r.P+"/"+r.Q)).size!==3)throw Error("expected 12 profiles with three normal forms");
