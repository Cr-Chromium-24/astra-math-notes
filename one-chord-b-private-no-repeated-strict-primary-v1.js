// Standard ES2022, no dependencies. Finite necessary model for a repeated strict primary.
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

const core=[a,h,c,d], same=[...core,k], AH=find(a,h), AD=find(a,d);
const domain=Array.from({length:32},(_,i)=>i).filter(v=>!(v&bit(b)));
const strict=profiles(b);
const role=(v,i)=>(v>>i)&1;
const cross=(G,v,S)=>G.filter(e=>pairs[e].every(i=>S.includes(i))&&pop(v&mask[e])===1);
const matching=ee=>ee.length===2&&!(mask[ee[0]]&mask[ee[1]]);
const active=(p,ee)=>ee.every(e=>p.h.includes(e));
const side=(e,v,sg)=>pairs[e].every(i=>i===k||role(v,i)===sg);
function orient(ee,v){ // Opposite radial signs towards Y, which retains all but k.
 const inside=ee.find(e=>side(e,v,1)), outside=ee.find(e=>side(e,v,0));
 return inside!==undefined&&outside!==undefined&&inside!==outside?[outside,inside]:null;
}
function tableau(P,Q,xx,ww,phase){
 const d=[Y,P,Q].flatMap(w=>Array.from({length:6},()=>all.filter(m=>(m&bit(w.m))||pop(m)===3||w.h.some(e=>mask[e]===m))));
 // At W the positive x_2 tangent points toward Y; at X the positive w_5 tangent points away.
 d[8]=[mask[ww[phase]]];d[17]=[mask[xx[1-phase]]];
 const adj=Array.from({length:18},()=>[]), dis=(a,b)=>!(a&b);
 const link=(i,j,f)=>{adj[i].push([j,f]);adj[j].push([i,f]);};
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){
  link(6*i+j,6*i+(j+1)%6,dis);
  for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,dis);
 }
 return search(d,adj);
}
const n=[0,0,0]; // graph necessities, sign-compatible necessities, surviving signed rows
for(const expected of [0,1])for(const R of domain)for(const S of domain){
 if(role(R,a)===role(R,h)||role(S,a)===role(S,h))continue;
 const ry=cross(Y.g,R,core), sy=cross(Y.g,S,core);
 if(ry.some(e=>sy.includes(e)))continue;
 for(const T of domain){
  if(role(T,a)!==expected||role(T,h)!==expected)continue;
  for(const P of strict){
   const py=cross(P.g,R,core), pq=cross(P.g,T,same);
   if(py.length!==1||py[0]!==AH||!matching(pq)||!active(P,ry.filter(e=>e!==AD)))continue;
   for(const Q of strict){
    const qy=cross(Q.g,S,core), qp=cross(Q.g,T,same);
    if(qy.length!==1||qy[0]!==AH||!matching(qp)||!active(Q,sy.filter(e=>e!==AD)))continue;
    if(!active(Q,pq)||!active(P,qp))continue;
    n[0]++;
    const xx=orient(pq,R), ww=orient(qp,S);
    if(!xx||!ww)continue;
    n[1]++;
    for(const phase of [0,1])if(tableau(P,Q,xx,ww,phase))n[2]++;
   }
  }
 }
}
console.log(JSON.stringify(n));
