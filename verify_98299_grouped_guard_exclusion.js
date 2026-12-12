// Profile 98299. Standalone JS, no floating geometry.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
const V=[1,2,4,8,16,32], all=63, el=m=>V.filter(i=>m&i);
const name=m=>el(m).map(i=>V.indexOf(i)+1).join("");
const pairs=V.flatMap(i=>V.filter(j=>i<j).map(j=>i|j));
const T=V.flatMap(i=>V.filter(j=>i<j).flatMap(j=>V.filter(k=>j<k).map(k=>i|j|k)));
const F=98299;
  const ok=Array(64).fill(false);
  T.forEach((t,j)=>ok[t]=!!(F&(1<<j)));
  const cuts=T.filter(t=>(t&1)&&!ok[t]&&!ok[all^t]);
  check(T.filter(t=>!ok[t]).map(name).join(" ")==="125 256 346 356 456","mask");
  check(cuts.map(name).join(" ")==="125","split");
  // Common rooted residual edges, star test, and triangle in each root's
  // four-vertex link after deleting the other end of the candidate pair.
  const common=S=>pairs.filter(p=>!(p&S)&&el(S).every(i=>ok[p|i]));
  const star=L=>V.some(i=>L.every(p=>p&i));
  const E=pairs.filter(p=>!star(common(p))&&el(p).every(i=>
    T.some(t=>!(t&p)&&el(t).every(j=>ok[i|(t^j)]))));
  const edge=Array(64).fill(0);
  E.forEach((p,j)=>edge[p]=1<<j);
  const G=Array.from({length:64},(_,S)=>E.reduce((s,p)=>(p&S)===p?s|edge[p]:s,0)); const induced=S=>G[S];
  function connected(S,g){
    let r=S&-S;
    for(let k=0;k<6;k++)for(const p of E)if((g&edge[p])&&(r&p))r|=p;
    return r===S;
  }
  check(T.every(t=>star(common(t))),"no triple list");
  check(E.map(name).join(" ")==="12 13 14 15 23 24 25 34 36 46 56","pair lists");
  check(common(17).map(name).join(" ")==="23 24 34","common link of 15");
  for(const i of [4,8]){
    const L5=pairs.filter(p=>!(p&(16|i))&&ok[16|p]);
    check(!T.some(t=>el(t).every(j=>L5.includes(t^j))),"5 link after guard deletion");
  }
const L=V.concat(E), n=m=>el(m).length;
const graphName=g=>E.filter(p=>g&edge[p]).map(name).join(" ");
const full=(1<<(2*cuts.length))-1;
const tags=Array.from({length:64},(_,m)=>cuts.map(t=>!(m&t)?-1:!(m&~t)?1:0));
const signs=m=>tags[m].reduce((z,a,j)=>a?z|(1<<(2*j+(a<0))):z,0);
const links=[];
for(const x of L)for(const y of L)if(!(x&y)){
  let hit=0, host=0;
  for(const i of el(x))for(const j of el(y)){
    const r=V.reduce((z,k)=>z|(ok[i|j|k]?k:0),0);
    hit|=r;host|=induced(r);
  }
  links.push({x,y,hit,host,cov:signs(x)|signs(y)});
}
const states=[];
for(let S=1;S<=all;S++){
  const d=induced(S);
  if(!connected(S,d))continue;
  const choices=links.filter(({x,y,hit})=>!(S&~hit)&&!(n(x)===1&&(S&x))&&!(n(y)===1&&(S&y))&&
      tags[S].every((s,k)=>s||tags[x][k]!==tags[y][k]));

  function sector(x,y){
    let D=el(S&~x).filter(b=>tags[x].every((a,k)=>a||tags[y][k]!==tags[b][k]));
    return !D.length ? -1 : D.length===1 ? D[0] : 0;
  }
  const local=choices.map(r=>({...r,ban:sector(r.x,r.y)|sector(r.y,r.x)}));
  for(let g=d;g;g=(g-1)&d)if(connected(S,g)){
    const rows=local.filter(r=>!(g&~r.host));
    if(!rows.length||rows.reduce((s,r)=>s|r.cov,0)!==full)continue;
    const cyclic=E.filter(p=>g&edge[p]).length>=n(S);
    states.push({S,g,rows,cyclic});
  }
}
check(states.length===1231&&states.filter(t=>t.cyclic).length===707,"raw states");
// Equivalence by identical support and identical ordered row family.
// Use the union graph for the approaching-list tests only as an upper bound.
const aux=new Map();
for(let t of states){
  const k=t.S+":"+t.rows.map(r=>r.x+'-'+r.y).join(',');
  if(!aux.has(k))aux.set(k,t);else aux.get(k).g|=t.g;
}
states.length=0;
for(let t of aux.values()){t.cyclic=E.filter(p=>t.g&edge[p]).length>=n(t.S);states.push(t);}
const cycles=states.filter(t=>t.cyclic);
check(states.length===592&&cycles.length===269,"envelopes");

