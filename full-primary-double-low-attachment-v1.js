// ES2022, no dependencies. Full W: actual local arms and exact exterior-low reduction.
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

const swing=(n,k,ph)=>(1+(ph===0?1:-1)*dot((n+3)%12,k))/2;
function same(v,e){const s=pairs[e].map(h=>v[h]).filter(x=>x>=0);return s.length&&s.every(x=>x===s[0])?s[0]:-1;}
function extension(c,input,tP,tip,ph){
 const {a,b,e,f,g}=c,w={m:-1};
 const i=tip===0?1:0, source=i===0?a:b, parent=i===0?f:g;
 const WL=2*tip,LW=(WL+6)%12,AL=i===0?4:2,LA=(AL+6)%12,AW=i===0?2:4,WA=i===0?8:10;
 const {D,roleA,roleW,x,m}=input;
 const gg=geomFor(e,f,g), {dom:d,adj}=model([a,b,w],[e,f,g],ph,gg);
 const full=(m,missing,v,s)=>(missing<0||!(m&bit(missing)))&&C.every(h=>!(m&bit(h))||v[h]<0||v[h]===s);
 const u=tP[ph];
 for(let j=0;j<6;j++){d[12+j]=d[12+j].filter(m=>m===u[j]);d.push(all.filter(p=>((p&~input.L)!==0)||!input.low&&pop(p)>=2));adj.push([]);}
 for(const [j,n,k,v] of [[6*i+AL/2,AL,LW,roleW],[12+tip,WL,LA,roleA]]){
   d[j]=d[j].filter(p=>(p&input.L)===p&&full(p,m,v,swing(n,k,ph))&&x.every(e=>(p&mask[e])!==mask[e]));
 }
 for(const [j,n,k,v,cut,missing] of [[18+LA/2,LA,AW,roleW.map((_,h)=>D[h]>=0?parent.v[h]:-1),x,source.m],[18+LW/2,LW,WA,parent.v,[],-1]]){
   const q=swing(n,k,ph), ar=cut.find(c=>same(parent.v,c)===q);
   d[j]=d[j].filter(m=>ar===undefined?full(m,missing,v,q):m===mask[ar]);
 }
 function ln(a,b){const f=(x,y)=>!(x&y);adj[a].push([b,f]);adj[b].push([a,f]);}
 for(let j=0;j<6;j++){ln(18+j,18+(j+1)%6);ln(18+j,i*6+j);ln(18+j,12+j);}
 return search(d,adj);
}

function evaluate(c,base,U,V){
 const dt=base.map(a=>a.slice()), D=c.D.slice();
 const lists=U.tP;
 for(const {args:{L}} of [U,V])for(const t of [3,9]){
    const p=C.filter(h=>!(L&bit(h))&&(D[h]&bit(t)));
    if(!p.length)return "no complementary ray";
    if(p.length===1)dt[p[0]].push(t);
 }
 const active=[...new Set(c.f.x.concat(c.g.x,lists.flat().filter(m=>pop(m)===2).map(m=>mask.indexOf(m))))];
 let changed=true;
 while(changed){
  changed=false;
  for(let t=0;t<12;t++){
   const p=C.filter(h=>D[h]&bit(t));
   if(!p.length)return "no support";
   if(p.length===1&&!dt[p[0]].includes(t)){dt[p[0]].push(t);changed=true;}
  }
  for(let t=0;t<2;t++)for(let j=0;j<6;j++){
   const obs=C.filter(h=>lists[t][j]&bit(h)),s=(p)=>dot(p,2*j)||dot(p,(2*j+(t===0?1:11))%12);
   const v=obs.map(h=>[...new Set(dt[h].map(s))]);
   if(v.some(a=>a.length>1))return "true straddle";
   if(v.length===2){
    for(let r=0;r<2;r++){
      if(!v[r].length)continue;
      const o=obs[r^1],m=D[o]&Array.from({length:12},(_,k)=>k).filter(k=>s(k)===-v[r][0]).reduce((u,k)=>u|bit(k),0);
      if(D[o]!==m){D[o]=m;changed=true;}
    }
   }
   if(v.length===3&&v.every(a=>a.length&&a[0]===v[0][0]))return "triple one side";
  }
  if(dt.some((a,h)=>a.some(t=>!(D[h]&bit(t)))))return "true ray excluded";
  const upper=pairs.map(([a,b],e)=>D[a]&D[b]&&!active.includes(e)?e:-1).filter(e=>e>=0);
  if(C.some(h=>upper.filter(e=>pairs[e].includes(h)).length<2))return "no robust degree";
  for(const {args:{L}} of [U,V])for(const t of [3,9]){
    const p=C.filter(h=>!(L&bit(h))&&(D[h]&bit(t)));
    if(!p.length)return "no complementary ray";
    if(p.length===1&&!dt[p[0]].includes(t)){dt[p[0]].push(t);changed=true;}
  }
 }
 return {D,dt};
}

