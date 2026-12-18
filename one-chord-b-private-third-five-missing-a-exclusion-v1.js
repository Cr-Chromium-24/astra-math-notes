// ES2022, no dependencies. Necessary four-rim propagation for the eight missing-a menus.
"use strict";
const hues=[..."ahbcdk"], B=i=>1<<hues.indexOf(i), M=s=>[...s].reduce((q,i)=>q|B(i),0);
const items=Array.from({length:63},(_,i)=>i+1).filter(n=>hues.filter(h=>n&B(h)).length<=3);
const pop=n=>hues.filter(h=>n&B(h)).length, subset=(n,m)=>!(n&~m), txt=n=>hues.filter(h=>n&B(h)).join("");
const SY=M("ahbcd"), SX=M("ahcdk"), SP=M("hbcdk"), a=B("a"), b=B("b"), k=B("k");
const YA=["ah","hb","bc"].map(M), YG=["dh","hc","ca","ab","bd","da"].map(M);
const G1=["ah","hc","cd","dk","ak"], G2=["ah","hd","cd","ck","ak"], G3=["ah","hd","dk","ck","ac"];
const H1=["ac","ad","ck"], H2=["ac","hk","ck"], H3=["ac","hc","hk"], H4=["ak","hc","hk"];
// V, robust and active X, inside Y, inside P, original ah phase, XP cuts, YP returns.
// Two-entry cut/return arrays are [negative,positive]. "a" denotes an a-sender state.
const menus=[
 ["bck",G1,H1,"a","h", 1,[null,"hc"],["hd","a"]],
 ["bck",G1,H1,"a","h", 1,[null,"hc"],["hc","a"]],
 ["hbk",G1,H2,"a","h", 1,[null,"hc"],["hc","a"]],
 ["bck",G1,H2,"a","h", 1,[null,"hc"],["hc","a"]],
 ["hbk",G2,H3,"a","h", 1,[null,"hd"],["hc","a"]],
 ["hbk",G2,H3,"hcd","cdk",-1,["hd",null],["a","hc"]],
 ["ahk",G3,H4,"ac","ck",-1,[null,"dk"],["hd","a"]],
 ["ahk",G3,H4,"hd","hd", 1,["dk",null],["a","hd"]],
];
const dis=(m,n)=>!(m&n), phase=j=>j?1:-1, role=(L,h)=>L&B(h)?1:-1;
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

const vectors=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const ctr=[[0,0],[1,0],[0,1],[1,-1]];
const add=([i,j],[a,b])=>[i+a,j+b],sub=([i,j],[a,b])=>[i-a,j-b];
const norm=([i,j])=>i*i+i*j+j*j,det=([i,j],[a,b])=>i*b-a*j;
const dot2=([i,j],[a,b])=>2*i*a+i*b+j*a+2*j*b;
const eq=(p,q)=>norm(sub(p,q))===0;
const info=Array.from({length:48},(_,i)=>{
 const j=i%24,C=Math.floor(j/6),R=vectors[j%6],T=i<24?-1:1;
 return {C,R,T,Q:add(ctr[C],R),J:j%6};
});
function proj(ray,rad,T){
 const d=(ray-rad+12)%12;
 return d===3?T:d===9?-T:d<3||d>9?1:-1;
}
function radial(r,d,t){
 const x=det(r,d);return x?x*t:dot2(d,r)<0?1:0;  // + is exterior; 0 is the very same circle.
}
const signedEdges=[];
for(let i=0;i<48;i++)for(let j=i+1;j<48;j++){
 const u=info[i],v=info[j],D=sub(v.Q,u.Q);
 if(norm(D)!==1)continue;
 const x=det(u.R,D),y=det(v.R,D);
 if(x&&y&&Math.sign(x*y)===u.T*v.T)signedEdges.push([i,j,63]);
}
const adj=Array.from({length:24},()=>[]);
function edge(i,j){adj[i].push([j,dis]);adj[j].push([i,dis]);}
for(let C=0;C<4;C++)for(let j=0;j<6;j++){
 edge(6*C+j,6*C+(j+1)%6);
 for(let R=C+1;R<4;R++)if(C!==2||R!==3)edge(6*C+j,6*R+j);
}
function directions(data){
 const [v, , ,ry, ,s,cuts,ret]=data, R=M(ry);
 const out=ctr.map(()=>Object.fromEntries(hues.map(i=>[i,new Set()])));
 const put=(C,w,angle)=>{if(w)for(const h of w)out[C][h].add(angle);};
 const pure=s*role(R,"c")===1?3:9;
 if(role(R,"c")===role(R,"d"))put(0,"b",pure);
 put(0,"c",(pure+6)%12);
 put(1,"ah",s===1?3:9);
 ret.forEach((w,j)=>put(0,w,j?11:5));
 cuts.forEach((w,j)=>put(1,w,j?1:7));
 if(v!=="ahk")put(0,"a",R&a?1:7);
 return {out,put};
}

