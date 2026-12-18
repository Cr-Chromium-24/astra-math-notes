// ES2022, no dependencies. Necessary two-sign replay for all repeating-X exact-five primaries.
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
function valid(r,ss){
 const {X,v,u,cutX,op}=r, t=ss?1:-1, sv=op?1:-1, rrC=side(v,c)?1:-1;
 const domains=[Y,X].flatMap(w=>Array.from({length:6},()=>all.filter(m=>(m&bit(w.m))||pop(m)===3||w.h.some(e=>mask[e]===m))));
 domains.push(...Array.from({length:6},()=>all.filter(m=>(m&bit(b))||pop(m)>=2)));
 const keep=(i,f)=>domains[i]=domains[i].filter(f);
 domains[0]=t===sv?[pair(a,h)]:domains[0].filter(m=>listed(m,SX)&&(m&bit(k))&&noMaskX(X,m));
 keep(1,m=>!(m&bit(b)));keep(8,m=>!(m&bit(b)));
 const receive=cutX;
 function signedDot(ray,base){
  const d=(ray-base+12)%12;
  if(d===3)return t;if(d===9)return -t;
  return d<3||d>9?1:-1;
 }
 if(r.returnPair){
  const pureB=sv*rrC===1?3:9, ca=(pureB+6)%12;
  const sharedT=r.protected?11:5, privateT=(sharedT+6)%12;
  const dirs=C.map(i=>i===b&&side(v,c)===side(v,d)?[pureB,privateT]:i===c?[ca]:[]);
  for(const i of pairs[r.returnPairIndex])dirs[i].push(sharedT);
  for(let j=0;j<6;j++)keep(j,m=>C.every(i=>!(m&bit(i))||dirs[i].length<2||dirs[i].every(q=>signedDot(q,j*2)===signedDot(dirs[i][0],j*2))));
  if(ss===r.protected)domains[16]=[r.returnPair];
 }
 domains[17]=[mask[receive[t===1?1:0]]];
 keep(9,m=>listed(m,SY)&&noMaskY(m)&&((m&bit(b))||X.h.some(e=>mask[e]===m&&pop(v&m)===1)));
 keep(16,m=>listed(m,SY)&&noMaskY(m)&&C0.every(i=>!(m&bit(i))||(side(v,i)?1:-1)===t));
 // y1 on Γ_Y approaches P: radial sign wrt Γ_X is -phase.
 keep(1,m=>Cspan.every(i=>!(m&bit(i))||(side(u,i)?1:-1)===-t));
 // On x2 the surviving tangent is opposite ε τ_i in the phase coordinate.
 for(const [j,e] of receive.entries())keep(8,m=>pairs[e].every(i=>!(m&bit(i))||(side(u,i)?1:-1)*(j?1:-1)===-t));
 const adj=Array.from({length:18},()=>[]),dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,(m,n)=>f(n,m)]);};
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
  link(6*i+j,6*i+(j+1)%6,dis);
  for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,dis);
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
 for(const [j,e] of cutX.entries())for(const i of pairs[e])rays[i].push(j?1:7);
 const occupied=[find(a,h),...cutX], previous=[];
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
      return (!p1||p1===2*side(u,i)-1)&&(!p2||i===k||p2===2*side(v,i)-1);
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

const ans=Object.fromEntries(["AA","AH","HA","HH"].map(x=>[x,[0,0,0,0,0,0]]));
const survivors=[];
for(const X of profiles(b))for(let v=1;v<31;v++){
 if(v&bit(b))continue;
 const cut=w=>w.g.filter(e=>pairs[e].every(h=>C0.includes(h))&&pop(v&mask[e])===1);
 const ux=cut(X), tY=cut(Y);
 if(ux.length!==1||ux[0]!==find(a,h)||!tY.length)continue;
 const safe=tY.filter(e=>e!==find(a,d));
 if(safe.some(e=>!X.h.includes(e)))continue;
 const fam=(side(v,c)===side(v,a)?"A":"H")+(side(v,d)===side(v,a)?"A":"H");
 ans[fam][0]++;
 for(let u=1;u<63;u++){
  if(u&bit(b)||side(u,a)!==side(u,h))continue;
  const e=X.g.filter(z=>pop(mask[z]&u)===1);
  if(e.length!==2||mask[e[0]]&mask[e[1]])continue;
  const cutX=[0,1].map(j=>e.find(z=>pairs[z].every(i=>i===k||side(v,i)===1-j)));
  if(cutX.some(z=>z===undefined)||cutX[0]===cutX[1])continue;
  ans[fam][1]++;
  for(const pp of [0,1]){
 
if(side(v,c)===side(v,d)&&pp!==side(v,c))continue;
for(const q of Y.g.filter(e=>pairs[e].every(i=>i!==b&&side(v,i)===pp)) ){
 
 const p={X,v,u,cutX,op:side(u,a),fam,protected:pp,returnPair:mask[q],returnPairIndex:q};
 ans[fam][2]++;
  const hi=valid(p,1);if(!search(hi.d.slice(),hi.adj))continue;
  ans[fam][3]++;
  const lo=valid(p,0);if(!search(lo.d.slice(),lo.adj))continue;
  ans[fam][4]++;
  if(extend(p,lo,hi)){ans[fam][5]++;survivors.push(p);}
 }
 }
 }
}

const word=m=>C.filter(i=>m&bit(i)).map(i=>"ahbcdk"[i]).join("");
const results=survivors.map(p=>{
 const lo=valid(p,0),hi=valid(p,1);
 function lists(i){return all.filter(m=>extend(p,lo,hi,[i,m])).map(word);}
 return {
  robustPentagon:p.X.g.map(e=>word(mask[e])),
  activity:p.X.h.map(e=>word(mask[e])), isolate:word(bit(p.X.z)),
  Yinside:word(p.v), Pinside:word(p.u),
  incoming:p.cutX.map(e=>word(mask[e])), ahPhase:p.op?"+":"-",
  Yreturn:word(p.returnPair), returnPhase:p.protected?"+":"-",
  positive:{x0:lists(24),x4:lists(28)}
 };
});
console.log(JSON.stringify({counts:ans,results}));