function approach(o,ww,phase){
  const r=model([o.a,o.b,{m:-1}],[o.e,o.f,o.g],phase,geomFor(o.e,o.f,o.g));
  for(let j=0;j<6;j++)r.dom[12+j]=r.dom[12+j].filter(m=>m===ww[j]);
  const p=[];
  for(const a of r.dom[1])for(const b of r.dom[8]){
    const v=r.dom.slice();v[1]=[a];v[8]=[b];
    if(search(v,r.adj))p.push([a,b]);
  }
  return p;
}
function arms(menus){
  // At W on the A and B rims respectively: positive 150,210; negative 330,30.
  const T=[[5,7],[11,1]], D=C.map(()=>[]);
  for(let ph=0;ph<2;ph++)for(let i=0;i<2;i++){
    const m=menus.reduce((r,a)=>r&a[ph].reduce((s,p)=>s&p[i],63),63);
    for(const h of C)if(m&bit(h))D[h].push(T[ph][i]);
  }
  return D;
}
function exterior(c,word,trueDir,tip){
  const i=tip===0?1:0,source=i===0?c.a:c.b,parent=i===0?c.f:c.g;
  const normal=i===0?8:10, axis=2*tip;
  const support=C.map(h=>trueDir[h].some(t=>dot(t,normal))?1:-1);
  const allowed=C.map(h=>[...new Set(trueDir[h].map(t=>dot(t,axis)).filter(Boolean))]);
  const seen=word[0][tip]|word[1][tip], out=[];
  for(let L=1;L<64;L++){
    if((L&seen)!==seen||pop(L)===4||pop(L)<3)continue;
    const low=pop(L)===3;
    const v=C.map(h=>!(L&bit(h))?-1:allowed[h].length>1?-2:allowed[h].length?(1+allowed[h][0])/2:-1);
    if(v.includes(-2))continue;
    const shared=C.filter(h=>h!==source.m&&(L&bit(h)));
    for(let p=0;p<1<<shared.length;p++){
      const av=C.map(h=>shared.includes(h)?p>>shared.indexOf(h)&1:-1);
      const cuts=source.g.filter(e=>pairs[e].every(h=>av[h]>=0)&&av[pairs[e][0]]!==av[pairs[e][1]]);
      if(low&&cuts.length||!low&&(cuts.length>2||
        !cuts.length&&(!(L&bit(source.m))||v[source.m]>=0)))continue;
      const signs=cuts.map(e=>same(parent.v,e));
      if(signs.includes(-1)||new Set(signs).size!==signs.length)continue;
      if([0,1,2,3].some(k=>!C.some(h=>(L&bit(h))&&(av[h]<0||av[h]===k%2)&&(v[h]<0||v[h]===(k>>1)))))continue;
      const m=pop(L)===5?C.find(h=>!(L&bit(h))):-1;
      const x={m,L,x:cuts,roleA:av,roleW:v,D:support,low};
      if(extension(c,x,word,tip,0)&&extension(c,x,word,tip,1))out.push({args:x,tP:word});
    }
  }
  return out;
}
function activity(c,words){
  return [...new Set(c.f.x.concat(c.g.x,words.flat().filter(m=>pop(m)===2).map(m=>mask.indexOf(m))))];
}
function shape(A){
  if(A.length!==5)return false;
  const d=C.map(h=>A.filter(e=>pairs[e].includes(h)).length);
  const ends=C.filter(h=>d[h]===1);
  return d.filter(v=>v===2).length===4&&ends.length===2&&A.includes(find(...ends));
}
const a=profiles(5)[0], w={m:-1};
const stage=[0,0,0,0,0], bridge=[0,0,0], residual=[0,0,0,0], anomalies=[0,0,0];
for(let mb=0;mb<5;mb++)for(const b of profiles(mb))
for(const e of roles(a,b,true))for(const f of roles(a,w,false))for(const g of roles(b,w,false)){
  if(f.x.length!==2||g.x.length!==2||(mask[f.x[0]]&mask[f.x[1]])||(mask[g.x[0]]&mask[g.x[1]])||!covered(f,g,w))continue;
  if(!compatible(e,f,e.x,f.x)||!compatible(e,g,e.y,g.x))continue;
  const es=[e,f,g], centers=[a,b,w], req=new Set(f.x.concat(g.x));
  const loose={allowed:pairs.map((_,i)=>i).filter(i=>!req.has(i)),opposite:()=>true};
  stage[0]++;
  const p=model(centers,es,0,loose);if(!search(p.dom,p.adj))continue;stage[1]++;
  const n=model(centers,es,1,loose);if(!search(n.dom,n.adj))continue;stage[2]++;
  const z={p:{a,b,w,e,f,g},...geomFor(e,f,g)};
  const x=collect(model(centers,es,0,z)),y=collect(model(centers,es,1,z));
  const words=[];
  for(const u of x)for(const v of y)if(check(z,u,v))words.push([u,v]);
  if(!words.length)continue;
  stage[3]++;stage[4]+=words.length;
  const c={a,b,e,f,g,D:z.D,words};
  const N=words.map(u=>[approach(c,u[0],0),approach(c,u[1],1)]);
  const D=arms(N);
  const surviving=[];
  for(let i=0;i<words.length;i++){
    const U=words[i], H=activity(c,U).map(e=>mask[e]);
    if([0,3].some(j=>pop(U[0][j]|U[1][j])<3)||
       !H.some(e=>H.some(f=>!(e&f)&&H.includes(63^e^f)))){
      anomalies[0]++;continue;
    }
    const X=exterior(c,U,D,0),Y=exterior(c,U,D,3);
    for(const p of X)for(const q of Y){
      bridge[0]++;
      if(!p.args.low||!q.args.low){anomalies[1]++;continue;}
      bridge[1]++;
      const R=evaluate(c,D,p,q);
      if(typeof R==="string")continue;
      bridge[2]++;
      surviving.push({i,p,q,truth:R.dt});
    }
  }
  if(!surviving.length)continue;
  residual[0]++;
  const ii=[...new Set(surviving.map(x=>x.i))];
  residual[1]+=ii.length;
  const rays=arms(ii.map(i=>N[i]));
  for(const {i} of surviving){
    if(!shape(activity(c,words[i])))anomalies[2]++;
  }
  if(surviving.every(r=>C.every(h=>rays[h].length||r.truth[h].length)))residual[2]++;
  if(surviving.length===1)residual[3]++;
}
console.log(JSON.stringify({stage,bridge,residual,anomalies}));