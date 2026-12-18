// ES2022, no dependencies. 1/1 third-list C5, assumed two high exteriors.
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
      return n<=3;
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
        if(!T.includes(3)||!T.includes(9)||![5,11].some(t=>T.includes(t))||
          ![1,7].some(t=>T.includes(t)))return;
        yield {G,T};
        return;
      }
      for(let t=T.length?T.at(-1)+1:0;t<12;t++){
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
function* outer(z,fan){
  const [A,,W]=z.w,{G,T}=fan;
  const ea=G[T.indexOf(3)], eb=G[T.indexOf(9)];
  const aw=chart(z,0,2);
  for(const m of pairs[ea].concat(pairs[eb])){
    const cut=pairs[ea].includes(m)?eb:ea, t=G[T.indexOf(3)]===cut?3:9;
    const w=colors.map(h=>{
      if(h===W.m||h===m)return -1;
      const s=T.filter((_,i)=>pairs[G[i]].includes(h)).map(t=>dot(t,6)).filter(Boolean);
      return !s.length||new Set(s).size>1?-8:(s[0]+1)/2;
    });
    if(w.includes(-8)||same(aw.v,cut)<0||dot(t,8)!==2*same(aw.v,cut)-1)continue;
    const shared=colors.filter(h=>h!==A.m&&h!==m);
    for(let u=1;u<(1<<shared.length)-1;u++){
      const a=colors.map(h=>shared.includes(h)?(u>>shared.indexOf(h))&1:-1);
      const s=A.g.filter(e=>pairs[e].every(h=>a[h]>=0)&&a[pairs[e][0]]!==a[pairs[e][1]]);
      if(s.length<1||s.length>2)continue;
      const arms=s.map(e=>same(aw.v,e));
      if(arms.includes(-1)||new Set(arms).size!==arms.length)continue;
      if(aw.x.some(e=>same(a,e)<0)||aw.y.some(e=>same(w,e)<0))continue;
      if([0,1,2,3].some(q=>!colors.some(h=>h!==m&&
         (a[h]<0||a[h]===q%2)&&(w[h]<0||w[h]===(q>>1)))))continue;
      yield {m,w,a,s,cut};
    }
  }
}
const small=Array.from({length:63},(_,k)=>k+1).filter(m=>pop(m)<=3);
function extended(z,fan,l,phase){
  const {domain:d,ar}=raw(z.w,z.es,z.flip,phase), [A,,W]=z.w;
  const aw=chart(z,0,2), {G,T}=fan;
  const sign=phase===0?1:-1;
  const toward=(n,k)=>(1+sign*dot((n+3)%12,k))/2;
  const full=(m,missing,v,s)=>!(m&bit(missing))&&colors.every(h=>!(m&bit(h))||v[h]<0||v[h]===s);
  const activity=[...l.s,l.cut];
  // Rows approaching L: transfer the other source's full side there.
  for(const [j,n,k,v] of [[2,4,0,l.w],[15,6,10,l.a]]){
    d[j]=d[j].filter(m=>full(m,l.m,v,toward(n,k))&&activity.every(e=>(m&pairMask(e))!==pairMask(e)));
  }
  for(let j=0;j<6;j++){
    d.push(small.filter(m=>pop(m)>=2||m&bit(l.m)));ar.push([]);
    const s=h=>{
      const p=T.filter((_,k)=>pairs[G[k]].includes(h)).map(t=>dot(t,2*j)||dot(t,(2*j+(phase?11:1))%12));
      return new Set(p).size===1?p[0]:0;
    };
    d[12+j]=d[12+j].filter(m=>{
      const v=colors.filter(h=>h!==W.m&&(m&bit(h))).map(s);
      return v.every(Boolean)&&(m&bit(W.m)||v.length===2&&v[0]+v[1]===0);
    });
  }
  // L -> A is 300 degrees (slot 5), L -> W is 0 degrees (slot 0).
  for(const [j,n,k,cuts,missing] of [[23,10,2,l.s,A.m],[18,0,8,[l.cut],W.m]]){
    const s=toward(n,k), e=cuts.find(x=>same(aw.v,x)===s);
    d[j]=d[j].filter(m=>e===undefined?full(m,missing,aw.v,s):m===pairMask(e));
  }
  const dis=(a,b)=>!(a&b);
  const link=(i,j)=>{ar[i].push([j,dis]);ar[j].push([i,dis]);};
  for(let j=0;j<6;j++){link(18+j,18+(j+1)%6);link(18+j,j);link(18+j,12+j);}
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
const a=profiles[5][0], stats=[0,0,0,0,0,0];
for(const bs of profiles.slice(0,5))for(const b of bs)for(const w of profilesC.flat().filter(x=>x.m!==a.m&&x.m!==b.m)){
  for(const e of options(a,b))for(const f of options(a,w).filter(q=>q.x.length===1))for(const g of options(b,w).filter(q=>q.x.length===1)){
    if(f.x[0]===g.x[0]||!vertex(a,e,f,e.x,f.x)||!vertex(b,e,g,e.y,g.x)||!vertex(w,f,g,f.y,g.y))continue;
    for(let flip=0;flip<8;flip++){
      stats[0]++;
      const z={w:[a,b,w],es:[e,f,g],flip};
      if([0,1].some(p=>{const q=raw(z.w,z.es,flip,p);return !search(q.domain,q.ar);}))continue;
      stats[1]++;
      for(const fan of fans(z)){
        stats[2]++;
        for(const l of outer(z,fan)){
          stats[3]++;
          if(!extended(z,fan,l,0))continue;stats[4]++;
          if(extended(z,fan,l,1))stats[5]++;
        }
      }
    }
  }
}
console.log(JSON.stringify(stats));