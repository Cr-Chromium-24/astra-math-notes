// Plain ES2022. Run: node strict-triangle-outer-v3.js.
const colors = [0,1,2,3,4,5], pairs=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
const bit=i=>1<<i;
const pop=m=>m.toString(2).replaceAll("0","").length;
const pairMask=e=>pairs[e].reduce((m,i)=>m|bit(i),0);
const index=(a,b)=>pairs.findIndex(([u,v])=>(u===a&&v===b)||(u===b&&v===a));
function* orders(a) {
  if(!a.length){yield [];return;}
  for(const x of a)for(const p of orders(a.filter(y=>y!==x)))yield [x,...p];
}
// Every pentagon and its complementary pentagon minus the two edges at an isolate.
const profiles=colors.map(m=>{
  const cs=colors.filter(i=>i!==m), first=cs[0], p=[];
  for(const tail of orders(cs.slice(1))){
    if(tail[0]>tail.at(-1))continue;
    const cycle=[first,...tail], g=cycle.map((v,j)=>index(v,cycle[(j+1)%5]));
    for(const z of cs){
      const h=pairs.map((_,e)=>e).filter(e=>!g.includes(e)&&pairs[e].every(i=>i!==m&&i!==z));
      p.push({m,z,g,h});
    }
  }
  return p;
});
function options(a,b){
  const shared=colors.filter(i=>i!==a.m&&i!==b.m), r=[];
  for(let m=1;m<1<<(shared.length-1);m++){
    const v=colors.map(i=>{const j=shared.indexOf(i);return j<0?-1:(m>>(shared.length-1-j))&1;});
    const cross=p=>p.g.filter(e=>pairs[e].every(i=>v[i]>=0)&&v[pairs[e][0]]!==v[pairs[e][1]]);
    const x=cross(a), y=cross(b);
    if(x.length>=1&&x.length<=2&&y.length>=1&&y.length<=2&&x.every(e=>b.h.includes(e))&&y.every(e=>a.h.includes(e)))r.push({v,x,y});
  }
  return r;
}
const side=(f,e)=>pairs[e].map(i=>f.v[i]).find(s=>s>=0);
function vertex(a,e,f,x,y){
  if(x.some(t=>y.includes(t)))return false;
  // Four open joint quadrants; a missing role is unrestricted.
  for(const c of [0,1])for(const d of [0,1]){
    if(!colors.some(i=>i!==a.m&&(e.v[i]<0||e.v[i]===c)&&(f.v[i]<0||f.v[i]===d)))return false;
  }
  const test=(e,f,x)=>{
    const sides=x.map(t=>pairs[t].map(i=>f.v[i]).filter(s=>s>=0));
    if(sides.some(s=>s.length===2&&s[0]!==s[1]))return false;
    if(sides.length===2)return sides[0][0]!==sides[1][0]&&!pairs[x[0]].some(h=>h!==a.z&&pairs[x[1]].includes(h));
    const priv=colors.find(i=>i!==a.m&&e.v[i]<0);
    return priv!==undefined&&f.v[priv]!==sides[0][0];
  };
  return test(e,f,x)&&test(f,e,y);
}
function lists(a){
  const r=[];
  for(let m=1;m<64;m++){
    const n=pop(m);
    if(n>3)continue;
    if(m&bit(a.m)){r.push(m);continue;}
    if(n===2&&a.h.some(e=>pairMask(e)===m)){r.push(m);continue;}
    if(n===3&&a.g.filter(e=>(pairMask(e)&m)===pairMask(e)).length<2)r.push(m);
  }
  return r;
}
// O=0, P=e_0, Q=e_60. Slot indices for the other two sites and
// whether the positive phase tangent points toward the third site.
const ix=[[null,0,1],[3,null,2],[4,5,null]];
const toward=[[null,1,0],[0,null,1],[1,0,null]];
const edge=[[null,0,1],[0,null,2],[1,2,null]];
const unusedOpposite=[[2,5],[1,4],[0,3]];
function raw(w,es,flip,offset){
  const domain=w.flatMap(a=>Array.from({length:6},()=>lists(a)));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const k=3-i-j, q=ix[i][j], e=edge[i][j], f=edge[k][j];
    const cuts=i<j?es[e].y:es[e].x;
    const s=toward[i][j]^offset;
    const x=cuts.find(t=>(side(es[f],t)^((flip>>f)&1))===s);
    domain[6*i+q]=x!==undefined?[pairMask(x)]:
      domain[6*i+q].filter(m=>(m&bit(w[i].m))&&!(m&bit(w[j].m))&&colors.every(h=>!(m&bit(h))||es[f].v[h]<0||(es[f].v[h]^((flip>>f)&1))===s));
  }
  const ar=Array.from({length:18},()=>[]);
  const link=(i,j,p)=>{ar[i].push([j,p]);ar[j].push([i,p]);};
  const disjoint=(x,y)=>(x&y)===0;
  for(let j=0;j<6;j++)for(let i=0;i<3;i++){
    link(6*i+j,6*i+(j+1)%6,disjoint);
    for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,disjoint);
  }
  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const central=63^bit(w[i].m);
    const hasWitness=w.some((a,k)=>k!==i&&a.m!==w[i].z);
    link(6*i+j,6*i+j+3,(x,y)=>{
      const u=(x|y)&central, n=pop(u);
      return n<=3||(n===4&&!hasWitness&&(u|bit(w[i].z))===central);
    });
  }
  return {domain,ar};
}
function jointly(w,es,flip,highMask){
  const p=raw(w,es,flip,0),n=raw(w,es,flip,1);
  const d=[...p.domain,...n.domain];
  const adj=[...p.ar,...n.ar.map(l=>l.map(([j,f])=>[j+18,f])),[],[],[]];
  const corners=[[2,15,0,2],[5,10,0,1],[7,12,1,2]];
  for(let i=0;i<3;i++){
    const [s,t,u,v]=corners[i], k=36+i;
    const low=Array.from({length:63},(_,j)=>j+1).filter(m=>pop(m)===3);
    const high=[63]; // unrestricted other exterior corner
    d.push((highMask>>i)&1?high:low);
    for(const j of [s,t,s+18,t+18]){
      adj[j].push([k,(m,z)=>(m&z)===m]);
      adj[k].push([j,(z,m)=>(m&z)===m]);
    }
  }
  function solve(d){
    const q=Array.from({length:39},(_,i)=>i);
    for(let x=0;x<q.length;x++){
      const i=q[x];if(!d[i].length)return null;
      for(const [j,f] of adj[i]){
        const z=d[j].filter(y=>d[i].some(x=>f(x,y)));
        if(!z.length)return null;
        if(z.length<d[j].length){d[j]=z;q.push(j);}
      }
    }
    let k=-1;
    for(let i=0;i<39;i++)if(d[i].length>1&&(k<0||d[i].length<d[k].length))k=i;
    if(k<0)return d.flat();
    for(const x of d[k]){const c=d.slice();c[k]=[x];const s=solve(c);if(s)return s;}
    return null;
  }
  return solve(d);
}
function consistentArmProducts(es,flip){
  const dirs=[[0,1,2],[1,0,2],[2,0,1]];
  const [e,f,g]=es, rev=x=>({...x,x:x.y,y:x.x});
  const tests=[[e,f,g],[f,e,rev(g)],[g,rev(e),rev(f)]];
  const flips=(flip&1)^((flip>>1)&1)^((flip>>2)&1);
  for(const [m,p,q] of tests)for(const x of m.x)for(const y of m.y)
    for(const i of pairs[x])if(pairs[y].includes(i)&&
      (m.v[i]^side(p,x)^side(q,y)^flips)!==1)return false;
  return true;
}
const result=Array(8).fill(0), details=[];
for(const bs of profiles)for(const cs of profiles){
  const a=profiles[5][0];
  for(const b of bs)for(const c of cs){
    if(new Set([a.m,b.m,c.m]).size<3)continue;
    for(const e of options(a,b))for(const f of options(a,c))for(const g of options(b,c)){
      if(!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(c,f,g,f.y,g.y))continue;
      const w=[a,b,c],es=[e,f,g];
      for(let flip=0;flip<8;flip++){
        if(!consistentArmProducts(es,flip))continue;
        for(let m=0;m<8;m++){
          const r=jointly(w,es,flip,m);
          if(r){result[m]++;if(details.length<4)details.push({m,w,es,flip,r});}
        }
      }
    }
  }
}
console.log(JSON.stringify({result,details}));
