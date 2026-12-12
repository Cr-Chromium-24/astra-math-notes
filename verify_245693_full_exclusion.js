// Mask 245693 via a forced cycle through 6. Node or plain modern JS, no dependencies.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
const V=[1,2,4,8,16,32], all=63, el=m=>V.filter(i=>m&i);
const name=m=>el(m).map(i=>V.indexOf(i)+1).join("");
const pairs=V.flatMap(i=>V.filter(j=>i<j).map(j=>i|j));
const T=V.flatMap(i=>V.filter(j=>i<j).flatMap(j=>V.filter(k=>j<k).map(k=>i|j|k)));
const old=[122751,243703,261103,243583,243519,245739,243695,245687,242687,120831,
           245691,65535,97279,261111,122847,229055,241647,122873,243708,131064,245724];
function* perms(a){
  if(!a.length){yield [];return;}
  for(const x of a)for(const p of perms(a.filter(y=>y!==x)))yield [x,...p];
}
function run(F,missing,cut,upper,expected){
  const ok=Array(64).fill(false);
  T.forEach((t,j)=>ok[t]=!!(F&(1<<j)));
  check(T.filter(t=>!ok[t]).map(name).join(" ")===missing,"face bits");
  const copies=new Set();
  for(const p of perms(V)){
    const a=T.reduce((r,t)=>ok[t]?r|(1<<T.indexOf(el(t).reduce((m,i)=>m|p[V.indexOf(i)],0))):r,0);
    copies.add(a);
    check(!old.some(G=>!(a&~G)),"old downset");
  }
  check(Math.min(...copies)===F&&copies.size===720,"orbit");
  const cuts=T.filter(t=>(t&1)&&!ok[t]&&!ok[all^t]);
  check(cuts.length===1&&name(cuts[0])===cut,"probe");
  const A=cuts[0], signs=m=>!(m&A)?1:!(m&~A)?2:0;
  // Common rooted residual edges, star test, and triangle in each root's
  // four-vertex link after deleting the other end of the candidate pair.
  const common=S=>pairs.filter(p=>!(p&S)&&el(S).every(i=>ok[p|i]));
  const star=L=>V.some(i=>L.every(p=>p&i));
  check(T.every(t=>star(common(t))),"no triple continuum");
  const E=pairs.filter(p=>!star(common(p))&&el(p).every(i=>
    T.some(t=>!(t&p)&&el(t).every(j=>ok[i|(t^j)]))));
  check(E.map(name).join(" ")===upper,"support graph");
  const edge=Array(64).fill(0);
  E.forEach((p,j)=>edge[p]=1<<j);
  const induced=S=>E.reduce((s,p)=>(p&S)===p?s|edge[p]:s,0);
  function connected(S,g){
    let r=S&-S;
    for(let k=0;k<6;k++)for(const p of E)if((g&edge[p])&&(r&p))r|=p;
    return r===S;
  }
  const L=V.concat(E), rows=[];
  for(const x of L)for(const y of L)if(!(x&y)){
    let roots=0,robust=0;
    for(const a of el(x))for(const b of el(y)){
      const S=V.reduce((s,i)=>ok[i|a|b]?s|i:s,0);
      roots|=S;robust|=induced(S);
    }
    rows.push({x,y,roots,robust});
  }
  const states=[];
  for(let S=1;S<=all;S++){
    const d=induced(S);
    for(let g=d;g;g=(g-1)&d)if(connected(S,g)){
      const R=rows.filter(({x,y,roots,robust})=>!(S&~roots)&&!(g&~robust)&&
        (signs(S)||signs(x)!==signs(y))&&
        !(V.includes(x)&&(S&x))&&!(V.includes(y)&&(S&y)));
      if(R.reduce((s,r)=>s|signs(r.x),0)!==3)continue;
      const M=R.reduce((s,r)=>s&(r.x|r.y),all);
      const cyclic=E.filter(p=>edge[p]&g).length>=el(S).length;
      states.push({S,g,R,M,cyclic});
    }
  }
  const fits=(x,t)=>!(x&~t.S)&&!(edge[x]&~t.g);
  const cycles=states.filter(t=>t.cyclic);
  // Vertex 6 has exactly the possible neighbors 3 and 4 in H.
  const c=V[5],a=V[2],b=V[3];
  const seeds=cycles.filter(t=>{
    if(!(t.g&edge[a|c])||!(t.g&edge[b|c]))return false;
    let reach=a;
    for(let k=0;k<5;k++)for(const p of E)
      if(!(p&c)&&(p&reach)&&(edge[p]&t.g))reach|=p;
    return !!(reach&b);
  });
  let tested=0,live=0,kept=0;
  for(const t of seeds){
    const parts=[...new Set(t.R.map(r=>r.x&t.M))];
    check(parts.length===2&&parts[0]&&parts[1]&&!(parts[0]&parts[1])&&
          (parts[0]|parts[1])===t.M,"two switch parts");
    const candidates=states.filter(u=>!(t.M&~u.S)&&
      t.R.reduce((s,r)=>fits(r.x,u)?s|(r.x&t.M):s,0)===t.M&&
      u.R.some(r=>fits(r.x,t)));
    const passes=(u,v)=>{
      let h=t.S|t.M,found=false;
      for(const {x,y} of u.R)if(fits(x,t)&&fits(y,v)){
        if(!t.R.some(w=>!(x&w.x||y&w.y)&&v.R.some(z=>
           !(z.x&(x|w.x))&&!(z.y&(y|w.y)))))continue;
        found=true;h&=y;
        if(!h)return true;
      }
      return found&&!h;
    };
    const hits=[];
    for(const u of candidates)for(const v of candidates){
      tested++;
      if(!passes(u,v)||!passes(v,u))continue;
      hits.push([u,v]);
    }
    if(hits.length){
      check(name(t.S)==="1346"&&name(t.M)==="25","surviving root");
      // Every edge has an endpoint with 3 in its flag set;
      // its membership is the same two steps apart.
      for(const [u,v] of hits){
        check((u.M|v.M)&a,"3 missed");
        for(const [z,w] of hits)if(z===v)check(!((u.M^w.M)&a),"parity");
        const desc=t=>[name(t.S),E.filter(p=>edge[p]&t.g).map(name).join("/"),name(t.M)];
        console.log(desc(u),desc(v));
      }
      kept+=hits.length;live++;
    }
  }
  const got=[states.length,cycles.length,seeds.length,tested,live,kept];
  check(got.join()===expected.join(),"counts");
  console.log("PASS",F,got.join(" "));
}
run(245693,"124 136 246 356 456","124","12 13 14 24 25 35 36 45 46",[227,65,16,61719,1,8]);
