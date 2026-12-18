// ES2022, no dependencies. Repeated-list exact C5 primary.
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
    return true;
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
    if(n===3&&a.z>=0)r.push(m);
  }
  return r;
}
// O=0, P=e_0, Q=e_60. Slot indices for the other two sites and
// whether the positive phase tangent points toward the third site.
const ix=[[null,0,1],[3,null,2],[4,5,null]];
const toward=[[null,1,0],[0,null,1],[1,0,null]];
const edge=[[null,0,1],[0,null,2],[1,2,null]];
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
    link(6*i+j,6*i+j+3,(x,y)=>{
      const u=(x|y)&central, n=pop(u);
      return n<=3||i===1&&w[1].z===w[0].m&&n===4&&(u|bit(w[1].z))===central;
    });
  }
  return {domain,ar};
}

const axis=[[null,0,2],[6,null,4],[8,10,null]];
function dot(a,b){
  const d=Math.min((a-b+12)%12,(b-a+12)%12);
  return d<3?1:d===3?0:-1;
}
function chart(z,i,j){
  const k=edge[i][j], e=z.es[k], f=(z.flip>>k)&1;
  return {v:e.v.map(v=>v<0?v:v^f),x:i<j?e.x:e.y,y:i<j?e.y:e.x};
}
function search(d,adj){
  const q=Array.from({length:d.length},(_,i)=>i);
  for(let i=0;i<q.length;i++){
    const a=q[i];if(!d[a].length)return false;
    for(const [b,f] of adj[a]){
      const v=d[b].filter(x=>d[a].some(y=>f(x,y)));
      if(!v.length)return false;
      if(v.length<d[b].length){d[b]=v;q.push(b);}
    }
  }
  let a=-1;
  for(let i=0;i<d.length;i++)if(d[i].length>1&&(a<0||d[i].length<d[a].length))a=i;
  if(a<0)return true;
  return d[a].some(x=>{const v=d.slice();v[a]=[x];return search(v,adj);});
}
// Return the side of a cut relative to a transverse third center.
function same(v,e){
  const t=pairs[e].map(h=>v[h]).filter(h=>h>=0);
  return t.length&&t.every(h=>h===t[0])?t[0]:-1;
}
function* fans(z){
  const w=z.w[2], a=chart(z,2,0), b=chart(z,2,1), c=chart(z,0,1);
  for(let rev=0;rev<2;rev++)for(let off=0;off<5;off++){
    const G=w.g.map((_,i)=>w.g[(off+(rev?5-i:i))%5]);
    function* next(T){
      if(T.length===5){
        if(!T.includes(5)||!T.includes(11)||
          ![1,7].some(t=>T.includes(t)))return;
        yield {G,T};
        return;
      }
      for(let t=T.length?T.at(-1):0;t<12;t++){
        if((t&1)&&T.includes(t))continue;
        if(pairs[G[T.length]].some(h=>{
          return [[a,8,10],[b,10,8]].some(([e,n,k])=>{
            const v=e.v[h], p=dot(t,n);
            if(v<0)return false;
            if(p)return p!==2*v-1;
            const q=e.y.find(x=>pairs[x].includes(h));
            return q!==undefined&&dot(t,k)!==(2*side(c,q)-1)*(2*v-1);
          });
        }))continue;
        yield* next([...T,t]);
      }
    }
    yield* next([]);
  }
}
// L=W-e0 is the tip across AW. W sees it at 180 degrees.

