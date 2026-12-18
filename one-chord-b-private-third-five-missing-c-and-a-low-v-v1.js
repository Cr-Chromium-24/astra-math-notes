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
function valid(r,ss){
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
const XD=C.map(()=>[]);
 for(const i of [a,h])XD[i].push(op?3:9);
 for(const [j,e] of receive.entries())if(e!==null)for(const i of pairs[e])XD[i].push(j?1:7);
 for(let j=0;j<6;j++)keep(6+j,m=>C.every(i=>!(m&bit(i))||XD[i].every(q=>signedDot(q,j*2)===signedDot(XD[i][0],j*2))));
 const dirs=C.map(i=>i===b&&side(v,c)===side(v,d)?[pureB]:i===c?[ca]:[]);
 for(const [j,e] of r.returns.entries())if(e!==null){
  for(const i of e==="send"?[pMiss]:pairs[e])dirs[i].push(j?11:5);
 }
 for(let j=0;j<6;j++)keep(j,m=>C.every(i=>!(m&bit(i))||dirs[i].length<2||dirs[i].every(q=>signedDot(q,j*2)===signedDot(dirs[i][0],j*2))));


 if(r.returns[ss]==="send")keep(16,m=>m&bit(pMiss));
 else if(r.returns[ss]!==null)domains[16]=[mask[r.returns[ss]]];
 if(r.bFree===ss)keep(16,m=>!(m&bit(b)));
 if(receive[ss]!==null)domains[17]=[mask[receive[ss]]];
 else keep(17,m=>listed(m,SX)&&noMaskX(X,m));
 keep(9,m=>listed(m,SY)&&noMaskY(m)&&((m&bit(b))||X.h.some(e=>mask[e]===m&&pop(v&m)===1)));
 keep(16,m=>listed(m,SY)&&noMaskY(m)&&C0.every(i=>!(m&bit(i))||(side(v,i)?1:-1)===t));
 // y1 on Γ_Y approaches P: radial sign wrt Γ_X is -phase.
 keep(1,m=>C.filter(i=>i!==b&&i!==pMiss).every(i=>!(m&bit(i))||(side(u,i)?1:-1)===-t));
 // On x2 the surviving tangent is opposite ε τ_i in the phase coordinate.
 for(const [j,e] of receive.entries())if(e!==null)keep(8,m=>pairs[e].every(i=>!(m&bit(i))||(side(u,i)?1:-1)*(j?1:-1)===-t));

 const adj=Array.from({length:18},()=>[]),dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,(m,n)=>f(n,m)]);};
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
  link(6*i+j,6*i+(j+1)%6,dis);
  for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,dis);
 }
 return {d:domains,adj};
}
 

function fitsPalette(lo,hi,L){
 return [lo,hi].every(net=>{
  const d=net.d.slice();
  for(const i of [5,10])d[i]=d[i].filter(m=>(m&L)===m);
  return search(d,net.adj);
 });
}
function makeV(p,L){
 const m=L===63?6:C.find(i=>!(L&bit(i)));
 const {X,v,fam}=p, op=1-p.op, xp=C.filter(i=>i!==b&&i!==m);
 const cross=(r)=>X.g.filter(e=>pairs[e].every(i=>xp.includes(i))&&pop(r&mask[e])===1);
 const out=[];
 for(let u=1;u<63;u++){
  if((u&bit(b))||(u&bit(m))||(a!==m&&side(u,a)!==op)||(h!==m&&side(u,h)!==op))continue;
  let ok=true;
  const e=cross(u);
  if(e.length<1||e.length>2)continue;
  const cutX=[null,null];
  for(const q of e){const i=pairs[q].find(i=>i!==k);
   if(!pairs[q].every(j=>j===k||side(v,i)===side(v,j))||cutX[1-side(v,i)]!==null){ok=false;break;}
   cutX[1-side(v,i)]=q;
  }
  if(!ok)continue;

  if(m===b){
   for(const pp of [0,1]){
    if(side(v,c)===side(v,d)&&pp!==side(v,c))continue;
    for(const q of Y.g.filter(e=>pairs[e].every(i=>i!==b&&side(v,i)===pp))){
     const returns=[null,null];returns[pp]=q;
     if(side(v,c)===side(v,d))returns[1-pp]="send";
     out.push({m,X,v,u,op,cutX,fam,returns});
    }
   }
   continue;
  }
  if(fam==="AA"&&m!==h)continue;
  let opts=[[],[]];
  for(let z=0;z<2;z++){
   const allowed=C0.filter(i=>side(v,i)===z).concat(b);
   if(fam==="AA"&&allowed.length>3||fam==="HA"&&z===side(v,a)){opts[z]=[null];continue;}
   const local=fam==="HH"&&m!==a&&z===side(v,h)?allowed.filter(i=>i!==b):allowed;
   opts[z]=Y.g.filter(q=>pairs[q].every(i=>i!==m&&local.includes(i)));
   if(local.includes(m))opts[z].push("send");
  }
  for(const r0 of opts[0])for(const r1 of opts[1]){
   if(typeof r0==="number"&&typeof r1==="number"&&pairs[r0].includes(b)&&pairs[r1].includes(b))continue;
   out.push({m,X,v,u,op,cutX,fam,returns:[r0,r1]});
  }
 }
 return out;
}
function joinPhase(pNet,vNet){
 const d=[...pNet.d,...vNet.d.slice(12)],adj=Array.from({length:24},()=>[]);
 const refl=i=>i<12?6*Math.floor(i/6)+(6-i%6)%6:i+6;
 for(let i=0;i<12;i++)d[refl(i)]=d[refl(i)].filter(m=>vNet.d[i].includes(m));
 for(const [net,map] of [[pNet,i=>i],[vNet,refl]])for(let i=0;i<18;i++)for(const [j,f] of net.adj[i])if(i<j){
  const q=map(i),r=map(j);adj[q].push([r,f]);adj[r].push([q,(m,n)=>f(n,m)]);
 }
 return {d,adj};
}
function signedCouple(p,L){
 const lo=valid(p,0),hi=valid(p,1);
 const list=makeV(p,L), out=[];
 for(const r of list){
  const vh=valid(r,1),vl=valid(r,0);
  const nl=joinPhase(lo,vh), nh=joinPhase(hi,vl);
  if(!search(nh.d.slice(),nh.adj)||!search(nl.d.slice(),nl.adj))continue;
  out.push(r);
 }
 return out;
}

