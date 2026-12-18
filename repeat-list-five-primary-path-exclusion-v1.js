// ES2022, no dependencies. Repeated-list exact active P5 primary.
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
function roles(a,b,twoStrict){
  const s=C.filter(h=>h!==a.m&&h!==b.m), l=[];
  for(let bits=1;bits<(1<<s.length)-1;bits++){
    const v=C.map(h=>s.includes(h)?(bits>>s.indexOf(h))&1:-1);
    const cut=p=>p.g.filter(q=>pairs[q].every(x=>v[x]>=0)&&v[pairs[q][0]]!==v[pairs[q][1]]);
    const x=cut(a),y=twoStrict?cut(b):[];
    if(!x.length||x.length>2)continue;
    if(twoStrict&&(!y.length||y.length>2||x.some(q=>!b.h.includes(q))||y.some(q=>!a.h.includes(q))))continue;
    l.push({v,x,y});
  }
  return l;
}
const side=(r,p)=>r.v[pairs[p][0]]>=0?r.v[pairs[p][0]]:r.v[pairs[p][1]];
function compatible(x,y,px,py){
  const good=(r,c)=>c.every(q=>{
    const s=pairs[q].map(h=>r.v[h]).filter(b=>b>=0);
    return s.length>0&&s.every(b=>b===s[0]);
  })&&(c.length<2||side(r,c[0])!==side(r,c[1]));
  return good(x,py)&&good(y,px);
}
function covered(f,g,w){
  for(const x of [0,1])for(const y of [0,1])
    if(!C.some(h=>h!==w.m&&(f.v[h]<0||f.v[h]===x)&&(g.v[h]<0||g.v[h]===y)))return false;
  return true;
}
const slot=[[null,0,1],[3,null,2],[4,5,null]];
const toward=[[null,1,0],[0,null,1],[1,0,null]];
const edge=[[null,0,1],[0,null,2],[1,2,null]];
function model(w,es,phase,geom){
  const dom=w.flatMap((a,i)=>Array.from({length:6},()=>all.filter(p=>{
    if(p&bit(a.m))return true;
    if(i===2)return a.h.some(x=>mask[x]===p);
    return pop(p)===3||a.h.some(e=>mask[e]===p);
  })));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const k=3-i-j,q=6*i+slot[i][j],s=toward[i][j]^phase, chart=es[edge[i][j]], third=es[edge[k][j]];
    const present=p=>!(p&bit(w[j].m));
    // Use full side filters only when the third site is strict.
    const full=p=>present(p)&&C.every(h=>!(p&bit(h))||third.v[h]<0||third.v[h]===s);
    if(i===2){
      const arm=chart.x.find(h=>side(third,h)===s);
      dom[q]=arm===undefined?dom[q].filter(full):[mask[arm]];
    }else if(j===2){
      // At W the other strict parent gives full sides.  A true forward arm
      // forbids one limiting tangent for each of its two actual hues.
      const f=es[edge[i][2]], e=es[0];
      dom[q]=dom[q].filter(p=>full(p)&&w[2].h.every(h=>(p&mask[h])!==mask[h])
        &&f.x.every(c=>pairs[c].every(h=>!(p&bit(h))||(side(e,c)^(f.v[h]^1))===s)));
    }else{
      const arm=(i<j?chart.y:chart.x).find(h=>side(third,h)===s);
      dom[q]=arm===undefined?dom[q].filter(p=>present(p)&&Boolean(p&bit(w[i].m))):[mask[arm]];
    }
  }

  const adj=Array.from({length:18},()=>[]);
  function link(i,j,test){adj[i].push([j,test]);adj[j].push([i,test]);}
  const disj=(m,n)=>(m&n)===0;
  for(let j=0;j<6;j++)for(let i=0;i<3;i++){
    link(6*i+j,6*i+(j+1)%6,disj);
    for(let k=i+1;k<3;k++)link(6*i+j,6*k+j,disj);
  }

  for(let i=0;i<3;i++)for(let j=0;j<3;j++){
    const center=63^bit(w[i].m);
    link(6*i+j,6*i+j+3,(p,q)=>{
      const u=(p|q)&center;
      return pop(u)<=3||i===1&&w[1].z===w[0].m&&pop(u)===4&&(u|bit(w[1].z))===center;
    });
  }
  for(let j=0;j<3;j++)link(12+j,15+j,(p,q)=>geom.opposite(j,p|q,phase));
  return {dom,adj};
}
function search(d,adj){
    const q=Array.from({length:d.length},(_,i)=>i);
    for(let k=0;k<q.length;k++){
      const i=q[k];if(!d[i].length)return false;
      for(const [j,test] of adj[i]){
        const keep=d[j].filter(n=>d[i].some(m=>test(m,n)));
        if(!keep.length)return false;
        if(keep.length<d[j].length){d[j]=keep;q.push(j);}
      }
    }
    let j=-1;
    for(let i=0;i<d.length;i++)if(d[i].length>1&&(j<0||d[i].length<d[j].length))j=i;
    if(j<0)return true;
    return d[j].some(m=>{const z=d.slice();z[j]=[m];return search(z,adj);});
  }




