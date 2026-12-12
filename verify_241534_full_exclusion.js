// 241534, two-slot proof. Standalone Node, no inputs or floating geometry.
"use strict";
const check=(b,m)=>{if(!b)throw Error(m)};
const F=241534, all=63, V=[1,2,4,8,16,32], mates=[33,18,12];
const el=m=>V.filter(i=>i&m), name=m=>el(m).map(b=>V.indexOf(b)+1).join("");
const n=m=>el(m).length;
const P=V.flatMap(i=>V.filter(j=>i<j).map(j=>i|j));
const T=V.flatMap(i=>V.filter(j=>i<j).flatMap(j=>V.filter(k=>k>j).map(k=>i|j|k)));
const ok=Array(64).fill(false);
T.forEach((t,j)=>ok[t]=!!(F&(1<<j)));
check(T.filter(t=>!ok[t]).map(name).join(" ")==="123 145 236 246 356 456","mask");
// Named containment check, separate from the geometric argument.
const compare=[241500,241501,245724,131064,245691,243583,261111,122847,229055,
               241647,245739,122873,243708,90111];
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
check(copies.size===180&&Math.min(...copies)===F,"canonical mask");
const E=P.filter(p=>!mates.includes(p)), L=V.concat(E);
const edge=Array(64).fill(0); E.forEach((p,j)=>edge[p]=1<<j);
const induced=S=>E.reduce((m,p)=>m|((p&S)===p?edge[p]:0),0);
const graphName=g=>E.filter(p=>g&edge[p]).map(name).join(" ");
function connected(S,g){
  let r=S&-S;
  for(let j=0;j<6;j++)for(const p of E)if((g&edge[p])&&(p&r))r|=p;
  return r===S;
}
// No pruned mate link below contains a triangle on the remaining four vertices.
for(const p of mates)for(const i of el(p))
  check(!T.some(t=>!(p&t)&&el(t).every(j=>ok[(t^j)|i])),"pruned link");
// For any triple of roots, the common residual link has at most two of
// the three edges on the other labels, hence is contained in a star.
for(const t of T)check(!el(t).every(i=>el(all^t).every(j=>ok[i|((all^t)^j)])),"triple");
const tags=Array.from({length:64},(_,m)=>[7,25].map(t=>!(m&t)?-1:!(m&~t)?1:0));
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
  for(let g=d;g;g=(g-1)&d)if(connected(S,g)){
    const rows=choices.filter(r=>!(g&~r.host));
    if(rows.reduce((s,r)=>s|r.cov,0)!==15)continue;
    const axis=P.filter(p=>rows.every(r=>(p&r.x)&&(p&r.y)));
    const M=axis.reduce((s,p)=>s|p,0);
    const cyclic=E.filter(p=>g&edge[p]).length>=n(S);
    states.push({S,g,rows,axis,M,cyclic});
  }
}
const cycles=states.filter(t=>t.cyclic);
check(states.length===857&&cycles.length===503,"states");
const at=(t,x)=>!(x&~t.S)&&!(edge[x]&~t.g);
const phases=(t,cond)=>t.rows.reduce((s,r)=>cond(r)?s|(r.x&t.M):s,0)===t.M;
function candidates(t){
  const out=[];
  for(const u of states)if(!(t.M&~u.S)&&phases(t,r=>at(u,r.x))){
    const near=u.rows.filter(r=>at(t,r.x));
    if(near.length)out.push({...u,near});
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
  if(!phases(t,r=>at(u,r.x)&&at(v,r.y)))return false;
  const X=u.near.filter(r=>at(v,r.y)), Y=v.near.filter(r=>at(u,r.y));
  // Intersection tests on a superset first, to save time.
  const common=(Q,k,w)=>Q.reduce((m,q)=>m&q[k],w);
  if(common(X,"x",v.S)||common(Y,"x",u.S)||
     common(X,"y",t.S|t.M)||common(Y,"y",t.S|t.M))return false;
  let sx=v.S,sy=u.S,rx=t.S|t.M,ry=t.S|t.M,pass=0;
  // r=(W4,W3), x=(X3,X2), y=(Y4,Y5).
  for(const r of t.rows)for(const x of X)for(const y of Y){
    if(!u.near.some(q=>q.x===x.x&&tri(r.x,q.y,y.x)))continue; // q.y=X4
    if(!v.near.some(q=>q.x===y.x&&tri(r.y,x.x,q.y)))continue; // q.y=Y3
    pass|=r.x&t.M;
    sx&=x.x;sy&=y.x;rx&=x.y;ry&=y.y;
  }
  return pass===t.M&&!(sx|sy|rx|ry);
}
let live=0,ordered=0;
const groups={};
for(const t of cycles){
  const parts=[...new Set(t.rows.map(r=>t.M&r.x))];
  check(parts.length===2&&(parts[0]^parts[1])===t.M&&parts[0]&&parts[1]&&
        t.rows.every(r=>!(r.x&r.y)&&((r.x|r.y)&t.M)===t.M),"switch");
  const Q=candidates(t);
  let count=0,commonMates=mates.slice();
  for(let i=0;i<Q.length;i++)for(let j=0;j<=i;j++){
    const u=Q[i],v=Q[j];
    if(!compatible(t,u,v))continue;
    count+=i===j?1:2;
    commonMates=commonMates.filter(p=>u.axis.includes(p)!==v.axis.includes(p));
  }
  if(count){
    check(commonMates.length,"no alternating mate carrier");
    live++;ordered+=count;
    const key=name(t.M)+" -> "+commonMates.map(name).join("/");
    const row=groups[key]??=[0,0];
    row[0]++;row[1]+=count;
    console.log(name(t.S),graphName(t.g),count,key);
  }
}
console.log("state count, cyclic, locally live, ordered matches",states.length,cycles.length,live,ordered);
console.log(groups);
check(live===13&&ordered===822,"incidence counts");
console.log("PASS: every surviving center forces a fixed alternating full mate carrier.");