function domains(data,j,rays){
 const [v,G,H,ry,rx,s,cuts,ret]=data, T=phase(j), R=M(ry), U=M(rx), V=M(v), GX=G.map(M), HX=H.map(M);
 const d=[
  ...Array.from({length:6},()=>items.filter(m=>m&k||pop(m)===3||YA.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&b||pop(m)===3||HX.includes(m))),
  ...Array.from({length:6},()=>items.filter(m=>m&a||pop(m)>=2)),
  ...Array.from({length:6},()=>items.filter(m=>m&(63^V))),
 ];
 const keep=(i,f)=>d[i]=d[i].filter(f);
 const sameSide=(L,m,p)=>[..."ahcd"].every(h=>!(m&B(h))||role(L,h)===p);
 keep(0,m=>T===s?m===M("ah"):subset(m,SX)&&(m&k)&&fitGraph(GX,m));
 keep(9,m=>subset(m,SY)&&fitGraph(YG,m)&&((m&b)||HX.includes(m)&&pop(R&m)===1));
 keep(16,m=>subset(m,SY)&&fitGraph(YG,m)&&sameSide(R,m,T)&&(ret[j]==="a"?m&a:m===M(ret[j])));
 keep(17,m=>cuts[j]?m===M(cuts[j]):subset(m,SX)&&fitGraph(GX,m));
 keep(1,m=>subset(m,SP)&&[..."hcdk"].every(h=>!(m&B(h))||role(U,h)===-T));
 keep(8,m=>subset(m,SP)&&cuts.every((q,l)=>q===null||[...q].every(h=>!(m&B(h))||phase(l)*role(U,h)===-T)));
 const XtoV={},YtoV={};
 if(v==="ahk"){XtoV.a=XtoV.h=-s;XtoV.k=s;}
 else{
  const q=v.includes("h")?"h":"c";
  XtoV[q]=q==="h"?-s:-1;  // the c-retaining cases all have the actual X hc arm at 30 degrees
  XtoV.k=-XtoV[q];
 }
 const actual=(h,bearing)=>[...rays[0][h]].map(q=>(q-bearing+12)%12).map(w=>w===3||w===9?0:w<3||w>9?1:-1).filter(Boolean);
 for(const h of v){
  const sgn=actual(h,10);
  if(sgn.some(x=>x!==sgn[0]))return d.map(()=>[]);
  if(sgn.length)YtoV[h]=sgn[0];
 }
 keep(5,m=>subset(m,V)&&v.split("").every(h=>!(m&B(h))||XtoV[h]===undefined||XtoV[h]===T));
 keep(10,m=>subset(m,V)&&v.split("").every(h=>!(m&B(h))||YtoV[h]===undefined||YtoV[h]===-T));
 keep(19,m=>subset(m,SX)&&fitGraph(GX,m)&&hues.every(h=>!(m&B(h))||actual(h,0).every(z=>z===T)));
 keep(20,m=>subset(m,SY)&&fitGraph(YG,m)&&sameSide(R,m,-T));
 return d;
}

function propagate(data){
 const {out:rays,put}=directions(data);
 const D=[...domains(data,0,rays),...domains(data,1,rays)];
 const count=()=>D.reduce((s,d)=>s+d.length,0), runs=[];
 let again=true;
 while(again){
  again=false;const first=count();
  if(!D.every(x=>x.length))return {failure:"initial-domain",missing:D.map((v,i)=>v.length?-1:i).filter(i=>i>=0),runs};
  for(let j=0;j<48;j++){
   const {Q,T,J}=info[j], C=ctr.findIndex(x=>eq(x,Q));
   if(C<0)continue;
   const forced=D[j].reduce((m,n)=>m&n,63), bearing=(2*J+3*T+12)%12;
   for(const h of hues)if((forced&B(h))&&!rays[C][h].has(bearing)){put(C,h,bearing);again=true;}
  }
  for(let j=0;j<48;j++){
   const {C,T,J}=info[j], old=D[j];
   D[j]=old.filter(m=>hues.every(h=>{
    if(!(m&B(h)))return true;
    const q=[...rays[C][h]].map(x=>proj(x,2*J,T));
    return q.every(y=>y===q[0]);
   }));
   if(!D[j].length)return {failure:"true-direction:"+j,runs};
   if(D[j].length!==old.length)again=true;
  }
  const sameBase=[];
  for(let i=0;i<48;i++)for(let j=i+1;j<48;j++){
   const u=info[i],v=info[j];if(!eq(u.Q,v.Q))continue;
   let H=0;
   for(let C=0;C<4;C++){
    const d=sub(u.Q,ctr[C]);
    if(norm(d)!==1||radial(u.R,d,u.T)*radial(v.R,d,v.T)>=0)continue;
    if(C===1){H|=SX;continue;}  // all five strict X components are nontrapped
    const angle=2*vectors.findIndex(e=>eq(e,d));
    for(const h of hues)if([...rays[C][h]].some(q=>(q-angle+12)%6!==3))H|=B(h);
   }
   if(H)sameBase.push([i,j,H]);
  }
  for(const [i,j,M] of [...signedEdges,...sameBase])for(const [u,v] of [[i,j],[j,i]]){
   const old=D[u];D[u]=old.filter(m=>D[v].some(n=>!(m&n&M)));
   if(!D[u].length)return {failure:"pair:"+u+","+v,runs};
   if(D[u].length!==old.length)again=true;
  }
  const mid=count();
  for(let j=0;j<48;j++){
   const offset=j<24?0:24, old=D[j];
   D[j]=old.filter(m=>{const d=D.slice(offset,offset+24);d[j%24]=[m];return search(d,adj);});
   if(!D[j].length)return {failure:"same-phase:"+j,runs};
   if(D[j].length!==old.length)again=true;
  }
  runs.push([first,mid,count()]);
 }
 const local=[14,15,36,41].map(i=>D[i].map(txt));
 return {runs,local};
}
const result=menus.map(propagate);
console.log(JSON.stringify(result));
const expected=["same-phase:0",null,null,null,"same-phase:0","initial-domain","true-direction:27","true-direction:1"];
for(let i=0;i<8;i++){
 if(expected[i]===null){
  if(JSON.stringify(result[i].local)!=='[["hc"],["dk"],["bd"],["hc"]]')throw new Error("unexpected forced words in menu "+(i+1));
 }else if(result[i].failure!==expected[i])throw new Error("unexpected obstruction in menu "+(i+1));
}
