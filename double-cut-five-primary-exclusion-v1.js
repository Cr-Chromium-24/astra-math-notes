// Node 18+, no dependencies. Double-cut three-list primary: row and four true-contact test.
// 0=A, 1=B strict; 2=W spanning, exact five with a third list.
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
function model(w,es,phase){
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
      dom[q]=dom[q].filter(p=>full(p)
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



function dot(a,b){
  const d=Math.min((a-b+12)%12,(b-a+12)%12);
  return d<3?1:d===3?0:-1;
}
function fourContacts(w,f,g){
  // Angles are in units of 30 degrees, at W.  W-to-A is 240°, W-to-B is 300°.
  for(const a of [5,11])for(const b of [1,7]){
    const ts=[3,9,a,b]; // 90°,270° then one tangent of each parent radius.
    const places=ts.map(t=>w.g.filter(e=>pairs[e].every(h=>{
      const x=dot(t,8),y=dot(t,10);
      return (f.v[h]<0||x===0||x===2*f.v[h]-1)
          && (g.v[h]<0||y===0||y===2*g.v[h]-1);
    })));
    function inject(i,used){
      if(i===4)return true;
      return places[i].some(e=>!(used&bit(e))&&inject(i+1,used|bit(e)));
    }
    if(inject(0,0))return true;
  }
  return false;
}
const a=profiles(5)[0],res={};
const ps=C.map(profiles);
const wpro=C.map(m=>{
 const dict=new Map();
 for(const p of ps[m]){
  const t=mask.map((_,e)=>e).filter(e=>!p.g.includes(e)&&pairs[e].every(h=>h!==m));
  for(let z=-1;z<5;z++){
   const h=t.filter((_,j)=>j!==z);dict.set(h.join(),{m,h,g:p.g});
  }
 }
 return [...dict.values()];
});
for(let mb=0;mb<5;mb++)for(const b of ps[mb]){
 const ab=roles(a,b,true);
 for(const mw of C.filter(h=>h!==a.m&&h!==b.m)){
  const q={m:mw};
  for(const f of roles(a,q,false))for(const g of roles(b,q,false)){
   if(f.x.length===1&&g.x.length===1||f.x.length===2&&(mask[f.x[0]]&mask[f.x[1]])||g.x.length===2&&(mask[g.x[0]]&mask[g.x[1]])||!covered(f,g,q))continue;
   for(const e of ab){
    if(!compatible(e,f,e.x,f.x)||!compatible(e,g,e.y,g.x))continue;
    for(const w of wpro[mw]){
     if(f.x.concat(g.x).some(x=>!w.h.includes(x)))continue;
     const h=String(f.x.length)+g.x.length+(w.h.length===4?"P":"C"), centers=[a,b,w], charts=[e,f,g];
     if(!res[h])res[h]=[0,0,0];res[h][0]++;
     const p=model(centers,charts,0);if(!search(p.dom,p.adj))continue;
     const n=model(centers,charts,1);if(!search(n.dom,n.adj))continue;
     res[h][1]++;
     if(w.h.length===5&&fourContacts(w,f,g))res[h][2]++;
    }
   }
  }
 }
}
console.log(JSON.stringify(Object.fromEntries(Object.entries(res).sort(([a],[b])=>a.localeCompare(b)))));
