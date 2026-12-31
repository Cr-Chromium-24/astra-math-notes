"use strict";
// Pure JS, Node 16+; independently enumerate relations, phases and all projective lines.
const ok=(f,m)=>{if(!f)throw Error(m)};
const vec=s=>Array.from(s,Number), key=v=>v.join(""), mod=t=>(t%3+3)%3;
const all=d=>Array.from({length:3**d},(_,i)=>vec(i.toString(3).padStart(d,"0")));
const coord=(a,b,t=1)=>a.map((v,i)=>mod(v+t*b[i])), scale=(a,t)=>a.map(v=>mod(t*v));
const dot=(a,b)=>mod(a.reduce((n,x,i)=>n+x*b[i],0));
const norm=a=>scale(a,a.find(x=>x!==0)||0);
const points=d=>all(d).filter(v=>v.find(x=>x!==0)===1);
const words=s=>s.trim().split(/\s+/);
const cols=s=>words(s).map(vec);
const eq=(a,b,m)=>ok(JSON.stringify([...a].sort())===JSON.stringify([...b].sort()),m);
function rank(rows){
  const a=rows.map(v=>v.slice()); let r=0;
  for(let c=0;r<a.length&&c<a[0].length;c++){
    const j=a.findIndex((v,i)=>i>=r&&v[c]!==0); if(j<0)continue;
    [a[r],a[j]]=[a[j],a[r]]; a[r]=scale(a[r],a[r][c]);
    for(let k=r+1;k<a.length;k++)a[k]=coord(a[k],a[r],-a[k][c]);
    r++;
  }
  return r;
}
const six=cols("001 010 100 011 102 220"),seven=cols("0001 0010 0100 0220 1000 1211 1122");
const G=["1","0111 1012","000111 011001 102010","0000111 0111000 1012012"];
// Minimal erasure-obstructed systems are represented by distinct nonzero projective relation columns.
for(let s=1;s<=3;s++){
  const p=points(s),v=all(s),index=x=>parseInt(key(x),3);
  const plus=p.map(x=>v.map(a=>index(coord(a,x)))), minus=p.map(x=>v.map(a=>index(coord(a,x,-1))));
  const n=1<<p.length, reach=[new Set([0])],minimal=[];
  for(let h=1;h<n;h++){
    const bit=h&-h, j=31-Math.clz32(bit), old=reach[h^bit],now=new Set();
    for(const v of old){now.add(plus[j][v]);now.add(minus[j][v]);}
    reach.push(now);
    if(now.has(0))continue;
    const J=p.map((_,i)=>i).filter(i=>h>>i&1);
    if(J.every(i=>reach[h^(1<<i)].has(0))&&rank(J.map(i=>p[i]))===s)minimal.push(h);
  }
  const pivots=G.map(cols).filter(rows=>rows.length===s).map(rows=>rows[0].map((_,j)=>rows.map(t=>t[j])));
  const orbits=pivots.map(()=>new Set());
  const pi=new Map(p.map((v,i)=>[key(v),i]));
  function visit(M){
    if(M.length===s){
      if(rank(M)!==s)return;
      pivots.forEach((c,k)=>{let h=0; for(const x of c)h|=1<<pi.get(key(norm(M.map(t=>dot(t,x))))); orbits[k].add(h);});
    } else for(const x of v)if(x.some(Boolean))visit([...M,x]);
  }
  visit([]); const covered=new Set(orbits.flatMap(a=>[...a]));
  eq(minimal,covered,"missing or spurious blocker orbit s="+s);
  console.log("relation rank",s,"orbit sizes",orbits.map(e=>e.size).join(","));
}
// Rank and full evaluation kernels for the two chosen column models.
for(const [S,k] of [[six,2],[seven,3]]){
  const rows=cols(G[k]);ok(rank(rows)===3&&rank(S)===S.length-3,"model ranks");
  for(const row of rows)for(let j=0;j<S[0].length;j++)ok(dot(row,S.map(v=>v[j]))===0,"model relation");
}
const pkey=v=>key(norm(v));
function lines(d){
  const p=points(d),by=new Map();
  for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){
    const u=p[i],v=p[j],l=[pkey(u),pkey(v),pkey(coord(u,v)),pkey(coord(u,v,-1))].sort();
    by.set(l.join(" "),l);
  }
  return [...by.values()];
}
function local(S,j){
  const d=S[0].length,U=all(d),pts=points(d),ls=lines(d),T=S.filter((_,i)=>i!==j);
  ok(rank(S)===d&&rank(T)===d,"rank/deletion");
  ok(!U.some(h=>S.every(v=>dot(h,v)!==0)),"blocker not blocked");
  const near=U.filter(h=>T.every(v=>dot(h,v)!==0));ok(near.length>0&&near.every(h=>dot(h,S[j])===0),"erasure");
  const ann=pts.filter(u=>near.every(h=>dot(h,u)===0)).map(pkey);
  const bad=ann.filter(x=>{const remaining=new Set([...T.map(pkey),x]);return !ls.some(l=>l.every(k=>remaining.has(k)));});
  return {ann,bad,h:near.length};
}
const tr=six.map((_,i)=>local(six,i)); const expected=["001 122","010 111","100 112","011 112","102 111","110 122"];
tr.forEach((r,i)=>{eq(r.bad,words(expected[i]),"six N"+i);console.log("six",i+1,r.ann.join(" "),"/",r.bad.join(" "),"near",r.h);});
const meet=(a,b)=>a.filter(x=>b.includes(x));
eq(meet(tr[0].ann,tr[1].ann),["121"],"first intersection");
eq(tr.map(r=>r.ann).reduce(meet),[],"six common");ok(!tr[3].ann.includes("121"),"fourth");
const M=local(seven,0);eq(M.ann,words("0001 0120 0121 0122"),"seven M0");eq(M.bad,words("0001 0121"),"seven N0");
eq(local(seven,1).bad,words("0010 0102 0112"),"seven left");eq(local(seven,4).bad,words("1000 1120 1210"),"seven right");
for(const [j,u,k,N,cut] of [[1,"0102",3,"0110 0012","0122"],[1,"0112",2,"0100 0011","0122"],[4,"1120",5,"1211 1001","0120"],[4,"1210",6,"1122 1002","0120"]]){
  const S=seven.slice();S[j]=vec(u);const r=local(S,k);
  eq(r.bad,words(N),"new N");ok(pkey(S[k])===words(N)[0],"new distinguished point");
  const line=lines(4).filter(l=>r.bad.every(x=>l.includes(x)));ok(line.length===1,"unique plane");eq(r.ann,line[0],"ann=plane");
  eq(meet(M.ann,r.ann),[cut],"intersection");if(j===1)eq(meet(r.bad,M.bad),[],"collision");
  console.log("seven",u,"target",k+1,r.ann.join(" "),"/",r.bad.join(" "),"meet",cut,"near",r.h);
}
console.log("PASS");
