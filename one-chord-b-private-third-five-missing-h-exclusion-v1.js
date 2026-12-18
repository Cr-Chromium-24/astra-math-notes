// ES2022, no dependencies. Necessary two-sign replay for repeating-Y exact-five primary.
const C=[0,1,2,3,4,5], bit=x=>1<<x, pop=x=>x.toString(2).replaceAll("0","").length;
const pairs=C.flatMap(a=>C.filter(b=>a<b).map(b=>[a,b]));
const mask=pairs.map(([a,b])=>bit(a)|bit(b));
const find=(a,b)=>pairs.findIndex(([x,y])=>a===x&&b===y||a===y&&b===x);
const all=Array.from({length:63},(_,i)=>i+1).filter(x=>pop(x)<=3);
function* perm(a){
  if(!a.length){yield [];return;}
  for(const x of a)for(const q of perm(a.filter(y=>y!==x)))yield [x,...q];
}
function profiles(m){
  const v=C.filter(x=>x!==m),a=v[0],p=[];
  for(const q of perm(v.slice(1))){
    if(q[0]>q.at(-1))continue;
    const c=[a,...q],g=c.map((x,i)=>find(x,c[(i+1)%5]));
    for(const z of v){
      const h=pairs.map((_,i)=>i).filter(i=>!g.includes(i)&&pairs[i].every(x=>x!==m&&x!==z));
      p.push({m,g,h,z});
    }
  }
  return p;
}


const a=0,h=1,b=2,c=3,d=4,k=5, Y={m:k,z:d,h:[[a,h],[h,b],[b,c]].map(x=>find(...x)),g:[[d,h],[h,c],[c,a],[a,b],[b,d],[d,a]].map(x=>find(...x))};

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

const side=(r,i)=>r>>i&1, C0=[a,h,c,d], SX=63^bit(b), SY=63^bit(k), Cspan=C.filter(j=>j!==b);
const noMaskX=(X,m)=>mask.every((z,i)=>(m&z)!==z||X.g.includes(i));
const noMaskY=m=>mask.every((z,i)=>(m&z)!==z||Y.g.includes(i));
const listed=(m,list)=>!(m&~list);
const pair=(a,b)=>mask[find(a,b)];
function valid(r,ss,lowV=false){
 const {X,v,u,cutX,op,m:pMiss}=r, t=ss?1:-1, sv=op?1:-1, rrC=side(v,c)?1:-1;
 const domains=[Y,X].flatMap(w=>Array.from({length:6},()=>all.filter(m=>(m&bit(w.m))||pop(m)===3||w.h.some(e=>mask[e]===m))));
 domains.push(...Array.from({length:6},()=>all.filter(m=>(m&bit(pMiss))||pop(m)>=2)));
 const keep=(i,f)=>domains[i]=domains[i].filter(f);
 domains[0]=t===sv?[pair(a,h)]:domains[0].filter(m=>listed(m,SX)&&(m&bit(k))&&noMaskX(X,m));
 keep(1,m=>!(m&bit(pMiss)));keep(8,m=>!(m&bit(pMiss)));
 const receive=cutX;
 function signedDot(ray,base){
  const d=(ray-base+12)%12;
  if(d===3)return t;if(d===9)return -t;
  return d<3||d>9?1:-1;
 }

 const pureB=sv*rrC===1?3:9, ca=(pureB+6)%12;
 const dirs=C.map(i=>i===b&&side(v,c)===side(v,d)?[pureB]:i===c?[ca]:[]);
 for(const [j,e] of r.returns.entries())if(e!==null){
  for(const i of e==="send"?[pMiss]:pairs[e])dirs[i].push(j?11:5);
 }
 for(let j=0;j<6;j++)keep(j,m=>C.every(i=>!(m&bit(i))||dirs[i].length<2||dirs[i].every(q=>signedDot(q,j*2)===signedDot(dirs[i][0],j*2))));

for(const [slot,target,radial] of [[8,2,1],[10,10,-1],[17,0,-1],[15,4,1]])
 keep(slot,m=>C.every(i=>!(m&bit(i))||dirs[i].every(w=>!exactDot(w,target)||exactDot(w,target)===radial*t)));
 if(r.returns[ss]==="send")keep(16,m=>m&bit(pMiss));
 else if(r.returns[ss]!==null)domains[16]=[mask[r.returns[ss]]];
 if(r.bFree===ss)keep(16,m=>!(m&bit(b)));
 if(receive[ss]!==null)domains[17]=[mask[receive[ss]]];
 else keep(17,m=>listed(m,SX)&&noMaskX(X,m));
 keep(9,m=>listed(m,SY)&&noMaskY(m)&&((m&bit(b))||X.h.some(e=>mask[e]===m&&pop(v&m)===1)));
 keep(16,m=>listed(m,SY)&&noMaskY(m)&&C0.every(i=>!(m&bit(i))||(side(v,i)?1:-1)===t));
 // y1 on Γ_Y approaches P: radial sign wrt Γ_X is -phase.
 keep(1,m=>C.filter(i=>i!==b&&i!==pMiss).every(i=>!(m&bit(i))||(side(u,i)?1:-1)===-t));
 keep(8,m=>!(m&bit(c))||t===-sv*rrC);
 if(side(v,c)===side(v,d))keep(8,m=>!(m&bit(b))||t===sv*rrC);
 // On x2 the surviving tangent is opposite ε τ_i in the phase coordinate.
 for(const [j,e] of receive.entries())if(e!==null)keep(8,m=>pairs[e].every(i=>!(m&bit(i))||(side(u,i)?1:-1)*(j?1:-1)===-t));

const xdirs=C.map(()=>[]);
for(const i of [a,h])xdirs[i].push(op?3:9);
for(const [j,e] of receive.entries())if(e!==null)for(const i of pairs[e])xdirs[i].push(j?1:7);
for(const [slot,target,radial] of [[5,8,1],[12,2,-1]])
 keep(slot,m=>C.every(i=>!(m&bit(i))||xdirs[i].every(w=>!exactDot(w,target)||exactDot(w,target)===radial*t)));

 if(lowV){
  const complement=bit(a)|bit(d)|bit(k);
  domains.push(...Array.from({length:6},()=>all.filter(m=>m&complement)));
  keep(20,m=>listed(m,SY)&&noMaskY(m)&&!!(m&bit(t>0?a:d)));
  keep(19,m=>listed(m,SX)&&noMaskX(X,m)&&C0.every(i=>!(m&bit(i))||(side(v,i)?1:-1)===t));
  keep(5,m=>listed(m,bit(h)|bit(b)|bit(c)));
  keep(10,m=>listed(m,bit(h)|bit(b)|bit(c)));
  keep(8,m=>(!(m&bit(a))||t===-1)&&(!(m&bit(d))||t===1));
 }
 const adj=Array.from({length:domains.length},()=>[]),dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,(m,n)=>f(n,m)]);};
 for(let i=0;i<domains.length/6;i++)for(let j=0;j<6;j++){
  link(6*i+j,6*i+(j+1)%6,dis);
  for(let k=i+1;k<domains.length/6;k++)if(i!==2||k!==3)link(6*i+j,6*k+j,dis);
 }
 return {d:domains,adj};
}
 