function dot(a,b){const d=Math.min((a-b+12)%12,(b-a+12)%12);return d<3?1:d===3?0:-1;}
function geomFor(w,e,f,g){
 const W=C.filter(h=>h!==w.m);
 const sideOf=(h,t,n)=>{
   const S=n===0?f:g;
   const axis=n===0?8:10, othAxis=n===0?10:8;
   if(S.v[h]<0)return true;
   const r=dot(t,axis);
   if(r!==0)return r===2*S.v[h]-1;
   return S.x.filter(cut=>pairs[cut].includes(h)).every(cut=>(2*side(e,cut)-1)*(2*S.v[h]-1)===dot(t,othAxis));
 };
 const base=C.map(h=>{
   if(!W.includes(h))return 0;
   let ans=0;for(let a=0;a<12;a++)if(sideOf(h,a,0)&&sideOf(h,a,1))ans|=bit(a);
   return ans;
 });
 const sector=(j,q,phase)=>{
   for(const t of [(2*j+3)%12,(2*j+9)%12]){
     const av=W.filter(h=>!(q&bit(h))&&(base[h]&bit(t))&&[0,1].every(n=>{
       const S=n===0?f:g, axis=n===0?8:10;
       if(S.v[h]<0||dot(t,axis)!==0)return true;
       const p=dot((t+(phase===0?1:11))%12,axis);
       return p===2*S.v[h]-1;
     }));
     if(!av.length)return false;
   }
   return true;
 };
 // Perturbed-sector sign test above is only used if t is an axis perpendicular;
 // then t+/-30 (or the infinitesimal corresponding sign) has the same side.
 return {opposite:sector};
}
const geomPs=C.map(profiles);
function collect(model){
 const out=[];
 function f(d){
  const q=Array.from({length:18},(_,i)=>i);
  for(let k=0;k<q.length;k++){
   const i=q[k];if(!d[i].length)return;
   for(const [j,test] of model.adj[i]){
    const t=d[j].filter(x=>d[i].some(y=>test(y,x)));
    if(!t.length)return;
    if(t.length<d[j].length){d[j]=t;q.push(j);}
   }
  }
  let k=-1;
  for(let j=12;j<18;j++)if(d[j].length>1&&(k<0||d[j].length<d[k].length))k=j;
  if(k<0){if(search(d,model.adj))out.push(d.slice(12).flat());return;}
  for(const h of d[k]){const z=d.slice();z[k]=[h];f(z);}
 }
 f(model.dom.slice());return out;
}