const small=Array.from({length:63},(_,k)=>k+1).filter(m=>pop(m)<=3);
function wordsAt(z,phase){
  const {domain:d,ar}=raw(z.w,z.es,z.flip,phase),out=[];
  function next(p,dom){
    const pos=12+p.length;
    if(pos===18){if(search(dom,ar))out.push(p);return;}
    for(const m of dom[pos]){
      const n=dom.slice();n[pos]=[m];
      if(search(n.slice(),ar))next([...p,m],n);
    }
  }
  next([],d);
  return out;
}
// T=W+e0 is the second primary of BW, with no hypothesis about
// the exterior across the equal-list edge AW.
function* exterior(z,fan,Q){
  const B=z.w[1],W=z.w[2], b=chart(z,1,2),low=pop(Q)<=3;
  const v=colors.map(h=>{
    if(h===W.m||!(Q&bit(h)))return -1;
    const sign=[...new Set(fan.T.filter((_,i)=>pairs[fan.G[i]].includes(h)).map(t=>dot(t,0)).filter(Boolean))];
    return sign.length===1?(1+sign[0])/2:-2;
  });
  if(v.includes(-2))return;
  const shared=colors.filter(h=>h!==B.m&&(Q&bit(h)));
  for(let m=0;m<1<<shared.length;m++){
    const u=colors.map(h=>shared.includes(h)?m>>shared.indexOf(h)&1:-1);
    const cuts=B.g.filter(e=>pairs[e].every(h=>u[h]>=0)&&u[pairs[e][0]]!==u[pairs[e][1]]);
    if(low&&cuts.length||!low&&(!cuts.length||cuts.length>2))continue;
    if(!low&&shared.length===5&&cuts.length!==2)continue;
    const sign=cuts.map(e=>same(b.v,e));
    if(sign.includes(-1)||new Set(sign).size!==sign.length)continue;
    if([0,1,2,3].some(j=>!colors.some(h=>(Q&bit(h))&&
       (u[h]<0||u[h]===j%2)&&(v[h]<0||v[h]===(j>>1)))))continue;
    yield {u,v,cuts,Q,low};
  }
}
function fourth(z,word,q,p){
  const B=z.w[1],W=z.w[2], b=chart(z,1,2), {domain:d,ar}=raw(z.w,z.es,z.flip,p);
  const side=(n,k)=>(1+(p?-1:1)*dot((n+3)%12,k))/2;
  const full=(m,Q,v,s)=>(m&Q)===m&&colors.every(h=>!(m&bit(h))||v[h]<0||v[h]===s);
  for(let j=0;j<6;j++){
    d[12+j]=d[12+j].filter(m=>m===word[j]);
    d.push(small.filter(m=>q.low&&pop(q.Q)===3?Boolean(m&~q.Q):(m&~q.Q)||pop(m)>=2));ar.push([]);
  }
  // B slot 1 and W slot 0 approach T.
  for(const [j,n,k,v] of [[7,2,6,q.v],[12,0,8,q.u]])
    d[j]=d[j].filter(m=>full(m,q.Q,v,side(n,k))&&q.cuts.every(e=>(m&pairMask(e))!==pairMask(e)));
  // T slot 4 approaches B and T slot 3 approaches W.
  for(const [j,n,k,x,m] of [[22,8,4,q.cuts,B.m],[21,6,10,[],W.m]]){
    const s=side(n,k), a=x.find(e=>same(b.v,e)===s);
    d[j]=d[j].filter(v=>a===undefined?full(v,63^bit(m),b.v,s):v===pairMask(a));
  }
  const dis=(a,b)=>!(a&b);
  const link=(i,j)=>{ar[i].push([j,dis]);ar[j].push([i,dis]);};
  for(let j=0;j<6;j++){link(18+j,18+(j+1)%6);link(18+j,6+j);link(18+j,12+j);}
  return search(d,ar);
}
const profilesC=colors.map(m=>{
  const ans=[], seen=new Set();
  for(const p of profiles[m]){
    if(seen.has(p.g.join()))continue;seen.add(p.g.join());
    const h=pairs.map((_,i)=>i).filter(e=>!p.g.includes(e)&&pairs[e].every(i=>i!==m));
    ans.push({m,z:-1,g:p.g,h});
  }
  return ans;
});
const a=profiles[5][0],stats=[0,0,0,0],ext={low:[0,0,0],high:[0,0,0]};
for(const bs of profiles.slice(0,5))for(const b of bs)for(const w of profilesC[a.m]){
 for(const e of options(a,b))
 for(const f of options(a,w).filter(q=>q.x.length===2&&q.y.length===2&&!pairs[q.x[0]].some(h=>pairs[q.x[1]].includes(h))))
 for(const g of options(b,w)){
   if(!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(w,f,g,f.y,g.y))continue;
   for(let flip=0;flip<8;flip++){
     stats[0]++;
     const z={w:[a,b,w],es:[e,f,g],flip}, X=wordsAt(z,0), Y=wordsAt(z,1);
     if(!X.length||!Y.length)continue;stats[1]++;
     const F=[...fans(z)];
     if(!F.length)continue;stats[2]++;stats[3]+=F.length;
     for(const fan of F)for(const p of X)for(const n of Y){
       const seen=p[0]|n[0];
       for(let Q=1;Q<64;Q++){
         if(pop(Q)===4||(Q&seen)!==seen)continue;
         for(const q of exterior(z,fan,Q)){
           const a=ext[q.low?"low":"high"];
           a[0]++;
           if(!fourth(z,p,q,0))continue;a[1]++;
           if(fourth(z,n,q,1))a[2]++;
         }
       }
     }
   }
 }
}
console.log(JSON.stringify({stats,ext}));