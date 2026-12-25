// Independent BigInt reconstruction of the finite mixed-radical spindle.
// H-words use modular arithmetic to select minimum-cost Bezout coefficients.
// Undirected adjacency sets and vertex triples, not submitted edge Map.
const check=(x,s)=>{if(!x)throw Error(s)};
const V=[],I=new Map(),adj=[];
const H=[114n,0n,0n],W=[78n,0n,48n],WB=[78n,0n,-48n],basis=[H,W,WB];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const minus=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]];
const times=(k,a)=>[k*a[0],k*a[1],k*a[2]];
const abs=x=>x<0n?-x:x, sgn=x=>x<0n?-1n:x>0n?1n:0n;
const mod=(x,m)=>(x%m+m)%m;
const tag=a=>a.map(String).join(':');
const same=(a,b)=>a.every((x,j)=>x===b[j]);
const isUnit=([x,b,c])=>b*c===0n&&x*x+2n*b*b+3n*c*c===12996n;
function id(a){
  const t=tag(a);if(!I.has(t)){I.set(t,V.length);V.push(a);adj.push(new Set());}
  return I.get(t);
}
function link(a,b){
  check(isUnit(minus(a,b)),'non-unit selected edge');
  const i=id(a),j=id(b);check(i!==j,'loop');
  adj[i].add(j);adj[j].add(i);
}
function makeWord(k,l,target,balance){
  const steps=[];let A=abs(k),B=abs(l),x=0n;
  const sk=sgn(k),sl=sgn(l);
  while(A+B>0n){
    // Deterministic geometric interleaving used in the supplied construction.
    let horizontal=A>0n&&(B===0n||(balance?abs(x+114n*sk-target)<abs(x+156n*sl-target):
      (x<target?sk>0n:sk<0n)));
    if(horizontal){steps.push(times(sk,H));--A;x+=114n*sk;}
    else{check(B>0n,'empty pair');steps.push(times(sl,W),times(sl,WB));--B;x+=156n*sl;}
  }
  check(x===target,'word target');
  return steps;
}
function bezout(m){
  check(m%6n===0n,'nonmultiple of six');
  const q=m/6n;
  // 26 has inverse 11 modulo 19. Minimize a convex piecewise
  // linear cost on this arithmetic progression; for these specific small q
  // it suffices to check integers within two of each breakpoint.
  const l0=mod(11n*q,19n),k0=(q-26n*l0)/19n;
  const centers=[-Number(l0)/19,Number(k0)/26];
  const ts=new Set();
  for(const center of centers)for(let i=Math.floor(center)-2;i<=Math.ceil(center)+2;i++)ts.add(i);
  let best=null;
  for(const t of ts){
    const l=l0+19n*BigInt(t),k=k0-26n*BigInt(t),cost=abs(k)+2n*abs(l);
    if(!best||cost<best.cost||cost===best.cost&&l<best.l)best={k,l,cost};
  }
  check(best.k*114n+best.l*156n===m,'bezout target');
  return [best.k,best.l];
}
function walk(a,steps){
  id(a);let p=a;
  for(const step of steps){const q=plus(p,step);link(p,q);p=q;}
  return p;
}
function horiz(p,m){
  const [k,l]=bezout(m),q=walk(p,makeWord(k,l,m,false));
  check(same(q,plus(p,[m,0n,0n])),'horizontal endpoint');
  return q;
}
function liftB(p,sg){
  const q=plus(p,[0n,36n*sg,0n]);
  const L=horiz(q,-102n),R=horiz(q,102n);
  link(p,L);link(p,R);return q;
}
const roots=[[8n,0n,0n],[60n,4n,0n],[22n,80n,0n],[60n,156n,0n],[104n,136n,0n],
  [46n,-76n,0n],[142n,212n,0n]];
const localPairs=[
  [0,2,14n,80n],[0,1,-38n,76n],[0,5,38n,-76n],
  [1,2,-38n,76n],[1,5,-14n,-80n],[2,4,82n,56n],
  [2,3,38n,76n],[3,6,82n,56n],[3,4,-82n,-56n],[4,6,38n,76n],[5,6,null,null]];