const specs=C.map(m=>{
  const out=new Map();
  for(const p of geomPs[m]){
    const a=pairs.map((_,i)=>i).filter(i=>!p.g.includes(i)&&!pairs[i].includes(m));
    for(const q of a){
      const h=a.filter(i=>i!==q);
      out.set(h.join(),{m,g:p.g,h});
    }
  }
  return [...out.values()];
});
function path(w){
  const h=C.filter(x=>x!==w.m);
  const adj=x=>w.h.filter(e=>pairs[e].includes(x)).map(e=>pairs[e].find(y=>y!==x));
  const p=[h.find(x=>adj(x).length===1)];
  while(p.length<5)p.push(adj(p.at(-1)).find(x=>!p.includes(x)));
  return p;
}
function same(v,e){
  const x=pairs[e].map(h=>v[h]).filter(h=>h>=0);
  return x.length&&x.every(v=>v===x[0])?x[0]:-1;
}
function* exterior(c,mid,p,n){
  const {b,w,g}=c, seen=p[0]|n[0];
  for(let T=1;T<64;T++){
    if(pop(T)===4||(T&seen)!==seen)continue;
    const low=pop(T)<=3, shared=C.filter(h=>h!==b.m&&(T&bit(h)));
    const attached=C.filter(h=>h!==w.m&&h!==mid&&(T&bit(h)));
    for(let i=0;i<1<<attached.length;i++){
      const v=C.map(h=>attached.includes(h)?i>>attached.indexOf(h)&1:-1);
      for(let j=0;j<1<<shared.length;j++){
        const u=C.map(h=>shared.includes(h)?j>>shared.indexOf(h)&1:-1);
        const cuts=b.g.filter(e=>pairs[e].every(h=>u[h]>=0)&&u[pairs[e][0]]!==u[pairs[e][1]]);
        if(low&&cuts.length||!low&&(cuts.length>2||!cuts.length&&(!(T&bit(b.m))||v[b.m]>=0)))continue;
        if(!low&&shared.length===5&&cuts.length!==2)continue;
        const roles=cuts.map(e=>same(g.v,e));
        if(roles.includes(-1)||new Set(roles).size!==roles.length)continue;
        if([0,1,2,3].some(i=>!C.some(h=>(T&bit(h))&&
           (u[h]<0||u[h]===i%2)&&(v[h]<0||v[h]===(i>>1)))))continue;
        yield {T,low,v,u,cuts};
      }
    }
  }
}
function fourth(c,mid,word,l,phase){
  const {a,b,w,e,f,g,z}=c,{dom:d,adj}=model([a,b,w],[e,f,g],phase,z),{T,low,v,u,cuts}=l;
  const full=(m,L,v,s)=>(m&L)===m&&C.every(h=>!(m&bit(h))||v[h]<0||v[h]===s);
  const side=(n,k)=>(1+(phase?-1:1)*dot((n+3)%12,k))/2;
  const reverse=g.v.map((v,h)=>h===mid?-1:v);
  for(let j=0;j<6;j++){
    d[12+j]=d[12+j].filter(m=>m===word[j]);
    d.push(all.filter(m=>low&&pop(T)===3?Boolean(m&~T):(m&~T)||pop(m)>=2));adj.push([]);
  }
  // B slot 1 and W slot 0 approach T.
  for(const [j,n,k,V] of [[7,2,6,v],[12,0,8,u]])
    d[j]=d[j].filter(m=>full(m,T,V,side(n,k))&&cuts.every(e=>(m&mask[e])!==mask[e]));
  // T slot 4 approaches B and T slot 3 approaches W.
  const s=side(8,4), arm=cuts.find(e=>same(g.v,e)===s);
  d[22]=d[22].filter(m=>arm===undefined?full(m,63^bit(b.m),reverse,s):m===mask[arm]);
  d[21]=d[21].filter(m=>full(m,63^bit(w.m),g.v,side(6,10)));
  const dis=(m,n)=>!(m&n), link=(i,j)=>{adj[i].push([j,dis]);adj[j].push([i,dis]);};
  for(let j=0;j<6;j++){link(18+j,18+(j+1)%6);link(18+j,6+j);link(18+j,12+j);}
  return search(d,adj);
}
const a=geomPs[5][0], profilesCount=[0,0,0], ext={low:[0,0,0],high:[0,0,0]};
let wordPairs=0;
for(let mb=0;mb<5;mb++)for(const b of geomPs[mb]){
  const ab=roles(a,b,true), target={m:a.m};
  for(const f of roles(a,target,false))for(const g of roles(b,target,false)){
    if(f.x.length!==2||(mask[f.x[0]]&mask[f.x[1]])||!covered(f,g,target))continue;
    for(const e of ab){
      if(!compatible(e,f,e.x,f.x)||!compatible(e,g,e.y,g.x))continue;
      for(const w of specs[a.m]){
        if(f.x.concat(g.x).some(x=>!w.h.includes(x)))continue;
        profilesCount[0]++;
        const z=geomFor(w,e,f,g);
        const p=collect(model([a,b,w],[e,f,g],0,z));
        if(!p.length)continue;profilesCount[1]++;
        const n=collect(model([a,b,w],[e,f,g],1,z));
        if(!n.length)continue;profilesCount[2]++;
        const c={a,b,w,e,f,g,z}, mid=path(w)[2];
        for(const u of p)for(const v of n){
          wordPairs++;
          for(const l of exterior(c,mid,u,v)){
            const x=ext[l.low?"low":"high"];
            x[0]++;if(!fourth(c,mid,u,l,0))continue;x[1]++;
            if(fourth(c,mid,v,l,1))x[2]++;
          }
        }
      }
    }
  }
}
console.log(JSON.stringify({profiles:profilesCount,wordPairs,ext}));