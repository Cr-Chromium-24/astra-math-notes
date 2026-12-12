// Five exact-15 mask exclusions. Bit 0 is 123; literals are bits 1,2,4,8,16,32.
// Standalone JS. The geometric implications are in the accompanying note.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m);};
const V=[1,2,4,8,16,32], all=63, el=m=>V.filter(i=>m&i);
const name=m=>el(m).map(i=>V.indexOf(i)+1).join("");
const pairs=V.flatMap(i=>V.filter(j=>i<j).map(j=>i|j));
const T=V.flatMap(i=>V.filter(j=>i<j).flatMap(j=>V.filter(k=>j<k).map(k=>i|j|k)));
function run(F,missing,c,cut,upper,triples,expected){
  const ok=Array(64).fill(false);
  T.forEach((t,j)=>ok[t]=!!(F&(1<<j)));
  const cuts=T.filter(t=>(t&1)&&!ok[t]&&!ok[all^t]);
  check(T.filter(t=>!ok[t]).map(name).join(" ")===missing,"missing faces");
  check(cuts.map(name).join(" ")===cut,"probes");
  const side=(m,A)=>!(m&A)?1:!(m&~A)?2:0;
  // Common rooted residual edges, star test, and triangle in each root's
  // four-vertex link after deleting the other end of the candidate pair.
  const common=S=>pairs.filter(p=>!(p&S)&&el(S).every(i=>ok[p|i]));
  const star=L=>V.some(i=>L.every(p=>p&i));
  const E=pairs.filter(p=>!star(common(p))&&el(p).every(i=>
    T.some(t=>!(t&p)&&el(t).every(j=>ok[i|(t^j)]))));
  const edge=Array(64).fill(0);
  E.forEach((p,j)=>edge[p]=1<<j);
  const G=Array.from({length:64},(_,S)=>E.reduce((s,p)=>(p&S)===p?s|edge[p]:s,0));
  function connected(S,g){
    let r=S&-S;
    for(let k=0;k<6;k++)for(const p of E)if((g&edge[p])&&(r&p))r|=p;
    return r===S;
  }
  const big=T.filter(t=>!star(common(t))&&el(t).every(i=>edge[t^i]));
  const graph=t=>E.filter(p=>edge[p]&t.g).map(name).join(" ");
  check(E.map(name).join(" ")===upper&&big.map(name).join(" ")===triples,"upper lists");
  const L=V.concat(E,big), rows=[];
  for(const x of L)for(const y of L)if(!(x&y)){
    let roots=0,robust=0;
    for(const a of el(x))for(const b of el(y)){
      const S=V.reduce((s,i)=>ok[i|a|b]?s|i:s,0);
      roots|=S;robust|=G[S];
    }
    rows.push({x,y,roots,robust});
  }
  const states=[];
  for(let S=1;S<=all;S++){
    const d=G[S];
    for(let g=d;g;g=(g-1)&d)if(connected(S,g)){
      const R=rows.filter(({x,y,roots,robust})=>!(S&~roots)&&!(g&~robust)&&
        cuts.every(A=>side(S,A)||side(x,A)!==side(y,A))&&
        !(V.includes(x)&&(S&x))&&!(V.includes(y)&&(S&y)));
      if(!R.length||!cuts.every(A=>R.reduce((s,r)=>s|side(r.x,A),0)===3))continue;
      const M=R.reduce((s,r)=>s&(r.x|r.y),all);
      const cyclic=E.filter(p=>edge[p]&g).length>=el(S).length;
      states.push({S,g,R,M,cyclic});
    }
  }
  const fits=(x,t)=>!(x&~t.S)&&!(G[x]&~t.g);
  const cycles=states.filter(t=>t.cyclic);
  // A simple cycle through c exists iff two distinct neighbors are
  // connected after deleting c.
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
  let tested=0,total=0,out=0;
  const left=[];
  for(const t of seeds){
    const parts=[...new Set(t.R.map(r=>r.x&t.M))];
    check(parts.length===2&&!(parts[0]&parts[1])&&(parts[0]|parts[1])===t.M,"marks");
    const candidates=states.filter(u=>!(t.M&~u.S)&&
      parts.every(p=>t.R.some(r=>(r.x&t.M)===p&&fits(r.x,u)))&&
      u.R.some(r=>fits(r.x,t)));
    // The x and y intersections are tested over rows admitting both
    // translated-column disjointness conditions with the same two other rows.
    const passes=(u,v)=>{
      let sx=v.S,h=t.S|t.M,found=false;
      for(const {x,y} of u.R)if(fits(x,t)&&fits(y,v)){
        if(!t.R.some(w=>!(x&w.x||y&w.y)&&v.R.some(z=>
           !(z.x&(x|w.x))&&!(z.y&(y|w.y)))))continue;
        found=true;h&=y;sx&=x;
        if(!(h|sx))return true;
      }
      return found&&!(h|sx);
    };
    const hits=[];
    for(const u of candidates)for(const v of candidates){
      tested++;
      if(!passes(u,v)||!passes(v,u))continue;
      hits.push([u,v]);
    }

    total+=hits.length;
    if(!hits.length)continue;
    out++;
    const H=new Map();
    for(const [u,v] of hits){
      if(!H.has(u))H.set(u,new Set());
      H.get(u).add(v);
    }
    // Some single flag covers each edge and is constant on each
    // neighborhood. Thus it is present throughout at least one parity.
    const certified=V.some(i=>{
      for(const [u,N] of H){
        const b=N.values().next().value.M&i;
        for(const v of N)if((v.M&i)!==b||!((u.M|v.M)&i))return false;
      }
      return true;
    });
    if(!certified)left.push(t);
  }
  const result=[states.length,cycles.length,seeds.length,tested,out,total,left.length];
  check(result.join()===expected.join(),"counts "+result);
  console.log("PASS",F,result.join(" "));
  if(F===98301){
    const descriptions=left.map(t=>[name(t.S),graph(t),name(t.M)].join(":")).sort();
    check(descriptions.join(";")==="123456:13 14 24 25 35 56:126;123456:13 14 24 25 36 56:12","last two");
    for(const t of left){
      check((t.M&1)&&t.R.every(r=>!(r.x&1)||name(r.x)==="12"),"alternating 12");
      for(const v of left)check((v.S&1)&&!fits(3,v),"12 does not fit");
    }
  }else check(!left.length,"no seed");
}
run(90111,"245 256 346 356 456",1,"","12 13 24 25 34 36 45 46 56","456",[323,137,17,118585,6,480,0]);
run(98175,"145 256 346 356 456",2,"","12 14 15 23 34 36 45 46 56","456",[283,98,17,63223,2,12,0]);
run(229087,"135 146 256 356 456",2,"","13 14 15 16 23 24 35 46 56","156",[276,91,17,54710,0,0,0]);
run(98287,"134 256 346 356 456",2,"134","12 13 14 25 34 35 36 45 46 56","",[497,238,40,282240,0,0,0]);
run(98301,"124 256 346 356 456",1,"124","12 13 14 24 25 35 36 46 56","356",[293,100,53,219042,15,362,2]);