const at=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
// Every bit in Alt occurs in exactly one list in every adjacent row.
const Alt=rows=>rows.reduce((s,r)=>s&(r.x|r.y),all);
function mark(t){
  const alt=Alt(t.rows),b=alt&-alt;
  check(b!==0,"no phase marker");
  let left=all,right=all;
  for(const r of t.rows)if(r.x&b)left&=r.x;else right&=r.x;
  t.b=b;t.M=left|right;
}
const phase=(t,r)=>(r.x&t.b)?1:2;
const pools=new Map();
function pool(wit){
  if(!pools.has(wit)){
    let out=[];
    for(const u of states){
      const rows=u.rows.filter(r=>!(r.ban&wit));
      if(rows.length&&rows.reduce((z,r)=>z|r.cov,0)===full)out.push({...u,rows,C:Alt(rows)});
    }
    pools.set(wit,out);
  }
  return pools.get(wit);
}
function candidates(t){
  const out=[];
  check(t.rows.length<31,"phase bitset");
  t.pos=t.rows.reduce((s,r,j)=>s|((r.x&t.b)?1<<j:0),0);
  for(const u of pool(t.S|t.M))if(!(t.M&~u.S)){
    let x=0,y=0;
    t.rows.forEach((r,j)=>{if(at(u,r.x))x|=1<<j;if(at(u,r.y))y|=1<<j;});
    if(!(x&t.pos)||!(x&~t.pos))continue;
    const near=u.rows.filter(r=>at(t,r.x));
    if(near.length)out.push({...u,x,y,near});
  }
  return out;
}
// A legal translated triangle needs extension of each Cartesian pair.
const memo=new Int8Array(64*64*64);
function tri(x,y,z){
  const key=(x<<12)|(y<<6)|z;
  if(!memo[key]){
    const ext=(a,b,c)=>el(a).every(i=>el(b).every(j=>el(c).some(k=>ok[i|j|k])));
    memo[key]=ext(x,y,z)&&ext(y,z,x)&&ext(z,x,y)?1:-1;
  }
  return memo[key]===1;
}

