// ES2022, no dependencies. Upper-high C5-vs-strict necessary test.
const activeWords=["ah","hd","db","bc","ca"], privateY="d";
// ES2022, no dependencies. Necessary signed rows for an active-isolate-private edge, with no specified Y robust graph with at least one high primary.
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
const palettes=[63,...hues.map(h=>63^B(h)),...lowPal.map(v=>v.L)];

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

  if(!ok)continue;
  const R=SY&L;
  for(let sigma=1;sigma<63;sigma++){
   if(!subset(sigma,R)||sigma===R||root.ybase.some((q,j)=>hues.some(h=>has(R&q,h)&&role(sigma,h)!==-phase(j))))continue;
   const E=YG.filter(e=>subset(e,R)&&opp(sigma,e));
   if(E.length<1||E.length>2||(E.length===2&&(E[0]&E[1]))||R===SY&&E.length!==2||E.some(e=>root.ybase.includes(e)))continue;
   const ycut=[0,0];let yes=true;
   for(const e of E){
    const bits=e&SH;
    if(!bits||(bits&root.r)&&!subset(bits,root.r)){yes=false;break;}
    const j=bits&root.r?1:0;
    if(ycut[j]){yes=false;break;}ycut[j]=e;
   }
   if(yes)out.push({L,tau,cut,sigma,ycut});
  }
 }
 return out;
}
function low(root,L,P,lower=true){
 const {H,base}=root;
 if(!lowPal.find(w=>w.L===L)?.need.every(q=>H.includes(q)))return [];
 const S=L&SX, sig=[];
 for(let r=1;r<63;r++){
  if(!subset(r,S)||r===S)continue;
  if(base.some((q,j)=>hues.some(h=>has(S&q,h)&&role(r,h)!==(lower?-phase(j):phase(j)))))continue;
  if(P?.cut&&[0,1].some(j=>P.cut[j]&&hues.some(h=>has(S&P.cut[j],h)&&role(r,h)!==-phase(j))))continue;

  if(root.G.some(e=>subset(e,S)&&opp(r,e)))continue;
  const R=L&SY;
  for(let sigma=1;sigma<63;sigma++){
   if(!subset(sigma,R)||sigma===R||YG.some(e=>subset(e,R)&&opp(sigma,e)))continue;
   if(root.ybase.some((q,j)=>hues.some(h=>has(q&R,h)&&role(sigma,h)!==(lower?phase(j):-phase(j)))))continue;
   if(P?.ycut&&P.ycut.some((q,j)=>hues.some(h=>has(q&R,h)&&role(sigma,h)!==phase(j))))continue;
   sig.push({L,tau:r,sigma});
  }
 }
 return sig;
}
function directions(data){
 const {root,P,V}=data,{r,base,ybase}=root;
 const out=ctr.map(()=>Object.fromEntries(hues.map(i=>[i,new Set()])));
 const put=(C,w,angle)=>{if(w)for(const h of w)out[C][h].add(angle);};
 for(const [j,q] of base.entries())if(q)put(1,txt(q),j?3:9);
 for(const [j,q] of ybase.entries())if(q)put(0,txt(q),j?9:3);
 if(P.ycut)for(const [j,q] of P.ycut.entries())if(q)put(0,txt(q),j?11:5);
 if(V?.ycut)for(const [j,q] of V.ycut.entries())if(q)put(0,txt(q),j?1:7);
 if(P.cut)for(const [j,q] of P.cut.entries()) if(q)put(1,txt(q),j?1:7);
 if(V?.cut)for(const [j,q] of V.cut.entries())if(q)put(1,txt(q),j?11:5); // normalized reflected V
 
 return {out,put};
}
function rlims(data,t,rays){
 const {root,P,V}=data,{G,H,iso,r,base,ybase}=root;
 const miss=63^P.L;
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&B("k")||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&py||pop(m)===3||H.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>P.cut?m&miss||pop(m)>=2:m&miss)),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 const sharedP=P.L&SX, j=t===1?1:0;
 keep(0,m=>subset(m,SX)&&fitGraph(G,m)&&(base[j]?m===base[j]:(m&B("k"))||YA.includes(m)&&subset(m&base[1-j],B(iso))));

 keep(9,m=>subset(m,SY)&&fitGraph(YG,m)&&
   (ybase[j]?m===ybase[j]:(m&py)||H.includes(m)&&!(m&ybase[1-j]))&&
   base.every((q,i)=>hues.every(h=>!has(m&q,h)||role(r,h)===-phase(i)*t)));
 keep(0,m=>ybase.every((q,i)=>hues.every(h=>!has(m&q,h)||role(r,h)===-phase(i)*t)));
 keep(1,m=>subset(m,P.L)&&hues.every(h=>!has(m&sharedP,h)||role(P.tau,h)===-t));
 keep(8,m=>subset(m,P.L)&&(!P.cut||P.cut.every((e,j)=>!e||hues.every(h=>!has(m&e,h)||phase(j)*role(P.tau,h)===-t))));

 keep(16,m=>(P.ycut?.[j]?m===P.ycut[j]:subset(m,SY)&&fitGraph(YG,m))&&hues.every(h=>!has(m&SH,h)||role(r,h)===t));
 keep(1,m=>!P.ycut||P.ycut.every((e,j)=>!e||hues.every(h=>!has(m&e,h)||phase(j)*role(P.sigma,h)===-t)));
 keep(8,m=>hues.every(h=>!has(m&P.L&SY,h)||role(P.sigma,h)===t));
 keep(17,m=>P.cut?.[j]?m===P.cut[j]:subset(m,SX)&&fitGraph(G,m));
 if(V){
  keep(5,m=>subset(m,V.L)&&hues.every(h=>!has(m&V.L&SX,h)||role(V.tau,h)===t));
  keep(10,m=>subset(m,V.L)&&hues.every(h=>!has(m&V.L&SY,h)||role(V.sigma,h)===-t));
  if(!V.cut){
   d.push(...Array.from({length:6},()=>items.filter(m=>m&(63^V.L))));
   keep(20,m=>subset(m,SY)&&fitGraph(YG,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===-t));
   keep(19,m=>subset(m,SX)&&fitGraph(G,m)&&hues.every(h=>!has(m&SH,h)||role(r,h)===t));
  }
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
 const ref={root:{...root,base:[...root.base].reverse(),ybase:[...root.ybase].reverse()},P:V,V:null};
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
 const d0=directions(data);if(!d0)return {failure:"impossible-pure-sector"};
 const {out:rays,put}=d0;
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
  // Every exact central pair at a high center is an activation.
  // A five-center with two forced disjoint activations and a different-five neighbor
  // has a robust pentagon, hence its active graph extends to a pentagon.
  for(let C=2;C<4;C++){
   const own=[data.P.L,data.V.L][C-2];
   if(pop(own)!==5)continue;
   const E=[];
   for(let j=0;j<48;j++)if(info[j].C===C&&D[j].length===1&&pop(D[j][0])===2&&subset(D[j][0],own)&&!E.includes(D[j][0]))E.push(D[j][0]);
   function eligible(edges){
    if(hues.some(h=>edges.filter(e=>has(e,h)).length>2))return false;
    if(pop(own)!==5||!edges.some((a,j)=>edges.slice(j+1).some(b=>!(a&b))))return true;
    const q=txt(own);for(const w of perms(q.slice(1))){
     const T=q[0]+w,G=[...T].map((h,i)=>M(h+T[(i+1)%5]));
     if(edges.every(e=>G.includes(e)))return true;
    }
    return false;
   }
   if(!eligible(E))return {failure:"forced-active-high:"+C,runs};
   for(let j=0;j<48;j++)if(info[j].C===C){
    const old=D[j];D[j]=old.filter(m=>pop(m)!==2||!subset(m,own)||E.includes(m)||eligible([...E,m]));
    if(!D[j].length)return {failure:"possible-active-high:"+j,runs};
    if(D[j].length!==old.length)again=true;
   }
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

const alive=[], stats={};
for(const root of roots())for(const L of palettes.filter(w=>pop(w)>=5))for(const P of high(root,L)){
 const q=root.base.map(txt).filter(Boolean).sort().join("/"), key=txt(L)+"."+q;
 const c=stats[key]??= {upper:0,both:0,low:0,high:0,looseLow:0,looseHigh:0};
 c.upper++;
 const initial={root,P,V:null};
 const {out:rays}=directions(initial);
 const b=[buildD(initial,-1,rays),buildD(initial,1,rays)];
 if(!b.every(d=>search(d,adj)))continue;
 c.both++;
 for(const L of palettes){
  if(!b.every(d=>{const w=d.slice();for(const i of [5,10])w[i]=w[i].filter(m=>subset(m,L));return search(w,adj);} ))continue;
  if(pop(L)>=5){
   c.looseHigh++;
   for(const V of high({...root,base:[...root.base].reverse(),ybase:[...root.ybase].reverse()},L)){
    if(V.cut.some(e=>e&&P.cut.includes(e))||V.ycut.some(e=>e&&P.ycut.includes(e)))continue;
    const data={root,P,V},t=directions(data);if(!t)continue;
    if(![-1,1].every(s=>search(buildD(data,s,t.out),adj)))continue;
    c.high++;alive.push(data);
   }
  }else{
   c.looseLow++;
   for(const V of low(root,L,P)){
    const data={root,P,V},t=directions(data);if(!t)continue;
    if(![-1,1].every(s=>search(buildD(data,s,t.out),adj)))continue;
    c.low++;alive.push(data);
   }
  }
 }
}


const reports=[];
for(const [i,d] of alive.entries()){
 const z=propagate(d);
 if(z.failure)continue;
 const L=d.P.L, all=items.filter(m=>pop(m)===2&&subset(m,L));
 const gets=(m,j)=>z.D[j].some(w=>subset(m,M(w)));
 const mc=j=>z.D[j].reduce((m,w)=>m&M(w),63);
 const E=[...new Set(z.D.flatMap((w,j)=>
  info[j].C===2&&w.length===1&&w[0].length===2&&subset(M(w[0]),L)?[M(w[0])]:[]))];
 if(E.length!==3||!E.some((a,j)=>E.slice(j+1).some(b=>!(a&b))))throw Error("missing fork");
 const poss=all.filter(m=>{
  if(E.includes(m))return false;
  const crossX=subset(m,SX)&&opp(d.P.tau,m);
  const crossY=subset(m,SY)&&opp(d.P.sigma,m);
  return (!crossX||gets(m,8)||gets(m,32))&&(!crossY||gets(m,1)||gets(m,25));
 });
 const ps=[],q=txt(L);
 for(const t of perms(q.slice(1))){
  if(t[0]>t[3])continue;
  const w=q[0]+t,G=[...w].map((h,j)=>M(h+w[(j+1)%5]));
  if(G.every(m=>poss.includes(m)))ps.push({w,G});
 }
 if(ps.length!==1)throw Error("nonunique robust Hamiltonian");
 const {w,G}=ps[0];
 reports.push({i,P:txt(L),Xcut:d.root.base.map(txt),r:txt(d.root.r),
  E:E.map(txt).sort(),G:w,optionalG:poss.filter(m=>!G.includes(m)).map(txt),
  otherActive:all.filter(m=>!G.includes(m)&&!E.includes(m)).map(txt),
  fourIncoming:[8,32,1,25].map(j=>z.D[j]),
  outerT:txt(mc(7)|mc(31)|mc(12)|mc(36))});
}
const expected=[
 {i:20,P:"abcdk",Xcut:["bc",""],r:"ab",E:["ab","cd","dk"],G:"adbck",optionalG:[],otherActive:["ac","bk"],
  fourIncoming:[["ck"],["d","ad"],["k","ak"],["bd"]],outerT:"hbcdk"},
 {i:41,P:"abcdk",Xcut:["","ac"],r:"ab",E:["ab","cd","dk"],G:"ackbd",optionalG:["bc"],otherActive:["bc","ak"],
  fourIncoming:[["bc","ck"],["d","ad"],["ac"],["bd"]],outerT:"ck"},
 {i:73,P:"ahcdk",Xcut:["","ac"],r:"hc",E:["ad","dk","hc"],G:"acdhk",optionalG:["ah"],otherActive:["ah","ck"],
  fourIncoming:[["ah","ak"],["d","cd"],["ac"],["hd"]],outerT:"ak"},
 {i:81,P:"ahcdk",Xcut:["ah",""],r:"hc",E:["ad","dk","hc"],G:"ahdck",optionalG:[],otherActive:["ac","hk"],
  fourIncoming:[["ak"],["d","cd"],["k","ck"],["hd"]],outerT:"ahbdk"}
];
console.log(JSON.stringify(reports));
if(JSON.stringify(reports)!==JSON.stringify(expected))throw Error("unexpected Hamiltonian narrowing");