function run(chosen){
const counts=Object.fromEntries(["AH","HA","HH"].map(x=>[x,[0,0,0,0,0,0]]));
const survivors=[];
for(const m of [chosen])for(const X of profiles(b))for(let v=1;v<31;v++){
 if(v&bit(b))continue;
 const cross=(w,r,S)=>w.g.filter(e=>pairs[e].every(h=>S.includes(h))&&pop(r&mask[e])===1);
 const ux=cross(X,v,C0), tY=cross(Y,v,C0);
 if(ux.length!==1||ux[0]!==find(a,h)||!tY.length)continue;
 const safe=tY.filter(e=>e!==find(a,d));
 if(safe.some(e=>!X.h.includes(e)))continue;
 const fam=(side(v,c)===side(v,a)?"A":"H")+(side(v,d)===side(v,a)?"A":"H");
 if(fam==="AA"&&m!==h)continue;
 const ans=counts[fam];
 ans[0]++;
 const xp=C.filter(i=>i!==b&&i!==m);
 for(let u=1;u<63;u++){
  if((u&bit(b))||(u&bit(m))||(m!==a&&m!==h&&side(u,a)!==side(u,h)))continue;
  const e=cross(X,u,xp);
  if(e.length<1||e.length>2)continue;
  const cutX=[null,null];
  let good=true;
  for(const q of e){const i=pairs[q].find(i=>i!==k);
   if(!pairs[q].every(j=>j===k||side(v,i)===side(v,j))||cutX[1-side(v,i)]!==null){good=false;break;}
   cutX[1-side(v,i)]=q;
  }
  if(!good)continue;
  ans[1]++;
  let choices=[[],[]];
  for(let z=0;z<2;z++){
   const allowed=C0.filter(i=>side(v,i)===z).concat(b);
   // Leave either triangle (AA/HA) side unconstrained beyond robust local palette.
   if(allowed.length>3&&fam==="AA"||fam==="HA"&&z===side(v,a)){choices[z]=[null];continue;}
   // In HH with a retained, the opposite branch to ab is b-free.
   const local=fam==="HH"&&m!==a&&z===side(v,h)?allowed.filter(i=>i!==b):allowed;
   choices[z]=Y.g.filter(q=>pairs[q].every(i=>i!==m&&local.includes(i)));
   if(local.includes(m))choices[z].push("send");
  }
  for(const e of choices[0])for(const f of choices[1]){
   if(typeof e==="number"&&typeof f==="number"&&pairs[e].includes(b)&&pairs[f].includes(b))continue;
   const p={m,X,v,u,cutX,op:side(u,a===m?h:a),fam,returns:[e,f]};
   ans[2]++;
   const hi=valid(p,1);if(!search(hi.d.slice(),hi.adj))continue;
   ans[3]++;
   const lo=valid(p,0);if(!search(lo.d.slice(),lo.adj))continue;
   ans[4]++;
   if(Array.from({length:63},(_,i)=>i+1).some(L=>pop(L)!==4&&fitsPalette(lo,hi,L))){ans[5]++;survivors.push(p);}
  }
 }
}

const result={counts,originalMenus:survivors.length,lowPalettes:0,highPalettes:0,reflectedMenus:0,negativeJoins:0,positiveJoins:0,bothJoins:0,lowPrimaryTypes:{ahk:0,hbc:0,hbk:0,bck:0}};
for(const p of survivors){
 const lo=valid(p,0),hi=valid(p,1);
 for(let L=1;L<64;L++)if(pop(L)!==4&&fitsPalette(lo,hi,L)){
  if(pop(L)<5){
   result.lowPalettes++;
   const XH=p.X.h;
   if(L===(bit(a)|bit(h)|bit(k))&&XH.includes(find(a,k))&&XH.includes(find(h,k)))result.lowPrimaryTypes.ahk++;
   if(L===(bit(h)|bit(b)|bit(c))&&XH.includes(find(h,c)))result.lowPrimaryTypes.hbc++;
   if(L===(bit(h)|bit(b)|bit(k))&&XH.includes(find(h,k)))result.lowPrimaryTypes.hbk++;
   if(L===(bit(b)|bit(c)|bit(k))&&XH.includes(find(c,k)))result.lowPrimaryTypes.bck++;
   continue;
  }
  result.highPalettes++;
  const palette=(net)=>{
   const domains=net.d.slice();
   for(const j of [5,10])domains[j]=domains[j].filter(m=>(m&L)===m);
   return {d:domains,adj:net.adj};
  };
  // A menu's physical near-V lists must also lie in this very L in the joins.
  const l=palette(lo),r=palette(hi);
  for(const q of makeV(p,L)){
   result.reflectedMenus++;
   const neg=joinPhase(l,valid(q,1)),pos=joinPhase(r,valid(q,0));
   const N=search(neg.d,neg.adj),P=search(pos.d,pos.adj);
   if(N)result.negativeJoins++;
   if(P)result.positiveJoins++;
   if(N&&P)result.bothJoins++;
  }
 }
}
return result;
}
console.log(JSON.stringify({missingC:run(c),missingA:run(a)}));