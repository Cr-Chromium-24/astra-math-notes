// ES2022, no dependencies. Necessary model for a full-six primary with unequal strict parents.
// 0=A, 1=B strict; 2=W full. This three-row checker classifies reception and matching.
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
    if(i===2)return pop(p)>=2;
    if(p&bit(a.m))return true;
    return pop(p)===3||a.h.some(e=>mask[e]===p);
  })));
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const k=3-i-j,q=6*i+slot[i][j],s=toward[i][j]^phase, chart=es[edge[i][j]], third=es[edge[k][j]];
    const present=p=>w[j].m<0||!(p&bit(w[j].m));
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
    const center=i===2?63:63^bit(w[i].m), lim=i===2?4:3;
    link(6*i+j,6*i+j+3,(p,q)=>pop((p|q)&center)<=lim);
  }
  for(let j=0;j<3;j++)link(12+j,15+j,(p,q)=>geom.opposite(j,p|q,phase));
  return {dom,adj};
}
function search(d,adj){
    const q=Array.from({length:18},(_,i)=>i);
    for(let k=0;k<q.length;k++){
      const i=q[k];if(!d[i].length)return false;
      for(const [j,test] of adj[i]){
        const keep=d[j].filter(n=>d[i].some(m=>test(m,n)));
        if(!keep.length)return false;
        if(keep.length<d[j].length){d[j]=keep;q.push(j);}
      }
    }
    let j=-1;
    for(let i=0;i<18;i++)if(d[i].length>1&&(j<0||d[i].length<d[j].length))j=i;
    if(j<0)return true;
    return d[j].some(m=>{const z=d.slice();z[j]=[m];return search(z,adj);});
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


function dot(a,b){const d=Math.min((a-b+12)%12,(b-a+12)%12);return d<3?1:d===3?0:-1;}
function geomFor(e,f,g){
 function possible(h,t,n){
  const S=n===0?f:g,v=S.v[h];
  if(v<0)return true;
  const axis=n===0?8:10,other=n===0?10:8,d=dot(t,axis);
  if(d)return d===2*v-1;
  const arm=S.x.find(i=>pairs[i].includes(h));
  return arm===undefined||dot(t,other)===(2*side(e,arm)-1)*(2*v-1);
 }
 const D=C.map(h=>Array.from({length:12},(_,t)=>t).filter(t=>possible(h,t,0)&&possible(h,t,1)).reduce((a,t)=>a|bit(t),0));
 const geom=pairs.map((p,i)=>i).filter(i=>Boolean(D[pairs[i][0]]&D[pairs[i][1]]));
 const allowed=geom.filter(i=>!f.x.includes(i)&&!g.x.includes(i));
 const sector=(j,q,p)=>{
  const ret=[];
  for(const t of [(2*j+3)%12,(2*j+9)%12]){
   const av=C.filter(h=>{
    if(q&bit(h)||!(D[h]&bit(t)))return false;
    return [0,1].every(n=>{
     const v=(n===0?f:g).v[h],axis=n===0?8:10;
     return v<0||dot(t,axis)||dot((t+(p===0?1:11))%12,axis)===2*v-1;
    });
   });
   if(!av.length)return null;
   if(av.length===1)ret.push([av[0],t]);
  }
  return ret;
 };
 return {D,allowed,geom,sector,opposite:(j,q,p)=>sector(j,q,p)!==null};
}
function check(z,x,y){
 const {p,D,allowed,geom}=z,{a,b,w,e,f,g}=p;
 const Pset=new Set(f.x.concat(g.x));
 for(const m of [...x,...y])if(pop(m)===2)Pset.add(mask.indexOf(m));

 const G=geom.filter(k=>!Pset.has(k));
 const observers=x.concat(y).reduce((r,m)=>r|m,0);
 if(C.some(h=>G.filter(k=>pairs[k].includes(h)).length<(h!==a.m&&h!==b.m||observers&bit(h)||Array.from(Pset).some(k=>pairs[k].includes(h))?2:1)))return false;
 return true;
}

const first=[0,0,0], filtered=[0,0,0], violations=[0,0];
const a=profiles(5)[0], w={m:-1};
for(let mb=0;mb<5;mb++)for(const b of profiles(mb))
 for(const e of roles(a,b,true))for(const f of roles(a,w,false))for(const g of roles(b,w,false)){
  if(f.x.length!==2||g.x.length!==2||(mask[f.x[0]]&mask[f.x[1]])||(mask[g.x[0]]&mask[g.x[1]])||!covered(f,g,w))continue;
  if(!compatible(e,f,e.x,f.x)||!compatible(e,g,e.y,g.x))continue;
  const es=[e,f,g], centers=[a,b,w], req=new Set(f.x.concat(g.x));
  const loose={allowed:pairs.map((_,i)=>i).filter(i=>!req.has(i)),opposite:()=>true};
  first[0]++;
  const p=model(centers,es,0,loose);if(!search(p.dom,p.adj))continue;
  first[1]++;
  const n=model(centers,es,1,loose);if(!search(n.dom,n.adj))continue;
  first[2]++;
  const z={p:{a,b,w,e,f,g},...geomFor(e,f,g)};
  const x=collect(model(centers,es,0,z)),y=collect(model(centers,es,1,z));
  if(x.length&&y.length)filtered[0]++;
  let any=false;
  for(const u of x)for(const v of y)if(check(z,u,v)){
    any=true;filtered[2]++;
    if(f.x.filter(i=>g.x.includes(i)).length!==1)violations[0]++;
    const H=[...new Set([...req].map(i=>mask[i]).concat(u.concat(v).filter(p=>pop(p)===2)))];
    if(!H.some(p=>H.some(q=>!(p&q)&&H.includes(63^p^q))))violations[1]++;
  }
  if(any)filtered[1]++;
 }
console.log(JSON.stringify({first,filtered,violations}));
