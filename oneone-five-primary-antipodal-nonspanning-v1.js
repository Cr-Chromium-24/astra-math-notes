// Node 18+, no dependencies. Single-cut third-list five-primary; nonspanning cusp test.
// 0=A, 1=B strict; 2=W nonspanning, exact five with a third list.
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
      p.push({m,g,h});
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
    if(i===2)return pop(p)===3||a.h.some(x=>mask[x]===p);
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
      dom[q]=dom[q].filter(p=>full(p)&&mask.every((x,i)=>(p&x)!==x||geom.allowed.includes(i))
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
    link(6*i+j,6*i+j+3,(p,q)=>pop((p|q)&center)<=3);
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
 const W=C.filter(h=>h!==w.m), P=f.x[0], Q=g.x[0];
 const sideOf=(h,t,n)=>{
   const S=n===0?f:g, other=n===0?g:f, cut=S.x[0];
   const axis=n===0?8:10, othAxis=n===0?10:8;
   if(S.v[h]<0)return true;
   const r=dot(t,axis);
   if(r!==0)return r===2*S.v[h]-1;
   if(!pairs[cut].includes(h))return true;
   return (2*side(e,cut)-1)*(2*S.v[h]-1)===dot(t,othAxis);
 };
 const base=C.map(h=>{
   if(!W.includes(h))return 0;
   let ans=0;for(let a=0;a<12;a++)if(sideOf(h,a,0)&&sideOf(h,a,1))ans|=bit(a);
   return ans;
 });
 const mayG=arr=>pairs.map((_,i)=>i).filter(i=>!w.h.includes(i)&&Boolean(arr[pairs[i][0]]&arr[pairs[i][1]]));
 const H=geomPs[w.m].filter(p=>p.g.every(i=>!w.h.includes(i))).map(p=>p.g);
 const ham=allowed=>H.some(p=>p.every(i=>allowed.includes(i)));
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
 return {allowed:mayG(base),ham,base,opposite:sector};
}
const geomPs=C.map(profiles);
const specs=C.map(m=>{
 const ans=new Map();
 for(const h of pairs.keys()){
   if(pairs[h].includes(m))continue;
   for(let k=h+1;k<pairs.length;k++){
     if(pairs[k].includes(m)||(mask[h]&mask[k]))continue;
     ans.set([h,k].join(),{m,h:[h,k],type:"matching"});
   }
 }
 for(const p of geomPs[m]){
   const x=p.h.slice().sort((a,b)=>a-b),key=x.join();
   ans.set(key,{m,h:x,type:"path"});
 }
 return [...ans.values()];
});
const a=geomPs[5][0],result={},out=[];
for(let mb=0;mb<5;mb++)for(const b of geomPs[mb]){
 const ab=roles(a,b,true);
 for(const mw of C.filter(h=>h!==a.m&&h!==b.m)){
  const target={m:mw};
  for(const f of roles(a,target,false))for(const g of roles(b,target,false)){
   if(f.x.length!==1||g.x.length!==1||f.x[0]===g.x[0]||!covered(f,g,target))continue;
   for(const e of ab){
    if(!compatible(e,f,e.x,f.x)||!compatible(e,g,e.y,g.x))continue;
    for(const w of specs[mw]){
     if(f.x.concat(g.x).some(x=>!w.h.includes(x)))continue;
     if(!result[w.type])result[w.type]=[0,0,0,0];result[w.type][0]++;
     const z=geomFor(w,e,f,g);
     if(!z.ham(z.allowed))continue;
     result[w.type][1]++;
     const p=model([a,b,w],[e,f,g],0,z);
     if(!search(p.dom,p.adj))continue;result[w.type][2]++;
     const n=model([a,b,w],[e,f,g],1,z);
     if(!search(n.dom,n.adj))continue;result[w.type][3]++;
     out.push({w,e,f,g,a,b,z,p,n});
    }
   }
  }
 }
}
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

const pairCounts={matching:[0,0],path:[0,0]};
for(const c of out){
 const p=collect(c.p),n=collect(c.n), stats=pairCounts[c.w.type];
 for(const a of p)for(const b of n){
  stats[0]++;
  const T=a[0]|b[0],L=a[3]|b[3];
  const contradiction=[3,9].some(t=>{
   const hs=C.filter(i=>c.z.base[i]&bit(t));
   if(hs.length!==2)return false;
   const P=bit(hs[0])|bit(hs[1]);
   if((T&P)!==P||(L&P)!==P)return false;
   // Upward tangent: positive phase at slot 0 and negative at slot 3 forbidden.
   // Downward tangent: reverse the two phases.
   const barred=t===3?(a[0]|b[3]):(b[0]|a[3]);
   return Boolean(barred&P);
  });
  if(!contradiction)stats[1]++;
 }
}
console.log(JSON.stringify({profiles:result,pairs:pairCounts}));
