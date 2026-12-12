// Paired profile with both complementary rainbows: 245724.
// Standalone Node replay, no inputs. The text proves the geometric predicates.
const h = "aAbBcC", V = [0,1,2,3,4,5], axes = [3,12,48];
const bit = i => 1 << i;
const members = m => V.filter(i => m & bit(i));
const name = m => members(m).map(i => h[i]).join("");
const pairs = V.flatMap(i => V.filter(j => j>i).map(j => [i,j]));
const edgeBit = new Int32Array(64);
pairs.forEach(([i,j],k) => { if ((i^1)!==j) edgeBit[bit(i)|bit(j)] = bit(k); });
const edgeMask = new Int32Array(64), H = new Int8Array(64);
for (let m=0; m<64; ++m) {
  for (const [i,j] of pairs) if ((m & bit(i)) && (m & bit(j)))
    edgeMask[m] |= edgeBit[bit(i)|bit(j)];
  if (members(m).length===3 && (m===21 || m===42 || axes.some(d => (m&d)===d))) H[m]=1;
}
const tags = V.map(i => [[1,1,-1],[1,-1,1],[1,-1,-1]].map(p => (i%2?-1:1)*p[i>>1]));
const lists = [...V.map(bit), ...pairs.map(([i,j])=>bit(i)|bit(j)).filter(m=>edgeBit[m])]
  .map(m => {
    const a=members(m), q=tags[a[0]].map((v,j)=>v===tags[a.at(-1)][j]?v:0);
    const cov=q.reduce((s,v,j)=>v?s|bit(2*j+Number(v<0)):s,0);
    return {m,a,q,cov};
  });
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
function build(S,ring) {
  const I=members(S), mixed=tags[I[0]].map((v,k)=>I.some(i=>tags[i][k]!==v));
  const options=lists.filter(x=>x.a.length===2 || !(x.m&S));
  const adj=(x,y)=>!(x.m&y.m) && mixed.every((f,k)=>!f || x.q[k]!==y.q[k]);
  const W=[], rows=[];
  function testSectors() {
    // Only at q_j: all probes mixed, and each hue has a unit witness.
    for(let j=0;j<6;j++) {
      const q=W[j].q, l=W[(j+5)%6].q;
      // For a mixed sign, the previous slot's nonzero sign is forbidden
      // in a punctured bilateral tangent sector at the root.
      const allowed=I.filter(i=>q.every((s,k)=>s || tags[i][k]===-l[k]));
      if(allowed.length<2)return false;
    }
    return true;
  }
  function add() {
    if(ring && !testSectors())return;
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
    if(Z.reduce((s,x)=>s|x.cov,0)!==63)continue;
    types.push({S,g,Z});
  }
  return {rows,types};
}
function assert(b,msg){if(!b)throw Error(msg);}
const checks=[[21,102,3,0],[37,4864,3,0],[15,1006,5,1],[23,112,2,0],
              [39,150,6,0],[31,82,3,0],[63,12,6,0]];
for(const [S,r,n,c] of checks) {
  const {rows,types}=build(S,false);
  if(S===15)assert(rows.every(x=>x.W.every(m=>m&48)),"missing axis C");
  const cyc=types.filter(t=>pairs.filter((_,j)=>t.g&bit(j)).length>=members(S).length);
  assert(rows.length===r && types.length===n && cyc.length===c,"first screen "+name(S));
  for(let t of cyc)assert(S===15 && t.g===edgeMask[15],"unexpected robust cycle");
  console.log(name(S),rows.length,types.length,cyc.length);
}

function at(m,t) {return !(m&~t.S) && !(edgeBit[m]&~t.g);}
function match(t,u) {
  // W[0] points toward w. X[5] tends to the second center, Y[1] to the first.
  // A literal common to all compatible lists at either reciprocal slot is impossible.
  let a=63,b=63;
  for(let x of t.Z)if(!(x.W[0]&3)&&at(x.W[5],u))for(let y of u.Z)
    if(!(y.W[0]&3)&&at(y.W[1],t)&&x.W.every((m,i)=>!(m&y.W[(i+5)%6]))){
      a&=x.W[5]; b&=y.W[1];
    }
  return !(a|b);
}

const states=[];let total=0;
for(let S=3;S<64;S+=4){
  const {types,rows}=build(S,true);
  total+=rows.length;
  states.push(...types);
}
let hits=0;
for(let t of states)for(let u of states)if(match(t,u)){
  assert((t.S===15&&u.S===51)||(t.S===51&&u.S===15),"unexpected live pair");
  ++hits;
}
console.log("Ring charts, states, ordered pairs, live pairs:",total,states.length,states.length**2,hits);
assert(total===2020 && states.length===38 && hits===50,"ring counts");
console.log("PASS: only exact aAbB opposite aAcC across adjacent ring centers.");
