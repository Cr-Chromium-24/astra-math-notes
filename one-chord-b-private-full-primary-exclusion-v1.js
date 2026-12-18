// ES2022, no dependencies. Necessary 3-row replay for a full primary of b-private YX.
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
function valid(r,ss,P0){
 const {X,v,u,cutX,op}=r, t=ss?1:-1, sv=op?1:-1, rrC=side(v,c)?1:-1;
 const d=[Y,X].flatMap(w=>Array.from({length:6},()=>all.filter(m=>(m&bit(w.m))||pop(m)===3||w.h.some(e=>mask[e]===m))));
 d.push(...Array.from({length:6},()=>all.filter(m=>pop(m)>=2)));
 const keep=(i,f)=>d[i]=d[i].filter(f);
 d[0]=t===sv?[pair(a,h)]:d[0].filter(m=>listed(m,SX)&&(m&bit(k))&&noMaskX(X,m));
 const receive=cutX;
 d[17]=[mask[receive[t===1?1:0]]];
 keep(9,m=>listed(m,SY)&&noMaskY(m)&&((m&bit(b))||X.h.some(e=>mask[e]===m&&pop(v&m)===1)));
 keep(16,m=>listed(m,SY)&&noMaskY(m)&&C0.every(i=>!(m&bit(i))||(side(v,i)?1:-1)===t));
 // y1 on Γ_Y approaches P: radial sign wrt Γ_X is -phase.
 keep(1,m=>Cspan.every(i=>!(m&bit(i))||(side(u,i)?1:-1)===-t));
 // x2 on Γ_X approaches P: radial sign wrt Γ_Y is +phase.
 keep(8,m=>!(m&bit(c))||t===-sv*rrC);
  for(const [j,e] of receive.entries())keep(8,m=>pairs[e].every(i=>!(m&bit(i))||(side(u,i)?1:-1)*(j?1:-1)===-t));
 const adj=Array.from({length:18},()=>[]),dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,f]);};
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
  link(6*i+j,6*i+(j+1)%6,dis);
  for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,dis);
 }
 if(P0)d[P0[0]]=d[P0[0]].filter(m=>m===P0[1]);
 return search(d,adj);
}
const ans=Object.fromEntries(["AA","AH","HA","HH"].map(x=>[x,[0,0,0,0]]));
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
  const p={X,v,u,cutX,op:side(u,a),fam};
  if(!valid(p,1))continue;
  ans[fam][2]++;
  if(!valid(p,0))continue;
  ans[fam][3]++;
  survivors.push(p);
 }
}
const word=m=>C.filter(i=>m&bit(i)).map(i=>"ahbcdk"[i]).join("");
const lists=(p,sg,i)=>all.filter(m=>valid(p,sg,[i,m])).map(word);
const records=survivors.map(p=>({
 robustPentagon:p.X.g.map(e=>word(mask[e])),
 activity:p.X.h.map(e=>word(mask[e])), isolate:word(bit(p.X.z)),
 Yinside:word(p.v), Pinside:word(p.u), incoming:p.cutX.map(e=>word(mask[e])),
 ahPhase:p.op?"+":"-",
 negative:{x1:lists(p,0,7),y5:lists(p,0,5)},
 positive:{x4:lists(p,1,10)}
}));
console.log(JSON.stringify({counts:ans,records}));