function compatible(t,u,v){
  if(!(u.x&v.y&t.pos)||!(u.x&v.y&~t.pos))return false;

  // Extra directed screen: two aligned columns, both with the
  // three-way Cartesian pair-extension test instead of only disjointness.
  const passDir=(u,v)=>{
   let sx=v.S,rx=t.S|t.M,flag=false;
  for(const {x,y} of u.near)if(at(v,y)){
   if(!t.rows.some(w=>!(x&w.x||y&w.y)&&v.rows.some(z=>tri(w.x,x,z.x)&&tri(w.y,y,z.y))))continue;
   flag=true;sx&=x;rx&=y;
   if(!(sx|rx))return true;
  }
  return flag&&!(sx|rx);
};

  // Cheap preliminary through-arc tests, then the directed screen
  // above in both directions, then the 241503 coupled test.
  let sx=v.S,sy=u.S,rx=t.S|t.M,ry=t.S|t.M;
  for(const r of u.near)if(at(v,r.y)){sx&=r.x;rx&=r.y;}
  if(sx|rx)return false;
  for(const r of v.near)if(at(u,r.y)){sy&=r.x;ry&=r.y;}
  if(sy|ry)return false;
  if(!passDir(u,v)||!passDir(v,u))return false;
  const X=u.near.filter(r=>at(v,r.y)),Y=v.near.filter(r=>at(u,r.y));
  sx=v.S;sy=u.S;rx=ry=t.S|t.M;
  let pass=0;
  // r=(W4,W3), x=(X3,X2), y=(Y4,Y5)
  for(const r of t.rows)for(const x of X)for(const y of Y){
    if(!u.near.some(q=>q.x===x.x&&tri(r.x,q.y,y.x)))continue;
    if(!v.near.some(q=>q.x===y.x&&tri(r.y,x.x,q.y)))continue;
    pass|=phase(t,r);
    sx&=x.x;sy&=y.x;rx&=x.y;ry&=y.y;if(pass===3&&!(sx|sy|rx|ry))return true;
  }
  return pass===3&&!(sx|sy|rx|ry);
}
function certify(H){
 for(let i of V){
   let pass=true;
   for(let [u,N] of H){
     let b=N.values().next().value.C&i;
     if(!(u.C&i||b)||[...N].some(v=>(v.C&i)!==b)){pass=false;break;}
   }
   if(pass)return name(i);
 }
 return "FAIL";
}

// Any seed with a cycle through 5 and a robust 25 edge is included,
// even when the cycle itself does not use that edge.
const c=16;

  const seeds=cycles.filter(t=>{
    let seen=0;
    for(const p of E)if((p&c)&&(edge[p]&t.g)){
      let reach=p^c;
      for(let k=0;k<5;k++)for(const e of E)
        if(!(e&c)&&(e&reach)&&(edge[e]&t.g))reach|=e;
      if(seen&reach)return true;
      seen|=reach;
    }
    return false;
  });

const chosen=seeds.filter(t=>t.g&edge[18]);
check(seeds.length===141&&chosen.length===84,"selected seeds");
let tested=0,ordered=0,live=0;
const left=[];
for(const t of chosen){
  mark(t);
  const Q=candidates(t),H=new Map();
  tested+=Q.length*Q.length;
  const add=(u,v)=>{if(!H.has(u))H.set(u,new Set());H.get(u).add(v);};
  for(let i=0;i<Q.length;i++)for(let j=0;j<=i;j++){
    const u=Q[i],v=Q[j];
    if(!compatible(t,u,v))continue;
    ordered+=i===j?1:2;
    add(u,v);add(v,u);
  }
  if(!H.size)continue;
  live++;
  if(certify(H)==="FAIL")left.push(t);
}
check(tested===4200292&&live===45&&ordered===4820&&left.length===4,"match counts");
const descr=left.map(t=>[name(t.S),graphName(t.g),name(Alt(t.rows))].join(":")).sort();
console.log("Ordered candidates, seeds with matches, ordered matches, left:",tested,live,ordered,left.length);
console.log(descr.join(";"));
check(descr.join(";")===["12356:12 23 25 36 56:14","12456:12 24 25 46 56:13",
 "2356:23 25 36 56:14","2456:24 25 46 56:13"].join(";"),"last four");
function obstructs(t,v){
  const near=t.rows.filter(r=>at(v,r.x));
  return !near.length||!!(near.reduce((m,r)=>m&r.x,63)&12);
}
for(const t of left)for(const v of left){
  check((t.S&16)&&(Alt(t.rows)&1),"through 5 with alternator 1");
  check(obstructs(t,v)||obstructs(v,t),"compatible unit pair");
}
console.log("PASS: no two distinct cycle-through-5 points carrying 25 in one F5 component.");
