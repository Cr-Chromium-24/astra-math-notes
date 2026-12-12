// 245725, cycle through 6 and componentwise parity certificates.
// Standalone Node, no inputs or floating geometry.
"use strict";
const check=(b,m)=>{if(!b)throw Error(m)};
const F=245725, all=63, V=[1,2,4,8,16,32], mates=[33,18,12];
const el=m=>V.filter(i=>i&m), name=m=>el(m).map(b=>V.indexOf(b)+1).join("");
const n=m=>el(m).length;
const P=V.flatMap(i=>V.filter(j=>i<j).map(j=>i|j));
const T=V.flatMap(i=>V.filter(j=>i<j).flatMap(j=>V.filter(k=>k>j).map(k=>i|j|k)));
const ok=Array(64).fill(false);
T.forEach((t,j)=>ok[t]=!!(F&(1<<j)));
check(T.filter(t=>!ok[t]).map(name).join(" ")==="124 135 246 356 456","mask");
// Named containment check, separate from the geometric argument.
const compare=[122751,243703,261103,243583,243519,245739,243695,245687,242687,120831,
               245691,65535,97279,261111,122847,229055,241647,122873,243708,131064,
               245724,122875,229103,243709,245693,131065,229357];
function* permutations(a){
  if(!a.length){yield [];return;}
  for(const x of a)for(const p of permutations(a.filter(y=>x!==y)))yield [x,...p];
}
const copies=new Set();
for(const p of permutations(V)){
  const f=T.reduce((r,t)=>ok[t]?r|(1<<T.indexOf(el(t).reduce((m,b)=>m|p[V.indexOf(b)],0))):r,0);
  copies.add(f);
  for(const g of compare)check(f&~g,"contained under relabeling in "+g);
}
check(copies.size===360&&Math.min(...copies)===F,"canonical mask");
const E=P.filter(p=>!mates.includes(p)), L=V.concat(E);
const edge=Array(64).fill(0); E.forEach((p,j)=>edge[p]=1<<j);
const induced=S=>E.reduce((m,p)=>m|((p&S)===p?edge[p]:0),0);
const graphName=g=>E.filter(p=>g&edge[p]).map(name).join(" ");
function connected(S,g){
  let r=S&-S;
  for(let j=0;j<6;j++)for(const p of E)if((g&edge[p])&&(p&r))r|=p;
  return r===S;
}
// For each mate pair at least one pruned link contains no triangle.
for(const p of mates)
  check(el(p).some(i=>!T.some(t=>!(p&t)&&el(t).every(j=>ok[(t^j)|i]))),"pruned link");
// For any triple of roots, the common residual link has at most two of
// the three edges on the other labels, hence is contained in a star.
for(const t of T)check(!el(t).every(i=>el(all^t).every(j=>ok[i|((all^t)^j)])),"triple");
const tags=Array.from({length:64},(_,m)=>[11,21].map(t=>!(m&t)?-1:!(m&~t)?1:0));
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
    if(rows.reduce((s,r)=>s|r.cov,0)!==15)continue;
    const cyclic=E.filter(p=>g&edge[p]).length>=n(S);
    states.push({S,g,rows,cyclic});
  }
}
const cycles=states.filter(t=>t.cyclic);
check(states.length===1145&&cycles.length===611,"states");
const at=(t,x)=>!(x&~t.S)&&!(edge[x]&~t.g);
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
      if(rows.reduce((z,r)=>z|r.cov,0)===15)out.push({...u,rows,C:Alt(rows)});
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
  let sx=v.S,sy=u.S,rx=t.S|t.M,ry=t.S|t.M;
  for(const r of u.near)if(at(v,r.y)){sx&=r.x;rx&=r.y;}
  if(sx|rx)return false;
  for(const r of v.near)if(at(u,r.y)){sy&=r.x;ry&=r.y;}
  if(sy|ry)return false;
  const X=u.near.filter(r=>at(v,r.y)),Y=v.near.filter(r=>at(u,r.y));
  sx=v.S;sy=u.S;rx=ry=t.S|t.M;
  let pass=0;
  // r=(W4,W3), x=(X3,X2), y=(Y4,Y5)
  for(const r of t.rows)for(const x of X)for(const y of Y){
    if(!u.near.some(q=>q.x===x.x&&tri(r.x,q.y,y.x)))continue;
    if(!v.near.some(q=>q.x===y.x&&tri(r.y,x.x,q.y)))continue;
    pass|=phase(t,r);
    sx&=x.x;sy&=y.x;rx&=x.y;ry&=y.y;
  }
  return pass===3&&!(sx|sy|rx|ry);
}
function certify(H){
  for(const i of V){
    let stable=true;
    for(const [u,N] of H)for(const p of N)for(const v of N)
      if(!((p.S^v.S)&u.C)&&((p.C^v.C)&i))stable=false;
    if(!stable)continue;
    let edgeCover=true;
    for(const [u,N] of H)for(const v of N)if(!((u.C|v.C)&i))edgeCover=false;
    if(edgeCover)return name(i);
    for(const j of V)if([...H.keys()].every(u=>u.C&(i|j)))return name(i)+"|"+name(j);
  }
  return null;
}

