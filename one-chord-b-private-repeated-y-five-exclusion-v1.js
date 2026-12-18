// ES2022, no dependencies. Necessary signed three-row replay: P repeats Y.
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

const side=(r,i)=>r>>i&1, C0=[a,h,c,d], SX=63^bit(b), SY=63^bit(k);
const noMaskX=(X,m)=>mask.every((z,i)=>(m&z)!==z||X.g.includes(i));
const noMaskY=m=>mask.every((z,i)=>(m&z)!==z||Y.g.includes(i));
const listed=(m,list)=>!(m&~list);
const pair=(a,b)=>mask[find(a,b)];
function valid(r,ss){
 const {X,v,u,cutX,op}=r, t=ss?1:-1, sv=op?1:-1, rrC=side(v,c)?1:-1;
 const domains=[Y,X].flatMap(w=>Array.from({length:6},()=>all.filter(m=>(m&bit(w.m))||pop(m)===3||w.h.some(e=>mask[e]===m))));
 domains.push(...Array.from({length:6},()=>all.filter(m=>(m&bit(k))||pop(m)>=2)));
 const keep=(i,f)=>domains[i]=domains[i].filter(f);
 domains[0]=t===sv?[pair(a,h)]:domains[0].filter(m=>listed(m,SX)&&(m&bit(k))&&noMaskX(X,m));
 keep(1,m=>!(m&bit(k)));keep(8,m=>!(m&bit(k)));
 const receive=cutX;
 function signedDot(ray,base){
  const d=(ray-base+12)%12;
  if(d===3)return t;if(d===9)return -t;
  return d<3||d>9?1:-1;
 }

 // Only HH needs a ray-direction test: b has an actual pure-sector limit
 // and its actual incoming ab arm on Γ_P through Y.
 if(r.fam==="HH"){
  const pureB=sv*rrC===1?3:9;
  const armB=side(v,a)?11:5;
  for(let j=0;j<6;j++)keep(j,m=>!(m&bit(b))||signedDot(pureB,j*2)===signedDot(armB,j*2));
 }
 if(r.returns[ss]!==null)domains[16]=[mask[r.returns[ss]]];
 if(receive[ss]!==null)domains[17]=[mask[receive[ss]]];

 keep(9,m=>listed(m,SY)&&noMaskY(m)&&((m&bit(b))||X.h.some(e=>mask[e]===m)));
 keep(16,m=>listed(m,SY)&&noMaskY(m)&&C0.every(i=>!(m&bit(i))||(side(v,i)?1:-1)===t));
 // y1 on Γ_Y approaches P: radial sign wrt Γ_X is -phase.
 keep(1,m=>C0.every(i=>!(m&bit(i))||(side(u,i)?1:-1)===-t));
 // On x2 the surviving tangent is opposite ε τ_i in the phase coordinate.
 const adj=Array.from({length:18},()=>[]),dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,(m,n)=>f(n,m)]);};
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
  link(6*i+j,6*i+(j+1)%6,dis);
  for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,dis);
 }
 return {d:domains,adj};
}
 
const ans=Object.fromEntries(["AA","AH","HA","HH"].map(x=>[x,[0,0,0,0,0]]));
for(const X of profiles(b))for(let v=1;v<31;v++){
 if(v&bit(b))continue;
 const cross=(w,r)=>w.g.filter(e=>pairs[e].every(h=>C0.includes(h))&&pop(r&mask[e])===1);
 const ux=cross(X,v), tY=cross(Y,v);
 if(ux.length!==1||ux[0]!==find(a,h)||!tY.length)continue;
 const safe=tY.filter(e=>e!==find(a,d));
 if(safe.some(e=>!X.h.includes(e)))continue;
 const fam=(side(v,c)===side(v,a)?"A":"H")+(side(v,d)===side(v,a)?"A":"H");
 if(fam==="AA")continue; // Only b,h possible on one transverse branch, and bh is nonrobust at Y.
 ans[fam][0]++;
 for(let u=1;u<31;u++){
  if(u&bit(b)||side(u,a)!==side(u,h))continue;
  const e=cross(X,u);
  if(e.length<1||e.length>2)continue;
  const cutX=[null,null];
  let good=true;
  for(const q of e){const [i,j]=pairs[q];
   if(side(v,i)!==side(v,j)||cutX[1-side(v,i)]!==null){good=false;break;}
   cutX[1-side(v,i)]=q;
  }
  if(!good)continue;
  ans[fam][1]++;
  let phaseReturns=[[],[]];
  for(let z=0;z<2;z++){
   const allowed=C0.filter(i=>side(v,i)===z).concat(b);
   phaseReturns[z]=Y.g.filter(q=>pairs[q].every(i=>allowed.includes(i)));
  }
  if(fam==="HA")phaseReturns[side(v,a)]=[null]; // triangle side left generic
  if(fam==="HH")phaseReturns[side(v,h)]=phaseReturns[side(v,h)].filter(q=>!pairs[q].includes(b));
  for(const e of phaseReturns[0])for(const f of phaseReturns[1]){
   if(e!==null&&f!==null&&pairs[e].includes(b)&&pairs[f].includes(b))continue;
   const p={X,v,u,cutX,op:side(u,a),fam,returns:[e,f]};
   ans[fam][2]++;
   const hi=valid(p,1);if(!search(hi.d.slice(),hi.adj))continue;
   ans[fam][3]++;
   const lo=valid(p,0);if(!search(lo.d.slice(),lo.adj))continue;
   ans[fam][4]++;
   
  }
 }
}
console.log(JSON.stringify(ans));
