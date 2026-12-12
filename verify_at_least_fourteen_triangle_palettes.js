// Last four 13-face masks: exact local rows and forced mate hexad.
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
const tests=[
  // mask, continuum upper graph, unique cyclic S (zero if none), cyclic charts,
  // slot alphabet, hexad's forced minimum support, hexad states and alphabets
  [81883,"12 13 15 24 34 46 56",15,2,"15 46",57,[[57,130,"13 12 2 24 3 34"]]],
  [81885,"12 13 24 35 46 56",0,0,"",0,[]],
  [90031,"12 13 25 34 36 45 56",60,128,"1 2 13 25",3,
    [[3,2434,"3 5 25 45 56 13 34 36 4 6"],[7,38,"4 56 5 34 25 36"],[19,38,"3 45 13 56 4 36"]]],
  [90043,"12 13 24 25 34 36 56",15,2,"25 36",54,[[54,130,"1 4 24 34 12 13"]]]
];
for(let [F,upper,seed,count,alphabet,M,ring] of tests){
const H=Array.from({length:64},(_,m)=>Boolean(tb[m]&F)),pairs=E,bit=B,members=m=>V.filter(i=>m&bit(i)), name=m=>members(m).map(i=>i+1).join(""), U=sup(roots(F),true), probes=all.filter(i=>!(F&B(i))&&!(F&B(19-i))).map(i=>trip[i]),tags=V.map(i=>probes.map(m=>m&B(i)?1:-1)),edgeBit=Array.from({length:64},(_,m)=>eb[m]&U),edgeMask=Array.from({length:64},(_,m)=>E.reduce((s,e,i)=>s|((mask(e)&m)===mask(e)?B(i)&U:0),0));
const lists=[...V.map(bit), ...E.map(mask).filter(m=>edgeBit[m])].map(m=>{const a=members(m),q=tags[a[0]].map((v,j)=>v===tags[a.at(-1)][j]?v:0);const cov=q.reduce((s,v,j)=>v?s|B(2*j+Number(v<0)):s,0);return {m,a,q,cov};});
function connected(S,G) {
  let r=S&-S;
  for(let k=0;k<6;k++) {
    let last=r;
    for(let j=0;j<pairs.length;j++) if(G&bit(j)) {
      let [a,b]=pairs[j], m=bit(a)|bit(b);
      if (m&r) r|=m;
    }
    if(r===last)break;
  }
  return r===S;
}
function build(S) {
  const I=members(S), mixed=tags[I[0]].map((v,k)=>I.some(i=>tags[i][k]!==v));
  const options=lists.filter(x=>x.a.length===2 || !(x.m&S));
  const adj=(x,y)=>!(x.m&y.m) && mixed.every((f,k)=>!f || x.q[k]!==y.q[k]);
  const W=[], rows=[];
  function add() {
    let hit=0, E=0;
    const X=[];
    function choose() {
      if(X.length<6) {
        for(let i of W[X.length].a){X.push(bit(i)); choose(); X.pop();}
        return;
      }
      let R=0;
      for(const i of I)if(X.every((x,j)=>H[bit(i)|x|X[(j+1)%6]]))R|=bit(i);
      hit |= R;
      E |= edgeMask[R];
    }
    choose();
    if(hit===S && connected(S,E))
      rows.push({W:W.map(x=>x.m), E, cov:W.reduce((s,x)=>s|x.cov,0)});
  }
  function next() {
    if(W.length===6){add();return;}
    for(let x of options) {
      if(W.length && !adj(x,W.at(-1)))continue;
      if(W.length===5 && !adj(x,W[0]))continue;
      W.push(x); next(); W.pop();
    }
  }
  next();
  const types=[];
  for(let g=edgeMask[S];g;g=(g-1)&edgeMask[S]) if(connected(S,g)) {
    const Z=rows.filter(x=>(x.E&g)===g);
    if(Z.reduce((s,x)=>s|x.cov,0)!==15)continue;
    types.push({S,g,Z});
  }
  return {rows,types};
}


const numEdges=g=>E.filter((_,j)=>g&B(j)).length;
const edgeList=g=>E.filter((_,j)=>g&B(j)).map(e=>name(mask(e))).join(" ");
const alpha=t=>[...new Set(t.Z.flatMap(x=>x.W.map(name)))].sort().join(" ");
const order=s=>s.split(" ").sort().join(" ");
assert(edgeList(U)===upper && !tri.some(e=>(U&e)===e),"upper graph");
assert(probes.length===2,"expected two binary probes");
const cycles=[];
for(let S=1;S<=63;S++){
  if(!connected(S,edgeMask[S])||numEdges(edgeMask[S])<members(S).length)continue;
  for(let t of build(S).types)if(numEdges(t.g)>=members(S).length)cycles.push(t);
}
assert(cycles.length===(seed?1:0),"cycle count");
if(!seed){console.log(F,"no cyclic state");continue;}
const t=cycles[0];
assert(t.S===seed && t.Z.length===count && alpha(t)===order(alphabet),"cyclic slots");
const outside=63^seed;
for(let [d,e] of [[outside&-outside,outside^(outside&-outside)]]){
  assert(members(outside).length===2,"carrier pair");
  for(let {W} of t.Z){
    for(let k=0;k<6;k++){
      assert([d,e].includes(W[k]&outside) && (W[k]&outside)!==(W[(k+1)%6]&outside),"alternation");
    }
  }
  let all=t.Z.flatMap(x=>x.W);
  let forced=[d,e].reduce((s,b)=>s|all.filter(m=>m&b).reduce((a,m)=>a&m,63),0);
  assert(forced===M,"switch lower list");
}
let survivors=[];
for(let S=1;S<=63;S++)if((S&M)===M&&connected(S,edgeMask[S])){
  assert([0,1].every(k=>members(S).some(i=>tags[i][k]!==tags[members(S)[0]][k])),"mixed at hexad");
  survivors.push(...build(S).types);
}
assert(survivors.length===ring.length,"ring graph count");
for(let [S,n,a] of ring){
  let T=survivors.filter(t=>t.S===S);
  assert(T.length===1 && T[0].Z.length===n && alpha(T[0])===order(a),"ring rows");
}
console.log(F,"cycle",name(seed),count,"rows; ring",survivors.map(t=>[name(t.S),alpha(t)]));
}
console.log("PASS: all four masks reduce to the stated obstructions.");
