// Standalone contact-circuit exclusion of the 241535 palette mask (Node.js).
// Adapted from the two-cycle-loci verifier, using all surviving pairs.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
const V=[1,2,4,8,16,32], all=63, el=m=>V.filter(i=>m&i);
const name=m=>el(m).map(i=>V.indexOf(i)+1).join("");
const pairs=V.flatMap(i=>V.filter(j=>i<j).map(j=>i|j));
const T=V.flatMap(i=>V.filter(j=>i<j).flatMap(j=>V.filter(k=>j<k).map(k=>i|j|k)));
function run(F,missing,cut,large){
  const ok=Array(64).fill(false);
  T.forEach((t,j)=>ok[t]=!!(F&(1<<j)));
  const cuts=T.filter(t=>(t&1)&&!ok[t]&&!ok[all^t]);
  check(T.filter(t=>!ok[t]).map(name).join(" ")===missing,"mask");
  check(cuts.map(name).join(" ")===cut,"split");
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
const big=T.filter(t=>!star(common(t))&&el(t).every(i=>edge[t^i])); const L=V.concat(E,big), n=m=>el(m).length;
check(E.map(name).join(" ")==="12 13 14 15 23 24 26 35 36 45 46 56","pair lists");
check(big.map(name).join(" ")===large,"triple lists");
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

// All possible genuine colors in the tangent sector at the x slot.
const duo=Array.from({length:64},()=>Array(64).fill(0));
for(let r of links){
  let {x,y}=r;r.tan=duo[x][y]=V.reduce((s,i)=>el(x).every(a=>el(y).some(b=>ok[i|a|b]))?s|i:s,0);
}
const states=[];
for(let S=1;S<=all;S++){
  const d=induced(S);
  if(!connected(S,d))continue;
  const choices=links.filter(({x,y,hit})=>!(S&~hit)&&!(n(x)===1&&(S&x))&&!(n(y)===1&&(S&y))&&
      tags[S].every((s,k)=>s||tags[x][k]!==tags[y][k]));

  for(let g=d;g;g=(g-1)&d)if(connected(S,g)){
    const rows=choices.filter(r=>!(g&~r.host));
    if(!rows.length||rows.reduce((s,r)=>s|r.cov,0)!==full)continue;
    const cyclic=E.filter(p=>g&edge[p]).length>=n(S);
    states.push({S,g,rows,cyclic});
  }
}

const raw=[states.length,states.filter(t=>t.cyclic).length];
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

const at=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
// Every bit in Alt occurs in exactly one list in every adjacent row.
const Alt=rows=>rows.reduce((s,r)=>s&(r.x|r.y),all);
function mark(t){
  const alt=Alt(t.rows),b=alt&-alt;
  t.mark=x=>b?!!(x&b):(x&~(25))===0;
  check(t.rows.every(r=>t.mark(r.x)!==t.mark(r.y)),"orientation");
  let left=all,right=all;
  for(const r of t.rows)if(t.mark(r.x))left&=r.x;else right&=r.x;
  t.b=b;t.M=left|right;
}
const phase=(t,r)=>t.mark(r.x)?1:2;
function candidates(t,live){
  const out=[];
  
  t.pos=t.rows.reduce((s,r,j)=>s|(t.mark(r.x)?1<<j:0),0);
  for(const u of live)if(!(t.M&~u.S)){
    let x=0,y=0;
    t.rows.forEach((r,j)=>{if(at(u,r.x))x|=1<<j;if(at(u,r.y))y|=1<<j;});
    if(t.rows.length<31){
      if(!(x&t.pos)||!(x&~t.pos))continue;
    }else if(![true,false].every(f=>t.rows.some(r=>t.mark(r.x)===f&&at(u,r.x))))continue;
    const J=t.S|t.M;
    const enough=d=>!!((d&~J)||(d&(d-1)));
    const rows=u.rows.filter(({x,y,tan})=>enough(u.S&tan)&&enough(u.S&duo[y][x]));
    if(rows.reduce((z,r)=>z|r.cov,0)!==full)continue;
    const near=rows.filter(r=>at(t,r.x));
    if(near.length)out.push({...u,rows,x,y,near,C:Alt(rows)});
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
  if(t.rows.length<31){
   if(!(u.x&v.y&t.pos)||!(u.x&v.y&~t.pos))return false;
  }else if(![true,false].every(f=>t.rows.some(r=>t.mark(r.x)===f&&at(u,r.x)&&at(v,r.y))))return false;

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



check(raw.concat(states.length,cycles.length).join()==="2472,1682,648,327","initial counts");
const cyclicEdge=(t,p)=>(t.g&edge[p])&&connected(t.S,t.g^edge[p]);
const seeds=cycles.filter(t=>E.some(p=>(p&2)&&cyclicEdge(t,p)));
const exc=seeds.filter(t=>!Alt(t.rows));
check(exc.length===1&&exc[0].S===63&&
      exc[0].rows.every(r=>tags[r.x][0]===-tags[r.y][0]&&tags[r.x][0]),"side mark");

// Check every length-six walk, allowing repeated vertices and edges.
// Rotate the start to a vertex with minimum index on the walk.

function cert2(H){
 const nodes=[...H.keys()],ids=new Map(nodes.map((u,i)=>[u,i]));
 const good=(p,u,v)=>!((p.S^v.S)&u.C)&&!(p.C&v.C&u.C);
 const possible=(a,b,c,d,e,f)=>!(a.C&c.C&e.C||b.C&d.C&f.C)&&good(d,e,f)&&good(e,f,a)&&good(f,a,b);
 for(let a of nodes){
   let i=ids.get(a);
   for(let b of H.get(a))if(ids.get(b)>=i)
   for(let c of H.get(b))if(ids.get(c)>=i&&good(a,b,c))
   for(let d of H.get(c))if(ids.get(d)>=i&&good(b,c,d))
   for(let e of H.get(d))if(ids.get(e)>=i&&good(c,d,e)&&!(a.C&c.C&e.C))
   for(let f of H.get(e))if(ids.get(f)>=i&&H.get(f).has(a)&&possible(a,b,c,d,e,f)){
     return false;
   }
 }
 return true;
}

const keep=[];
let tested=0,matches=0,incident=0,simple=0;
for(const t of seeds){
    mark(t);
    const Q=candidates(t,states),H=new Map();
    tested+=Q.length*Q.length;
    // The predicates are symmetric: reversing the seed row reverses
    // its mark, and directed tests are performed in both orders.
    for(let i=0;i<Q.length;i++)for(let k=i;k<Q.length;k++){
      const u=Q[i],v=Q[k];
      if(!compatible(t,u,v))continue;
      if(!H.has(u))H.set(u,new Set());
      if(!H.has(v))H.set(v,new Set());
      H.get(u).add(v);H.get(v).add(u);
      matches+=i===k?1:2;
    }
    if(!H.size)continue;
    incident++;
    if(certify(H)!=="FAIL"){simple++;continue;}
    if(!cert2(H))keep.push(t);
}
const result=[seeds.length,tested,incident,matches,simple,keep.length];
console.log(result.join(" "));

check(result.join()==="196,10339633,100,10790,73,12","hexad counts");
const row=t=>[name(t.S),graphName(t.g),name(Alt(t.rows))].join(":");
const table=[
  "124:12 14 24:5", "1234:12 14 23 24:15", "1234:12 13 14 24:5",
  "12345:12 13 14 15 24:35", "12346:12 14 23 24 26:135",
  "1256:12 15 26 56:34", "12356:12 15 26 36 56:34",
  "12356:12 13 15 26 56:34", "12456:14 15 24 26 46 56:23",
  "12456:12 14 15 26 56:34", "23456:23 24 35 36 45:16",
  "23456:23 24 26 35 45:16"
];
keep.sort((a,b)=>table.indexOf(row(a))-table.indexOf(row(b)));
check(keep.map(row).join(";")===table.join(";"),"final envelopes");
check(keep.every(t=>Alt(t.rows)&21),"alternator hitting set 135");

// At unit distance, common alternators have opposite flags in the
// same direction, thus equal flags at the reciprocal bearings.
const bip=(a,b)=>!T.some(t=>!(t&(a|b))&&el(t).every(j=>ok[a|(t^j)]));
function cell(t,u){
  const both=Alt(t.rows)&Alt(u.rows);
  check(both,"the gap must force distance one");
  const arms=t.rows.filter(r=>at(u,r.x)&&u.rows.some(s=>at(t,s.x)&&!((r.x^s.x)&both)));
  if(!arms.length)return "-";
  const forced=arms.reduce((a,r)=>a&r.x,all);
  const stop=el(forced).some(b=>el(u.S).some(a=>a!==b&&bip(a,b)));
  return (name(forced)||"0")+(stop?"!":"");
}
function exclude(endpoints,expected){
  const matrix=endpoints.map(t=>endpoints.map(u=>cell(t,u)));
  check(matrix.map(r=>r.join(" ")).join(";")===expected,"contact matrix");
  const stop=x=>x==="-"||x.endsWith("!");
  matrix.forEach((r,i)=>r.forEach((x,j)=>check(stop(x)||stop(matrix[j][i]),"ordered block")));
}
exclude(keep.filter(t=>cyclicEdge(t,2|4)), "- 26!;36! -");
exclude(keep.filter(t=>cyclicEdge(t,2|32)),
  "- - - 4 -;- - 13! 4 -;- 36 - 4 -;12! 12! 12! - 12!;- - - 4 -");
exclude(keep.filter(t=>cyclicEdge(t,2|1)&&cyclicEdge(t,2|8)),
  "- - - - -;- - 13! 13! -;- 23! - - 2;- 23! - - 23!;- - 13! 13! -");
console.log("PASS 241535");

}
run(241535,"145 236 246 356 456","145","");
