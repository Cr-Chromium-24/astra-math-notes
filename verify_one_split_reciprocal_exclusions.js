// Exactly fourteen palettes with one missing split: three remaining masks.
// Standalone Node, bit zero = 123; rows use two neighboring directions only.
"use strict";
const V=[0,1,2,3,4,5], B=i=>1<<i, comb=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>comb(a.slice(i+1),k-1).map(t=>[x,...t]));
const E=comb(V,2),T=comb(V,3),mask=a=>a.reduce((s,x)=>s|B(x),0), eb=new Int32Array(64),tb=new Int32Array(64);
E.forEach((a,i)=>eb[mask(a)]=B(i));T.forEach((a,i)=>tb[mask(a)]=B(i));
const pairs=E.map(mask), trip=T.map(mask), tri=T.map(t=>comb(t,2).reduce((s,e)=>s|eb[mask(e)],0));
const inc=V.map(i=>pairs.reduce((s,e,j)=>s|((e&B(i))?B(j):0),0));
function conn(m,verts){let r=verts&-verts;for(let t=0;t<6;t++){let p=r;for(let i=0;i<E.length;i++)if((m&B(i))&&(pairs[i]&r))r|=pairs[i]&verts;if(p===r)break;}return r===verts;}
function roots(F){let L=V.map(()=>0); for(let i=0;i<20;i++)if(F&B(i))for(let v of T[i])L[v]|=eb[trip[i]^B(v)];return L;}

// Nonstar common links and nonbipartite four-vertex pruned links,
// followed by the two-cross-matching deletion rule.
function sup(L,full){let G=0,N=[];
for(let i=0;i<15;i++){let [a,b]=E[i],J=L[a]&L[b];
 if(inc.some(m=>!(J&~m))||!tri.some(t=>(L[a]&~inc[b]&t)===t)||!tri.some(t=>(L[b]&~inc[a]&t)===t))continue;
 G |= B(i);let e=E.filter((_,j)=>J&B(j));if(e.length===2)N.push([B(i),e[0].reduce((s,u)=>s|e[1].reduce((r,v)=>r|eb[B(u)|B(v)],0),0)]);}
if(full)for(;;){let y=G;for(let [i,H] of N)if(H&~G)G&=~i;if(y===G)break;}
return G;}
const all=Array.from({length:10},(_,i)=>i);

const assert=(v,msg)=>{if(!v)throw Error(msg);};
for(let F of [81887,90047,98043]){
const H=Array.from({length:64},(_,m)=>Boolean(tb[m]&F)),pairs=E,bit=B,members=m=>V.filter(i=>m&bit(i)), name=m=>members(m).map(i=>i+1).join(""), U=sup(roots(F),false), probes=all.filter(i=>!(F&B(i))&&!(F&B(19-i))).map(i=>trip[i]),tags=V.map(i=>probes.map(m=>m&B(i)?1:-1)),edgeBit=Array.from({length:64},(_,m)=>eb[m]&U),edgeMask=Array.from({length:64},(_,m)=>E.reduce((s,e,i)=>s|((mask(e)&m)===mask(e)?B(i)&U:0),0));
const lists=[...V.map(bit), ...E.map(mask).filter(m=>edgeBit[m])].map(m=>{const a=members(m),q=tags[a[0]].map((v,j)=>v===tags[a.at(-1)][j]?v:0);const cov=q.reduce((s,v,j)=>v?s|B(2*j+Number(v<0)):s,0);return {m,a,q,cov};});

const numEdges=g=>E.filter((_,j)=>g&B(j)).length;
const edgeList=g=>E.filter((_,j)=>g&B(j)).map(e=>name(mask(e))).join(" ");
assert(probes.length===1,"not one missing split");
assert(U===sup(roots(F),true),"unexpected matching deletion");
for(let i=0;i<20;i++)if((tri[i]&U)===tri[i])
  assert(trip[i]===probes[0] || trip[i]===(63^probes[0]),"non-side triangle");
// At support S of size at least two, enumerate all connected robust
// subgraphs and check single-root, simultaneous edge and probe coverage.
function states(S) {
  const I=members(S), mixed=I.some(i=>tags[i][0]!==tags[I[0]][0]);
  const opts=lists.filter(l=>l.a.length===2||!(l.m&S)), R=[];
  for(let x of opts)for(let y of opts) {
    if((x.m&y.m)||(mixed&&x.q[0]===y.q[0]))continue;
    let hit=0,A=0;
    for(let a of x.a)for(let b of y.a){
      const roots=I.filter(i=>H[B(a)|B(b)|B(i)]).reduce((s,v)=>s|B(v),0);
      hit|=roots; A|=edgeMask[roots];
    }
    if(hit===S)R.push({x:x.m,y:y.m,cov:x.cov|y.cov,A});
  }
  let result=[];
  for(let g=edgeMask[S];g;g=(g-1)&edgeMask[S])if(conn(g,S)){
    const Z=R.filter(z=>!(g&~z.A));
    if(Z.reduce((s,z)=>s|z.cov,0)===3)result.push({S,g,Z});
  }
  return result;
}
const pool=[];
for(let S=1;S<64;S++)if(members(S).length>=2)pool.push(...states(S));
const seeds=pool.filter(p=>numEdges(p.g)>=members(p.S).length);
assert(seeds.length===12,"cyclic states");
// Bipartition of the graph whose vertices are slot lists and edges are rows.
function forced(p) {
  const side=new Map([[p.Z[0].x,0]]);
  for(let pass=0;pass<lists.length;pass++)for(let {x,y} of p.Z)
    if(side.has(x)&&!side.has(y))side.set(y,1-side.get(x));
  let a=[63,63];
  for(let {x,y} of p.Z){
    assert(side.has(x)&&side.has(y)&&side.get(x)!==side.get(y),"bipartition");
    a[side.get(x)]&=x;
    a[side.get(y)]&=y;
  }
  const [x,y]=a;
  assert(x&&y&&!(x&y)&&((x|y|p.S)===63),"switch lower list");
  return {M:x|y,g:edgeBit[x]|edgeBit[y]};
}
const at=(m,t)=>!(m&~t.S)&&!(edgeBit[m]&~t.g);
// Rows about q, r, w have the same two absolute directions, approaching
// r-q and w-q. The q-row points to r in column x and w in column y.
function passes(q,r,w){
  let common=63;
  for(let a of q.Z)if(at(a.x,r)&&at(a.y,w))
    for(let b of r.Z)if(!((a.x&b.x)|(a.y&b.y)))
      for(let c of w.Z)if(!(((a.x|b.x)&c.x)|((a.y|b.y)&c.y))){
        common&=a.x;
        if(!common)return true;
      }
  return false;
}
let total=0,oneWay=0,both=0;
for(let w of seeds){
  let {M,g}=forced(w);
  let P=pool.filter(t=>(t.S&M)===M&&!(g&~t.g));
  total+=P.length**2;
  for(let q of P)for(let r of P)if(passes(q,r,w)){
    oneWay++;
    if(passes(r,q,w))both++;
  }
}
console.log(F,name(probes[0]),edgeList(U),pool.length,seeds.length,total,oneWay,both);
assert(pool.length===101 && total===7467 && oneWay===({81887:303,90047:321,98043:310})[F],"counts");
assert(!both,"live reciprocal state pair");
}
