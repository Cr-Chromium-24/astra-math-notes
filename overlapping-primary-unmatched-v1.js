// Node 18+, no dependencies. Necessary-row exclusion for unmatched with overlapping distinct cuts.
// 0=A, 1=B are strict; 2=W is an exact five-primary with a third list.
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
function possible(w,es,phase,projection){
  const P=mask[es[1].x[0]],Q=mask[es[2].x[0]],union=P|Q,hub=P&Q;
  const dom=w.flatMap((a,i)=>Array.from({length:6},()=>all.filter(p=>{
    if(p&bit(a.m))return true;
    if(i===2)return pop(p)===3||pop(p)===2&&(p&union)===p;
    return pop(p)===3||a.h.some(e=>mask[e]===p);
  })));
  const active=[P,Q];
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){
    const k=3-i-j,q=6*i+slot[i][j],s=toward[i][j]^phase, chart=es[edge[i][j]], third=es[edge[k][j]];
    const present=p=>!(p&bit(w[j].m));
    // Use full side filters only when the third site is strict.
    const full=p=>present(p)&&C.every(h=>!(p&bit(h))||third.v[h]<0||third.v[h]===s);
    if(i===2){
      const arm=chart.x.find(h=>side(third,h)===s);
      dom[q]=arm===undefined?dom[q].filter(full):[mask[arm]];
    }else if(j===2){
      dom[q]=dom[q].filter(p=>full(p)&&active.every(a=>(p&a)!==a));
    }else{
      const arm=(i<j?chart.y:chart.x).find(h=>side(third,h)===s);
      dom[q]=arm===undefined?dom[q].filter(p=>present(p)&&Boolean(p&bit(w[i].m))):[mask[arm]];
    }
  }

  if(projection){
    const {direction, pure}=projection;
    for(let j=0;j<6;j++)dom[12+j]=dom[12+j].filter(p=>{
      if(pop(p)!==2||!(p&hub)||(p&bit(w[2].m)))return true;
      const other=C.find(h=>bit(h)===(p^hub));
      return pure[other].every(v=>dot(v,2*j)*dot(direction,2*j)<=0);
    });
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
  function search(d){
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
    return d[j].some(m=>{const z=d.slice();z[j]=[m];return search(z);});
  }
  return search(dom);
}
// Directions numbered in units of 30 degrees.  W-to-A and W-to-B are 8 and 10.
function dot(a,b){const s=Math.min((a-b+12)%12,(b-a+12)%12);return s<3?1:s===3?0:-1;}
function pureDirections(w,f,g){
  const p=C.map(()=>[]);
  for(let j=0;j<6;j++){
    const a=dot(2*j,8)>0?1:0,b=dot(2*j,10)>0?1:0;
    const h=C.filter(x=>x!==w.m&&(f.v[x]<0||f.v[x]===a)&&(g.v[x]<0||g.v[x]===b));
    if(h.length===1)p[h[0]].push(2*j);
  }
  return p;
}
const a=profiles(5)[0], result=[0,0,0,0];
for(let mb=0;mb<5;mb++)for(const b of profiles(mb)){
  const ab=roles(a,b,true);
  for(const mw of C.filter(h=>h!==a.m&&h!==b.m)){
    const w={m:mw};
    for(const f of roles(a,w,false))for(const g of roles(b,w,false)){
      if(f.x.length!==1||g.x.length!==1)continue;
      const P=mask[f.x[0]],Q=mask[g.x[0]];
      if(P===Q||!(P&Q)||!covered(f,g,w))continue;
      for(const e of ab){
        if(!compatible(e,f,e.x,f.x)||!compatible(e,g,e.y,g.x))continue;
        result[0]++;
        const bases=[a,b,w],charts=[e,f,g];
        if(!possible(bases,charts,0))continue;
        result[1]++;
        if(!possible(bases,charts,1))continue;
        result[2]++;
        const pure=pureDirections(w,f,g);
        for(let direction=0;direction<12;direction++){
          const p={direction,pure};
          if(possible(bases,charts,0,p)&&possible(bases,charts,1,p)){result[3]++;break;}
        }
      }
    }
  }
}
console.log(JSON.stringify(result));
