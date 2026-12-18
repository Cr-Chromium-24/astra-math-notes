// ES2022 standalone. Exact P5 at Y, strict X. Columns: both-high menus, two signs, propagated menus, menus after testing retention at Y, after the two named Y-private witness tests.
const privateY="a",activeWords=["ah","hd","db","bc"];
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

const palettes=[63,...hues.map(h=>63^B(h))];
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
    out.push({G,H,iso,r,base:[C[0],C[1]??0]},{G,H,iso,r,base:[C[1]??0,C[0]]});
   }
  }
 }
 return out;
}
function high(root,L){
 const out=[], S=SX&L;
 for(let tau=1;tau<63;tau++){
  if(!subset(tau,S)||tau===S||root.base.some((q,j)=>hues.some(h=>has(S&q,h)&&role(tau,h)!==phase(j))))continue;
  const C=root.G.filter(e=>subset(e,S)&&opp(tau,e));
  if(C.length<1||C.length>2||(C.length===2&&(C[0]&C[1]))||S===SX&&C.length!==2||C.some(q=>root.base.includes(q)))continue;
  const cut=[0,0];
  let ok=true;
  for(const e of C){
   const bits=e&SH;
   if(!bits||(bits&root.r)&&!subset(bits,root.r)){ok=false;break;}
   const j=bits&root.r?0:1;
   if(cut[j]){ok=false;break;}cut[j]=e;
  }
  if(ok)out.push({L,tau,cut});
 }
 return out;
}
function directions(data){
 const {root,P,V}=data,{r,base}=root;
 const out=ctr.map(()=>Object.fromEntries(hues.map(i=>[i,new Set()])));
 const put=(C,w,angle)=>{if(w)for(const h of w)out[C][h].add(angle);};
 for(const [j,q] of base.entries())if(q)put(1,txt(q),j?3:9);
 if(P.cut)for(const [j,q] of P.cut.entries()) if(q)put(1,txt(q),j?1:7);
 if(V?.cut)for(const [j,q] of V.cut.entries())if(q)put(1,txt(q),j?11:5); // normalized reflected V
 
 return {out,put};
}
function rlims(data,t,rays){
 const {root,P,V}=data,{G,H,iso,r,base}=root;
 const miss=63^P.L;
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&B("k")||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&py||pop(m)===3||H.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&miss||pop(m)>=2)),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 const sharedP=P.L&SX, j=t===1?1:0;
 keep(0,m=>subset(m,SX)&&fitGraph(G,m)&&(base[j]?m===base[j]:(m&B("k"))||YA.includes(m)&&subset(m&base[1-j],B(iso))));
 keep(9,m=>subset(m,SY)&&fitGraph(YG,m));
 keep(1,m=>subset(m,P.L)&&hues.every(h=>!has(m&sharedP,h)||role(P.tau,h)===-t));
 keep(8,m=>subset(m,P.L)&&P.cut.every((e,j)=>!e||hues.every(h=>!has(m&e,h)||phase(j)*role(P.tau,h)===-t)));
 keep(16,m=>subset(m,SY)&&fitGraph(YG,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===t));
 keep(17,m=>P.cut?.[j]?m===P.cut[j]:subset(m,SX)&&fitGraph(G,m));
 if(V){
  keep(5,m=>subset(m,V.L)&&hues.every(h=>!has(m&V.L&SX,h)||role(V.tau,h)===t));
  keep(10,m=>subset(m,V.L));
 }
 for(let i=0;i<d.length;i++){
  const c=Math.floor(i/6),n=i%6;
  keep(i,m=>hues.every(h=>!has(m,h)||[...rays[c][h]].every(q=>proj(q,n*2,t)===proj([...rays[c][h]][0],n*2,t))));
 }
 return d;
}
function buildD(data,t,rays){
 // Upper and lower primary rows are logically independent except for their shared original Y/X words.
 const d=rlims(data,t,rays);
 if(!data.V?.cut)return d;
 const {root,P,V}=data;
 const ref={root:{...root,base:[...root.base].reverse()},P:V,V:null};
 const reflectedRays=[rays[0],rays[1],rays[3],rays[2]].map(w=>Object.fromEntries(hues.map(h=>[h,new Set([...w[h]].map(q=>(12-q)%12))])));
 const e=rlims(ref,-t,reflectedRays);
 for(let i=0;i<12;i++)d[i]=d[i].filter(m=>e[6*Math.floor(i/6)+(6-i%6)%6].includes(m));
 d.push(...Array.from({length:6},(_,i)=>e[12+(6-i)%6]));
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
 const {out:rays,put}=directions(data);
 const D=[...buildD(data,-1,rays),...buildD(data,1,rays)];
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


const rootCounts={},leftovers=[];
for(const root of roots()){
 // No single-cut assumption: retain every admissible pair of disjoint cuts.
 const key=root.base.filter(Boolean).map(txt).sort().join("+");
 const tally=rootCounts[key]??=[0,0,0,0,0];
 for(const L of palettes)for(const P of high(root,L)){
  const init={root,P,V:null},{out:rays}=directions(init);
  const b=[buildD(init,-1,rays),buildD(init,1,rays)];
  if(!b.every(d=>search(d,adj)))continue;
  for(const R of palettes){
   if(!b.every(d=>{const w=d.slice();for(const i of [5,10])w[i]=w[i].filter(m=>subset(m,R));return search(w,adj);} ))continue;
   for(const V of high({...root,base:[...root.base].reverse()},R)){
    if(V.cut.some(e=>e&&P.cut.includes(e)))continue;
    const data={root,P,V},{out:rays}=directions(data);
    tally[0]++;
    if(![-1,1].every(t=>search(buildD(data,t,rays),adj)))continue;
    tally[1]++;
    const z=propagate(data);
    if(!z.failure){
     tally[2]++;
     // x3 on the two signed branches of Gamma_X at Y: forced private on both
     // branches contradicts retained YX, independently of every other unit edge.
     const forcedPrivate=[9,33].every(i=>z.D[i].every(w=>w.includes(privateY)));
     if(!forcedPrivate){
      tally[3]++;
      // Check any two actually forced Y-arms of the Y-private hue against
      // an exact named primary in the same closed hue. Perpendicular means
      // no strict conclusion and is ignored.
      function straddles(L,bearing){
       if(!(L&py))return false;
       const signs=z.rays[0][privateY].map(q=>{const e=(q-bearing+12)%12;return e===3||e===9?0:e<3||e>9?1:-1;});
       return signs.includes(1)&&signs.includes(-1);
      }
      if(!straddles(P.L,2)&&!straddles(V.L,10)){tally[4]++;leftovers.push(data);}
     }
    }
   }
  }
 }
}
console.log(JSON.stringify({rootCounts,leftovers}));

const expected={bc:[2658,108,2,2,0],hd:[2033,84,0,0,0],bd:[1858,56,18,8,8],"bc+hd":[252,44,40,0,0]};
if(Object.keys(rootCounts).length!==4||Object.keys(expected).some(k=>String(expected[k])!==String(rootCounts[k]))||leftovers.length!==8)throw Error("unexpected endpoint count");
const shape=[];
for(const {root,P,V} of leftovers){
 if(root.G.map(txt).sort().join("/")!==["hb","bd","cd","ck","hk"].sort().join("/")||root.iso!=="d"||txt(root.r)!=="cd"||root.H.map(txt).sort().join("/")!==["hc","bc","bk"].sort().join("/"))throw Error("wrong root");
 const [outer,inner]=root.base[0]?[P,V]:[V,P];
 if(root.base.filter(Boolean).map(txt).join("")!=="bd"||![63,M("hbcdk")].includes(outer.L)||![63,M("ahbck")].includes(inner.L)||txt(outer.tau)!=="ck"||txt(inner.tau)!==(inner.L===63?"bcd":"bc")||outer.cut.map(txt).join("/")!=="cd/hk"||inner.cut.map(txt).join("/")!=="ck/hb")throw Error("wrong menu");
 shape.push([Boolean(root.base[0]),outer.L,inner.L].join("/"));
}
if(new Set(shape).size!==8)throw Error("nonunique");
