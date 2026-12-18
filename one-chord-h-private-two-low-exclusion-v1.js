// ES2022, no dependencies. Necessary signed rows for an h-private edge with two low primaries.
"use strict";
const hues=[..."ahbcdk"], B=i=>1<<hues.indexOf(i), M=s=>[...s].reduce((q,i)=>q|B(i),0);
const pop=n=>hues.filter(h=>n&B(h)).length, subset=(n,m)=>!(n&~m);
const items=Array.from({length:63},(_,i)=>i+1).filter(n=>pop(n)<=3);
const txt=n=>hues.filter(h=>n&B(h)).join("");
const SY=M("ahbcd"), SX=M("abcdk");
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

const allSites=[...ctr];
const subs=(p,q)=>p.map((z,i)=>z-q[i]), add=(p,q)=>p.map((z,i)=>z+q[i]);
const eq=(p,q)=>p[0]===q[0]&&p[1]===q[1],norm=([a,b])=>a*a+a*b+b*b;
const dot2=([i,j],[a,b])=>2*i*a+i*b+j*a+2*j*b,det=([i,j],[a,b])=>i*b-a*j;
const atPoint=info.map(w=>add(ctr[w.C],U[w.J]));
for(const p of atPoint)if(!allSites.some(q=>eq(p,q)))allSites.push(p);
const atIndex=atPoint.map(p=>allSites.findIndex(q=>eq(p,q)));
const outSide=(rad,u,t)=>{const d=det(rad,u);return d?d*t:dot2(rad,u)<0?1:0;};

const adj=Array.from({length:24},()=>[]);
function edge(i,j){adj[i].push([j,dis]);adj[j].push([i,dis]);}
for(let C=0;C<4;C++)for(let j=0;j<6;j++){
 edge(6*C+j,6*C+(j+1)%6);
 for(let R=C+1;R<4;R++)if(C!==2||R!==3)edge(6*C+j,6*R+j);
}

const SH=M("abcd"), AHK=M("ahk"), HBK=M("hbk"), BCK=M("bck"), AHB=M("ahb");