function exactDot(ray,base){
 const d=(ray-base+12)%12;
 return d===3||d===9?0:(d<3||d>9?1:-1);
}
function extend(r,lo,hi,fix){
 const {X,v,u,cutX,op}=r;
 const domains=[...lo.d,...hi.d],adj=Array.from({length:36},()=>[]);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,(m,n)=>f(n,m)]);};
 for(const [net,off] of [[lo,0],[hi,18]])for(let i=0;i<18;i++)for(const [j,f] of net.adj[i])if(i<j)link(i+off,j+off,f);
 const rays=C.map(()=>[]);
 for(const i of [a,h])rays[i].push(op?3:9);
 for(const [j,e] of cutX.entries())if(e!==null)for(const i of pairs[e])rays[i].push(j?1:7);
 const occupied=[find(a,h),...cutX.filter(e=>e!==null)], previous=[];
 for(const j of [0,1,4,5]){
  const roles=rays.map(rs=>[...new Set(rs.map(q=>exactDot(q,2*j)).filter(s=>s))]);
  const idx=domains.length;
  const allowed=[],block={},edges={};
  for(let L=1;L<64;L++){
   if(pop(L)===4||C.some(i=>(L&bit(i))&&roles[i].length===2))continue;
   const cc=X.g.filter(e=>(L&mask[e])===mask[e]&&pairs[e].every(i=>roles[i].length===1)&&roles[pairs[e][0]][0]!==roles[pairs[e][1]][0]);
   if(cc.some(e=>occupied.includes(e)))continue;
   const use=[0,0];let ok=true;
   for(const e of cc){
    const branches=[0,1].filter(p=>{
     const w=(2*j+(p?9:3))%12;
     return pairs[e].every(i=>{
      const p1=exactDot(w,4),p2=exactDot(w,6);
      return (!p1||i===r.m||p1===2*side(u,i)-1)&&(!p2||i===k||p2===2*side(v,i)-1);
     });
    });
    if(branches.length!==1||use[branches[0]]){ok=false;break;}
    use[branches[0]]=mask[e];
   }
   if(!ok)continue;
   allowed.push(L);block[L]=use;edges[L]=cc.reduce((m,e)=>m|(1<<e),0);
  }
  domains.push(allowed);adj.push([]);
  for(const other of previous)link(other.idx,idx,(a,b)=>!(other.edges[a]&edges[b]));
  previous.push({idx,edges});
  const source=[6+j];if(j===1)source.push(12);if(j===4)source.push(5);
  for(const [sg,off] of [[0,0],[1,18]]){
   for(const i of source)link(idx,i+off,(L,m)=>(L&m)===m&&X.g.every(e=>!(edges[L]&(1<<e))||(m&mask[e])!==mask[e]));
   link(idx,off+6+(j+3)%6,(L,m)=>!(block[L][sg]&m));
  }
 }
 if(fix)domains[fix[0]]=domains[fix[0]].filter(m=>m===fix[1]);
 return search(domains,adj);
}




