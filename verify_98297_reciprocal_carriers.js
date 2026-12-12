// Profile 98297: single-site angular screen, reciprocal compatibility and bipartite carriers.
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
for(let F of [98297]){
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

let T=[];for(let S=5;S<=63;S++)if((S&5)===5&&connected(S,edgeMask[S]))T.push(...build(S).types);
const at=(m,u)=>!(m&~u.S)&&!(edgeBit[m]&~u.g);
function comp(t,u){
 let a=63,b=63;
 for(let x of t.Z)if(at(x.W[5],u))for(let y of u.Z)
   if(at(y.W[1],t)&&x.W.every((m,j)=>!(m&y.W[(j+5)%6]))){
    a&=x.W[5];b&=y.W[1];
    if(!(a|b))return true;
   }
 return false;
}

assert(probes.map(name).join(" ")==="124 125","probe sides");
assert(edgeList(U)==="12 13 14 24 25 36 46 56","upper graph");
assert(U===sup(roots(F),false),"one-sided tests suffice");
assert(T.length===21,"expected 21 states");
// Indices refer to the deterministic order of state enumeration.
// Their indices need not be used in the proof.
const A=[7], B1=[5,13,14,15,16,18,19], C=[11,17], D=[12,20];
const links=(X,Y,i,j)=>(X.includes(i)&&Y.includes(j))||(X.includes(j)&&Y.includes(i));
let live=0;
for(let i=0;i<T.length;i++)for(let j=0;j<T.length;j++){
  const v=comp(T[i],T[j]);
  assert(v===(links(A,B1,i,j)||links(C,D,i,j)),"wrong pair "+i+" "+j);
  if(v)++live;
}
assert(live===22,"ordered pair count");
for(const [block,d] of [[A,24],[C,6],[D,34]]){
  assert(!edgeBit[d],"carrier pair may have a common arc");
  for(const i of block) {
    assert(T[i].Z.every(x=>x.W.every(m=>m&d)),"missing carrier");
    console.log(i,name(T[i].S),edgeList(T[i].g),"slot alphabet",alpha(T[i]),"carrier",name(d));
  }
}
console.log("PASS: 21 states, 22 ordered adjacencies; K1,7 and K2,2 after isolates.");
}