// An edge of a simple cycle is precisely an edge that is not a bridge.
const uses=(t,p)=>{
    if(!(t.g&edge[p]))return false;
    let r=p&-p;
    for(let k=0;k<6;k++)for(const e of E)
      if(e!==p&&(t.g&edge[e])&&(e&r))r|=e;
    return (r&p)===p;
  };
const seeds=cycles.filter(t=>E.some(p=>(p&32)&&uses(t,p)));
check(seeds.length===491,"cycles through 6");
function test(t){
  mark(t);
  const Q=candidates(t),H=new Map();
  const add=(u,v)=>{if(!H.has(u))H.set(u,new Set());H.get(u).add(v);};
  let count=0;
  for(let i=0;i<Q.length;i++)for(let j=0;j<=i;j++){
    const u=Q[i],v=Q[j];
    if(!compatible(t,u,v))continue;
    check(compatible(t,v,u),"symmetry");
    count+=i===j?1:2;
    add(u,v);add(v,u);
  }
  return {H,count};
}

function components(H){
  let seen=new Set(), cs=[];
  for(const u of H.keys())if(!seen.has(u)){
    const Z=new Map([[u,H.get(u)]]);
    for(const [v,N] of Z){seen.add(v);for(const p of N)Z.set(p,H.get(p));}
    cs.push(Z);
  }
  return cs;
}

const groups={},special=[];
let live=0, ordered=0, parts=0;
for(const t of seeds){
  const {H,count}=test(t);
  if(!count)continue;
  live++;ordered+=count;
  const C=components(H), certs=C.map(certify);
  check(certs.every(Boolean),"uncertified component");
  parts+=C.length;
  const g=groups[name(t.M)]??=[0,0,0];
  g[0]++;g[1]+=count;g[2]+=C.length;
  if(!certify(H)){
    const detail=[name(t.S),graphName(t.g),name(t.M),count,certs.join("/")].join(":");
    special.push(detail);
  }
}
console.log("states, cyclic, through 6, live, ordered, components",
  states.length,cycles.length,seeds.length,live,ordered,parts);
console.log("M: live, ordered, components", groups);
console.log("component-dependent certificates", special);
check(live===56&&ordered===6078&&parts===62,"aggregate");
check(JSON.stringify(groups)===JSON.stringify({2:[4,104,6],3:[4,104,6],
  23:[32,2350,32],25:[8,1760,9],34:[8,1760,9]}),"groups");
check(special.sort().join(";")===[
  "12456:12 15 24 26 56:34:246:5/1|2",
  "13456:13 14 35 36 46:25:246:4/1|3"
].join(";"),"component-dependent cases");
console.log("PASS: every possible hexad component forces a common alternating hue on a parity.");