const has=(L,h)=>Boolean(L&B(h)), opp=(L,m)=>pop(L&m)===1, phase=j=>j?1:-1;
function* perms(s){if(!s.length){yield "";return;}for(const x of s)for(const u of perms(s.replace(x,"")))yield x+u;}
function roots(){
 const out=[];
 for(const q of perms("bcdk")){
  if(q[0]>q[3])continue;
  const z="a"+q,G=[...z].map((h,i)=>M(h+z[(i+1)%5]));
  const allPairs=items.filter(m=>pop(m)===2&&subset(m,SX)&&!G.includes(m));
  for(const iso of "abcdk"){
   const H=allPairs.filter(m=>!(m&B(iso)));
   for(let r=1;r<63;r++){
    if(!subset(r,SH)||r===SH)continue;
    const C=G.filter(e=>subset(e,SH)&&opp(r,e));
    if(C.length!==1||C[0]!==M("bc"))continue;
    if(opp(r,M("ac"))&&!H.includes(M("ac")))continue;
    for(const s of [-1,1])out.push({G,H,iso,r,s,Q:C[0]});
   }
  }
 }
 return out;
}
function low(root,L,lower){
 const {H,Q,s}=root;
 if(L===AHK&&!H.includes(M("ak"))||L===HBK&&!H.includes(M("bk"))||L===BCK&&[M("bk"),M("ck")].some(q=>!H.includes(q))||L===AHB&&!H.includes(M("ab")))return [];
 const S=L&SX, sig=[];
 for(let r=1;r<63;r++){
  if(!subset(r,S)||r===S)continue;
  if(hues.some(h=>has(S&Q,h)&&role(r,h)!==(lower?-s:s)))continue;
  sig.push({L,tau:r});
 }
 return sig;
}
function exact(q,bearing){
 const d=(q-bearing+12)%12;
 return d===3||d===9?0:d<3||d>9?1:-1;
}
function directions(data){
 const {root,P,V}=data,{r,s,Q}=root;
 const out=ctr.map(()=>Object.fromEntries(hues.map(i=>[i,new Set()])));
 const put=(C,w,angle)=>{if(w)for(const h of w)out[C][h].add(angle);};
 put(1,txt(Q),s===1?3:9);
 
 for(const [j,T] of [P,V].entries())if(T?.L===AHK||T?.L===AHB){
  const c=role(r,"c"),b=role(r,"b"),d=role(r,"d"),theta=j?(c===1?1:7):(c===1?11:5);
  if(c===b&&c===d)return null;
  put(0,"c",theta);
  if(c===b)put(0,"d",(theta+6)%12);
  if(c===d)put(0,"b",(theta+6)%12);
 }
 return {out,put};
}
function rlims(data,t,rays){
 const {root,P,V}=data,{G,H,iso,r,s,Q}=root;
 const miss=63^P.L;
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&B("k")||pop(m)===3||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&B("h")||pop(m)===3||H.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&miss)),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 const sharedP=P.L&SX;
 keep(0,m=>subset(m,SX)&&fitGraph(G,m)&&(t===s?m===Q:Boolean(m&B("k"))));
 keep(9,m=>subset(m,SY)&&fitGraph(YG,m)&&((m&B("h"))||(pop(m)===3?Boolean((m&r)&&(m&~r)):H.includes(m)&&opp(r,m))));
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
   keep(19,m=>subset(m,SX)&&fitGraph(G,m)&&hues.every(h=>!has(m,h)||[...rays[0][h]].every(q=>!exact(q,0)||exact(q,0)===t)));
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
 for(let i=4;i<allSites.length;i++)rays.push(Object.fromEntries(hues.map(h=>[h,new Set()])));
 const D=[...rlims(data,-1,rays),...rlims(data,1,rays)];
 const count=()=>D.reduce((s,d)=>s+d.length,0), runs=[];
 let again=true;
 while(again){
  again=false;const first=count();
  if(!D.every(x=>x.length))return {failure:"initial-domain",missing:D.map((v,i)=>v.length?-1:i).filter(i=>i>=0),runs};
  for(let j=0;j<48;j++){
   const {T,J}=info[j], C=atIndex[j];
   const forced=D[j].reduce((m,n)=>m&n,63), bearing=(2*J+3*T+12)%12;
   for(const h of hues)if((forced&B(h))&&!rays[C][h].has(bearing)){put(C,h,bearing);again=true;}
  }

  // An active hue has an open arc of witnesses; it cannot have true directions not
  // contained in an ambient open semicircle (choose a transverse point of that arc).
  // Test an interval of width strictly <180 by using an initial sampled direction.
  const short=R=>!R.size||[...R].some(q=>[...R].every(r=>(r-q+12)%12<6));
  for(const [C,list] of [[0,"ahbc"],[1,"abcdk".replace(data.root.iso,"")]]){
   for(const h of list)if(!short(rays[C][h]))return {failure:"active-direction-hull:"+C+h,runs};
  }
  for(let C=0;C<4;C++)for(let j=0;j<4;j++){
   if(j===C||(j===2&&C===3)||(j===3&&C===2))continue;
   const d=ctr[j].map((x,k)=>x-ctr[C][k]), a=2*U.findIndex(x=>x[0]===d[0]&&x[1]===d[1]);
   const L=[SY,SX,data.P.L,data.V.L][j];
   for(const h of hues)if(has(L,h)){
    const z=[...rays[C][h]].map(q=>exact(q,a)).filter(Boolean);
    if(z.some(q=>q!==z[0]))return {failure:"named-witness:"+C+j+h,runs};
   }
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

  const {root,P,V}=data;
  for(let j=0;j<48;j++){
   const u=info[j],p=atPoint[j],old=D[j];
   let safe=63;
   for(let c=0;c<allSites.length;c++){
    const d=subs(p,allSites[c]);if(norm(d)!==1)continue;
    const axis=U.findIndex(q=>eq(q,d))*2, outside=outSide(U[u.J],d,u.T);
    for(const h of hues){
     const signs=[...rays[c][h]].map(q=>exact(q,axis)).filter(Boolean);
     if(signs.some(x=>x===outside)||signs.some(x=>x!==signs[0]))safe&=~B(h);
    }
    if(c===1&&u.at!==-1){
     const R=u.at===0?root.r:u.at===2?P.tau:V.tau;
     const L=u.at===0?SY:u.at===2?P.L:V.L;
     for(const h of hues)if(has(L&SX,h)&&outside===role(R,h))safe&=~B(h);
    }
   }
   D[j]=old.filter(m=>subset(m,safe));
   if(!D[j].length)return {failure:"whole-side:"+j,runs};
   if(D[j].length!==old.length)again=true;
  }

  const masks=[SY,SX,data.P.L,data.V.L];
  const faces=[YG,data.root.G,[],[]];
  const C0=ctr;
  function allowedBearing(C,h,q,T){
   // Absolute whole sides transferred from the adjoining centers' real arms.
   for(let j=0;j<4;j++){
    if(C===j||(C===2&&j===3)||(C===3&&j===2))continue;
    const d=subs(C0[j],C0[C]), normal=2*U.findIndex(u=>eq(u,d));
    const toWitness=proj(q,normal,-T);
    // A true component already seen on the other side of a fixed same-hue witness.
    if(has(masks[j],h)&&[...rays[C][h]].some(w=>exact(w,normal)===-toWitness))return false;
    // At C the other center's actual direction points toward C or away.
    if([...rays[j][h]].some(w=>exact(w,(normal+6)%12)===-toWitness))return false;
    if(C===1&&has(masks[j]&SX,h)){
     const R=j===0?data.root.r:j===2?data.P.tau:data.V.tau;
     if(role(R,h)!==toWitness)return false;
    }
    if(j===1&&has(masks[C]&SX,h)){
     const R=C===0?data.root.r:C===2?data.P.tau:data.V.tau;
     if(role(R,h)!==toWitness)return false;
    }
   }
   // A compulsory exact pair on the own rim is already a fixed transverse witness.
   for(let l=0;l<48;l++)if(info[l].C===C&&D[l].length===1&&pop(D[l][0])===2&&subset(D[l][0],masks[C])&&has(D[l][0],h)){
    const other=txt(D[l][0]^B(h)),A=2*info[l].J,s=info[l].T;
    if([...rays[C][other]].some(w=>proj(w,A,s)===proj(q,A,s)))return false;
   }
   return true;
  }

  function fullAllowed(C,h,q,T){
   for(let j=0;j<4;j++){
    if(C===j||(C===2&&j===3)||(C===3&&j===2))continue;
    const d=subs(C0[j],C0[C]), normal=2*U.findIndex(u=>eq(u,d)),v=proj(q,normal,-T);
    if([...rays[j][h]].some(w=>exact(w,(normal+6)%12)===-v))return false;
    if(j===1&&has(masks[C]&SX,h)){
     const R=C===0?data.root.r:C===2?data.P.tau:data.V.tau;
     if(role(R,h)!==v)return false;
    }
   }
   for(let l=0;l<48;l++)if(info[l].C===C&&D[l].length===1&&pop(D[l][0])===2&&subset(D[l][0],masks[C])&&has(D[l][0],h)){
    const other=txt(D[l][0]^B(h)),A=2*info[l].J,s=info[l].T;
    if([...rays[C][other]].some(w=>proj(w,A,s)===proj(q,A,s)))return false;
   }
   return true;
  }
  for(let j=0;j<48;j++){
   const {C,J,T}=info[j], forced=D[j].reduce((m,n)=>m&n,63);
   const opposite=D[j-j%6+(j+3)%6].reduce((m,n)=>m&n,63);
   if(!forced&&!opposite)continue;
   for(const q of [(2*J+3)%12,(2*J+9)%12]){
    const left=hues.filter(h=>has(masks[C]&~(forced|opposite),h)&&fullAllowed(C,h,q,T));
    if(!left.length)return {failure:"full-direction:"+j,runs};
    if(left.length===1&&!rays[C][left[0]].has(q)){put(C,left[0],q);again=true;}
   }
  }
  for(let s=0;s<2;s++)for(let C=0;C<2;C++)for(let J=0;J<3;J++){
   const i=s*24+6*C+J,j=i+3,T=info[i].T;
   const states=(m,n)=>{
    const r=masks[C]&~(m|n);
    if(pop(r)!==2||faces[C].includes(r))return null;
    const [a,b]=txt(r),q=(2*J+3)%12,p=(q+6)%12;
    const opts= [[a,q,b,p],[b,q,a,p]].filter(([x,u,y,v])=>allowedBearing(C,x,u,T)&&allowedBearing(C,y,v,T));
    return opts;
   };
   for(const [u,v] of [[i,j],[j,i]]){
    const old=D[u];
    D[u]=old.filter(m=>D[v].some(n=>{const x=states(m,n);return x===null||x.length;}));
    if(!D[u].length)return {failure:"opposite-sector:"+u,runs};
    if(D[u].length!==old.length)again=true;
   }
   const values=D[i].flatMap(m=>D[j].map(n=>states(m,n))), opts=values.flatMap(x=>x??[]);
   if(!values.some(x=>x===null)&&opts.length){
    const C0=opts[0];
    for(const [i,j] of [[0,1],[2,3]])if(opts.every(x=>x[i]===C0[i]&&x[j]===C0[j])){
     if(!rays[C][C0[i]].has(C0[j])){put(C,C0[i],C0[j]);again=true;}
    }
   }
  }
  function pureOrient(j,m){
   const {C,T,J}=info[j], {root,P,V}=data;
   if(pop(m)!==2||!(C===0&&m===M("ah")||C===1&&subset(m,SX)))return null;
   let h, rest=[];
   if(C===0){h="c";}
   else{
    const available=SX^m;
    h=hues.find(h=>has(available,h)&&root.G.every(e=>!has(e,h)||!subset(e,available)));
    if(!h)return null;
   }
   const opts=[(2*J+3)%12,(2*J+9)%12].filter(q=>{
    if(C===0)return proj(q,0,-T)===role(root.r,h);
    return (!has(SH,h)||proj(q,6,-T)===role(root.r,h))
      &&(!has(P.L,h)||proj(q,4,-T)===role(P.tau,h))
      &&(!has(V.L,h)||proj(q,8,-T)===role(V.tau,h));
   });
   if(C===0&&opts.length===1){
    const z=role(root.r,h), b=role(root.r,"b"),d=role(root.r,"d");
    if(b===z&&d===z)return {h,opts:[],rest:[]};
    if(b===z)rest.push("d");
    if(d===z)rest.push("b");
   }
   return {h,opts,rest};
  }
  for(let j=0;j<48;j++){
   const old=D[j];
   D[j]=old.filter(m=>{const p=pureOrient(j,m);return !p||p.opts.length;});
   if(!D[j].length)return {failure:"pure-sector:"+j,runs};
   if(D[j].length!==old.length)again=true;
   if(D[j].length===1){
    const p=pureOrient(j,D[j][0]),C=info[j].C;
    if(p?.opts.length===1){
     const q=p.opts[0];for(const [h,z] of [[p.h,q],...p.rest.map(w=>[w,(q+6)%12])]){
      if(!rays[C][h].has(z)){put(C,h,z);again=true;}
     }
    }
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


const av=[AHK,HBK,BCK,AHB],out=[],stats={};
for(const root of roots())for(const l of av)for(const n of av){
 if(l===BCK&&n===BCK)continue;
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

const thin=out.map(({data,z})=>({
  P:txt(data.P.L),V:txt(data.V.L),phase:data.root.s,
  G:data.root.G.map(txt),H:data.root.H.map(txt),rho:txt(data.root.r),
  tauP:txt(data.P.tau),tauV:txt(data.V.tau),
  ...(data.root.s<0?{negative:[z.D[6],z.D[18],z.D[19],z.D[10]],positive:[z.D[24],z.D[30],z.D[33],z.D[29],z.D[42]],
    directions:z.rays.slice(0,2)}:{})
}));
console.log(JSON.stringify(stats));console.log(JSON.stringify(thin));
if(thin.length!==2||thin[0].P!=="ahk"||thin[0].V!=="hbk"||thin[0].phase!==-1||
   thin[1].P!=="hbk"||thin[1].V!=="ahk"||thin[1].phase!==1||
   
   JSON.stringify(thin[0].negative)!=='[["ak"],["d","hd"],["a"],["bk"]]'||
   JSON.stringify(thin[0].positive.slice(3))!=='[["hb"],["a"]]'||
   thin[0].positive[0][0]!=="k"||thin[0].positive[0].length!==1||
   !thin[0].positive[1].every(m=>m.includes("h"))||
   !thin[0].directions[0].d.includes(5))throw new Error("unexpected h-private both-low profile");