let wraps=[];
for(const [i,j,a,b] of localPairs){
  let p=roots[i],q=roots[j];
  if(a!==null){const z=plus(p,[a,b,0n]);link(p,z);p=z;}
  const dx=q[0]-p[0],db=q[1]-p[1];
  check(db%36n===0n&&dx%6n===0n&&(a===null?dx%18n!==0n:dx%18n===0n),'wrong correction parity');
  wraps.push([i,j,Number(dx),Number(db)]);
  p=horiz(p,dx);
  while(p[1]!==q[1])p=liftB(p,sgn(q[1]-p[1]));
  check(same(p,q),'root mismatch');
}
const loop=makeWord(-26n,19n,0n,true);
check(loop.length===64&&same(walk(roots[0],loop),roots[0]),'64 relation');
const baseN=V.length,baseV=V.slice(),baseE=[];
for(let i=0;i<baseN;i++)for(const j of adj[i])if(i<j)baseE.push([i,j]);
const queue=[id(roots[0])],seen=new Set(queue);
for(let i=0;i<queue.length;i++)for(const j of adj[queue[i]])if(!seen.has(j)){seen.add(j);queue.push(j);}
check(seen.size===baseN,'base disconnected');
// Reconstruct seven-point ladder from triangle triples directly.
for(const s of basis){
  const t=[(s[0]-3n*s[2])/2n,0n,(s[0]+s[2])/2n];
  check(isUnit(s)&&isUnit(t)&&isUnit(minus(s,t)),'triangle directions');
  for(const p of baseV){
    const top=[0n,1n,2n,3n].map(n=>plus(p,times(n,s)));
    const bot=top.slice(0,3).map(a=>plus(a,t));
    const triples=[];
    for(let i=0;i<3;i++){triples.push([top[i],top[i+1],bot[i]]);
      if(i<2)triples.push([top[i+1],bot[i],bot[i+1]]);
    }
    for(const [a,b,c] of triples){link(a,b);link(b,c);link(c,a);}
  }
  for(const [i,j] of baseE)for(const n of [1n,2n])link(plus(baseV[i],times(n,s)),plus(baseV[j],times(n,s)));
}
// Unit arithmetic and explicit four coloring of all selected edges.
const four=([x,b,c])=>Number(2n*mod(x,2n)+mod(x+2n*b+c,4n)/2n);
const edges=[];
for(let i=0;i<V.length;i++)for(const j of adj[i])if(i<j){
 check(isUnit(minus(V[i],V[j])),'final unit check');
 check(four(V[i])!==four(V[j]),'four color failure');
 edges.push([i,j]);
}
const maxima=[0,1,2].map(j=>Number(V.reduce((m,a)=>abs(a[j])>m?abs(a[j]):m,0n)));
const stats={baseVertices:baseN,baseEdges:baseE.length,vertices:V.length,selectedEdges:edges.length,coordinateMax:maxima};
check(baseN===368&&baseE.length===384&&V.length===5084&&edges.length===11032,'counts');
check(maxima.join(',')==='670,212,207','maxima');
const vertices=V.map(v=>v.map(Number));
globalThis.__coldSpindle={vertices,selectedEdges:edges,stats,wraps,fourColors:V.map(four)};
console.log({stats,wraps,fourColorCounts:[0,1,2,3].map(c=>V.filter(a=>four(a)===c).length)});

// Optional complete induced-edge check: all horizontal/radical coefficients of a
// unit step in this integer embedding are bounded by 114, and bc=0 necessarily.
const allDir=new Map();
for(let a=-114n;a<=114n;a++)for(let z=-114n;z<=114n;z++){
  if(a*a+2n*z*z===12996n){const d=[a,z,0n];allDir.set(tag(d),d);}
  if(a*a+3n*z*z===12996n){const d=[a,0n,z];allDir.set(tag(d),d);}
}
let induced=0;
for(let i=0;i<V.length;i++)for(const d of allDir.values()){
  const j=I.get(tag(plus(V[i],d)));
  if(j!==undefined&&j>i){check(four(V[i])!==four(V[j]),'incidental edge color failure');induced++;}
}
check(allDir.size===34&&induced===18082,'induced edge count');
globalThis.__coldSpindle.inducedEdges=induced;
console.log({allSignedStepDirections:allDir.size,inducedEdges:induced,incidentalEdges:induced-edges.length});