const counts=Object.fromEntries(["AA","AH","HA","HH"].map(fam=>[fam,[0,0,0,0,0,0]]));
const survivors=[];
const m=h;
for(const X of profiles(b))for(let v=1;v<31;v++){
 if(v&bit(b))continue;
 const cross=(w,r,S)=>w.g.filter(e=>pairs[e].every(i=>S.includes(i))&&pop(r&mask[e])===1);
 const xy=cross(X,v,C0),yx=cross(Y,v,C0);
 if(xy.length!==1||xy[0]!==find(a,h)||yx.some(e=>e!==find(a,d)&&!X.h.includes(e)))continue;
 const fam=(side(v,c)===side(v,a)?"A":"H")+(side(v,d)===side(v,a)?"A":"H");
 const ans=counts[fam], as=side(v,a), hs=1-as;
 ans[0]++;
 const xp=C.filter(i=>i!==b&&i!==m);
 for(let u=1;u<63;u++){
  if((u&bit(b))||(u&bit(m)))continue;
  const edges=cross(X,u,xp);
  if(edges.length<1||edges.length>2)continue;
  const cutX=[null,null];
  let ok=true;
  for(const e of edges){
   const w=pairs[e].find(i=>i!==k);
   if(!pairs[e].every(i=>i===k||side(v,i)===side(v,w))||cutX[1-side(v,w)]!==null){ok=false;break;}
   cutX[1-side(v,w)]=e;
  }
  if(!ok)continue;
  ans[1]++;
  const least=Array(2);
  if(fam==="AA"){least[as]=[null];least[hs]=["send"];}
  if(fam==="AH"){least[as]=[find(a,c),find(a,b)];least[hs]=[find(b,d),"send"];}
  if(fam==="HA"){least[as]=[null];least[hs]=["send"];}
  if(fam==="HH"){least[as]=[find(a,b)];least[hs]=["send"];}
  for(const r0 of least[0])for(const r1 of least[1]){
   if(typeof r0==="number"&&typeof r1==="number"&&pairs[r0].includes(b)&&pairs[r1].includes(b))continue;
   const p={m,X,v,u,cutX,op:side(u,a),fam,returns:[r0,r1]};
   ans[2]++;
   const hi=valid(p,1);if(!search(hi.d.slice(),hi.adj))continue;
   ans[3]++;
   const lo=valid(p,0);if(!search(lo.d.slice(),lo.adj))continue;
   ans[4]++;
   if(extend(p,lo,hi)){ans[5]++;survivors.push(p);}
  }
 }
}
const word=m=>C.filter(i=>m&bit(i)).map(i=>"ahbcdk"[i]).join("");
const allowedPalette=Array.from({length:63},(_,j)=>j+1).filter(m=>pop(m)!==4);
const records=survivors.map(p=>{
 const lo=valid(p,0),hi=valid(p,1);
 const V=allowedPalette.filter(m=>extend(p,lo,hi,[38,m])).map(word);
 const positiveX1=all.filter(m=>extend(p,lo,hi,[25,m])).map(word);
 const lowReplay=p.fam==="AH"?[0,1].map(s=>{const q=valid(p,s,true);return search(q.d,q.adj);}):null;
 return {fam:p.fam,cycle:p.X.g.map(e=>word(mask[e])),activity:p.X.h.map(e=>word(mask[e])),
   Yinside:word(p.v),Pinside:word(p.u),ahPhase:p.op?"+":"-",
   cuts:p.cutX.map(e=>e===null?null:word(mask[e])),
   returns:p.returns.map(e=>e===null?"any":e==="send"?"h-sender":word(mask[e])),
   V,positiveX1,lowReplay};
});
console.log(JSON.stringify({counts,records}));