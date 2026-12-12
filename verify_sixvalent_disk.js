"use strict";
// Exact finite check for the six-valent disk theorem. Node.js, no packages.
function check(ok, msg) { if (!ok) throw Error(msg); }
const hues = [0,1,2,3,4,5], allDifferent = a => new Set(a).size === a.length;
function* words(alphabet, prefix=[]) {
  yield prefix;
  for (const x of alphabet) yield* words(alphabet.filter(y => x !== y), prefix.concat(x));
}
// Each sector has a nonempty rim word. With two pieces its internal
// split may also have a point-only exterior contact of the third hue.
const W = [];
for (const a of words([2,3,4])) if (a.length) {
  W.push({a, point:null});
  if (a.length === 2) W.push({a, point:9-a[0]-a[1]});
}
function pos(w, h) {
  const i = w.a.indexOf(h);
  return i >= 0 ? [i,i+1] : w.point === h ? [1,1] : null;
}
// At x_i the left sector's offsets are shifted down by one. A hue
// seen on an adjacent sector may not reappear except on its incident
// end piece. The exception is a hue of the other spoke-neighbor,
// which never occurs on that sector's rim word in the first place.
function tipFans(u,v) {
  const a = u.a.at(-1)-1, b = v.a[0], out = [];
  for (const f of words([1,2,3,4])) {
    if (f[0] !== a || f.at(-1) !== b) continue;
    if (f.some(h => h!==a && pos(u,h+1) || h!==b && pos(v,h))) continue;
    if (f.length === 1 && (u.a.length===1 || v.a.length===1)) continue;
    if (f.length === 4 && (u.a.length!==1 || v.a.length!==1)) continue;
    if (f.length < 4 && u.a.length===1 && v.a.length===1) continue;
    out.push(f);
  }
  return out;
}
const tips = W.map(u => W.map(v => tipFans(u,v)));
// Opposite-sector tangent constraints. The remaining weak comparisons
// between internal cut parameters are checked by cuts() below.
function ok(u,v) {
  const l = pos(u,4), r = pos(v,2);
  return !l || !r || (l[0] > 0 && r[1] < v.a.length);
}
const pairs = [];
for (let i=0;i<W.length;i++) for (let j=0;j<W.length;j++)
  if (ok(W[i],W[j]) && ok(W[j],W[i])) pairs.push([i,j]);
const edges = pairs.map(([i,j]) => {
  const out = [];
  pairs.forEach(([k,l], next) => {
    for (const f of tips[i][k]) for (const g of tips[j][l]) {
      if (f.includes(1) && pos(W[j],4) || g.includes(1) && pos(W[i],4) ||
          f.includes(4) && pos(W[l],2) || g.includes(4) && pos(W[k],2)) continue;
      out.push({next,f,g});
    }
  });
  return out;
});
function reversed(e) { return {f:e.g, g:e.f}; }
function compatible(a,b) {
  return !(a.f.includes(4) && b.g.includes(1) || a.g.includes(4) && b.f.includes(1));
}
function* sextets() {
  for (let i=0;i<pairs.length;i++) {
    const j = pairs.findIndex(([a,b]) => a===pairs[i][1] && b===pairs[i][0]);
    for (const x of edges[i]) for (const y of edges[x.next]) if (compatible(x,y))
      for (const z of edges[y.next]) if (z.next===j && compatible(y,z) && compatible(z,reversed(x))) {
        const [a,d]=pairs[i], [b,e]=pairs[x.next], [c,f]=pairs[y.next];
        yield {w:[a,b,c,d,e,f].map(k => W[k]), f:[z.g,x.f,y.f,z.f,x.g,y.g]};
      }
  }
}
// Canonicalization only discards dihedral copies: reverse order,
// send x_i to x_{-i}, and relabel P_i as P_{-i-1}.
function key({w,f}, base=0, flip=false) {
  const fields = [];
  for (let j=0;j<6;j++) {
    const i=(base+(flip?6-j:j))%6, v=w[(i+(flip?5:0))%6];
    const r=flip ? f[i].slice().reverse().map(h=>5-h) : f[i];
    const a=flip ? v.a.slice().reverse().map(h=>6-h) : v.a;
    const p=v.point === null ? "" : "("+(flip?6-v.point:v.point)+")";
    fields.push(r.join("")+":"+a.join("")+p);
  }
  return fields.join(" ");
}
function canonical(S) {
  const k=key(S);
  for (const i of hues) for (const b of [false,true]) if (key(S,i,b)<k) return false;
  return true;
}
// Cyclic list of rim junctions. Each change in the exterior fan
// creates an outward edge, whose following exterior cell is recorded.
function ring({w,f}) {
  const X=[], by=[], G=[];
  for (let i=0;i<6;i++) {
    const {a,point}=w[i], row=[];
    for (let j=0;j<a.length;j++) {
      const ns = j===0 ? f[i] : point===null ? [a[j-1],a[j]] : [a[j-1],point,a[j]];
      const h=ns.map(t=>(t+i)%6), x={id:X.length,i,j,h};
      x.fan=(j===0?[(i+5)%6,i]:[i]).concat(h);
      check(allDifferent(x.fan), "repeated rim hue");
      row.push(x); X.push(x);
      for (let k=1;k<h.length;k++) G.push({id:G.length, h:h[k], a:x});
    }
    by.push(row);
  }
  for (const g of G) {
    g.prev=G[(g.id+G.length-1)%G.length]; g.next=G[(g.id+1)%G.length];
    g.b=g.next.a;
    g.rim=[g.a];
    while (g.rim.at(-1)!==g.b) g.rim.push(X[(g.rim.at(-1).id+1)%X.length]);
    g.c=g.rim.length-1;
    g.fixed=[g.prev.h,...g.rim.slice(0,-1).map(x=>x.i),g.next.h];
    if (!allDifferent([g.h,...g.fixed]) || g.c>2) return null;
    g.points=g.rim.map((x,j)=>x.fan.filter(h=>h!==g.h && h!==g.fixed[j] && h!==g.fixed[j+1]));
  }
  check(G.length>=6, "too few cells");
  return {w,X,by,G};
}
// The fractional cut of x is 0 for a tip; otherwise it is in (0,1).
// 0 = no comparison, 1 = weak, 2 = strict. The same numeral 0 is
// used as the index for all zero cuts.
function cuts({w,X,by,G}) {
  const M=X.map(()=>new Uint8Array(X.length));
  const v=x=>x.j===0?0:x.id;
  const le=(a,b,t=1)=>{ M[v(a)][v(b)]=Math.max(M[v(a)][v(b)],t); };
  const slots=(a,b)=>b.i-a.i+(a.id>b.id?6:0);
  for (const x of X) le(x,x);
  for (let i=0;i<6;i++) {
    const row=by[i];
    for (let j=1;j<row.length;j++) le(row[j-1],row[j],2);
    const k=(i+3)%6, a=pos(w[i],4), b=pos(w[k],2);
    if (a && b) le(by[k][b[1]],row[a[0]]);
  }
  for (const g of G) {
    const d=slots(g.a,g.b);
    if (d>1) return null;
    if (d===1) le(g.b,g.a); // width at most one
    for (const r of G) if (r!==g && r.h===g.h) {
      const gap=slots(g.b,r.a);
      if (gap<1) return null;
      if (gap===1) le(g.b,r.a); // gap at least one
    }
  }
  for (let k=0;k<M.length;k++) for (let i=0;i<M.length;i++) if (M[i][k])
    for (let j=0;j<M.length;j++) if (M[k][j])
      M[i][j]=Math.max(M[i][j],M[i][k],M[k][j]);
  if (M.some((row,i)=>row[i]===2)) return null;
  return (a,b)=>{ // Does the forward span from a to b have a chance to be < 2?
    const d=slots(a,b);
    return d<2 || d===2 && M[v(a)][v(b)]===0;
  };
}
function* candidates() {
  for (const S of sextets()) if (canonical(S)) {
    const r=ring(S);
    if (r && (r.spanOK=cuts(r))) { r.key=key(S); yield r; }
  }
}
// Edge order on an exterior tile: preceding outward edge, c rim
// edges, following outward edge, then a word q of free edges.
// Vertex j is where edges j-1,j meet, so its rim vertices are
// 1,...,c+1. L,R are the additional point hues at the outer ends
// of the preceding and following outward edges; for empty q, L
// describes the one common vertex. Unspecified corners are relaxed.
function cell(o,L=[],R=[]) {
  const {g,q,E}=o, {c}=g, n=E.length, b=c+1, t=(c+2)%n;
  const P=E.map(()=>[]), active=E.map(()=>false), unit=E.map(()=>new Uint8Array(n));
  g.points.forEach((p,j)=>{P[j+1]=p;});
  P[0]=L; if (q.length) P[t]=R;
  const marks=[];
  function mark(i,j) {
    check(i!==j,"degenerate pair");
    if (!unit[i][j]) {
      unit[i][j]=unit[j][i]=1;
      marks.push([Math.min(i,j),Math.max(i,j)]);
    }
  }
  for (let i=0;i<n;i++) for (const h of P[i]) {
    const e=E.indexOf(h);
    if (e<0) {
      for (let j=0;j<i;j++) if (P[j].includes(h)) mark(i,j);
    } else {
      check(e!==i && (e+1)%n!==i,"incident point hue");
      if ((1<=e && e<=c) || active[e]) return null;
      active[e]=true;
      mark(i,e); mark(i,(e+1)%n);
    }
  }
  for (const [i,j] of marks) {
    if (1<=i && j<=b && !(i===1 && j===b)) return null;
    for (const [u,v] of marks) if (u!==i && u!==j && v!==i && v!==j)
      if ((i<u && u<j)===(i<v && v<j)) return null;
  }
  const short=x=>x.j===0 && x.fan.length===4;
  if (short(g.a) && unit[0][1] || short(g.b) && unit[t][b]) return null;
  return {o,active,unit,b,t};
}
function prepare({G}) {
  for (const g of G) {
    g.options=[]; g.empty=null;
    for (const q of words(hues.filter(h=>h!==g.h && !g.fixed.includes(h)))) {
      const o={g,q,E:g.fixed.concat(q),start:[],end:[]};
      if (o.E.length<3 || !cell(o)) continue;
      if (q.length) g.options.push(o); else g.empty=o;
    }
  }
}
// A radial block is the consecutive list of exterior tiles at a
// common outer endpoint, from a nonempty q to the next such q.
// Other incident sectors may occur on the outward side.
function* fanList(S) {
  const H=S.map(o=>o.g.h), u=S[0].q[0], v=S.at(-1).q.at(-1);
  if (!allDifferent(H)) return;
  if (u===H.at(-1) && v===H[0] && H.length>=3) { yield H; return; }
  if (H.includes(u) || H.includes(v)) return;
  if (u===v) { yield H.concat(u); return; }
  for (const p of words(hues.filter(h=>!H.includes(h) && h!==u && h!==v)))
    yield H.concat(v,p,u);
}
// The whole interval from a to b is within one unit of the
// outside endpoint. Thus a marked unit rim contact is extremal.
function fits(S,V) {
  const a=S[0].g.a,b=S.at(-1).g.b;
  for (let i=0;i<S.length;i++) {
    const {g}=S[i], v=V[i], u=i===S.length-1 ? 0 : v.t;
    for (let j=0;j<g.rim.length;j++)
      if (v.unit[u][j+1] && g.rim[j]!==a && g.rim[j]!==b) return false;
    if (i && V[i-1].active[V[i-1].b] && v.active[0]) return false;
  }
  return true;
}
function blocks(r) {
  prepare(r);
  const B=[];
  for (const g of r.G) {
    const mid=[];
    for (let h=g.next;mid.length<=4;h=h.next) {
      if (r.spanOK(g.a,h.b)) for (const p of g.options) for (const q of h.options) {
        const S=[p,...mid,q];
        for (const F of fanList(S)) {
          const n=F.length;
          const P=S.map((o,i)=>F.filter((_,j)=>j!==i && j!==(i+1)%n && j!==(i+n-1)%n));
          const V=S.map((o,i)=>cell(o,i===0?[]:P[i],i===S.length-1?[]:P[i]));
          if (V.every(Boolean) && fits(S,V)) {
            const b={S,F,P,V};
            B.push(b); p.start.push(b); q.end.push(b);
          }
        }
      }
      if (!h.empty) break;
      mid.push(h.empty);
    }
  }
  return B;
}
// Link blocks x,y through the same complete exterior tile o.
// When o has just one free edge, inspect its other side K too.
// Its neighbors beyond o at the two ends must be differently
// colored. If the first hue reappears as a point neighbor at
// the other end, the corresponding edge is active for K.
function link(x,y) {
  const o=y.S[0], v=cell(o,x.P.at(-1),y.P[0]);
  if (!v) return null;
  if (o.q.length===1) {
    const L=x.F[(x.S.length+1)%x.F.length], R=y.F.at(-2);
    if (L===R) return null;
    if (x.F.length===x.S.length+1 && y.F.slice(1,-2).includes(L) &&
        x.V[0].active[x.V[0].t]) return null;
  }
  return v;
}
// Each link is a full choice at one exterior tile whose free
// word is nonempty. Recheck the common block with both cells
// complete. Delete links with no predecessor or no successor.
function survive(B) {
  const links=[];
  for (const b of B) b.next=[];
  for (const x of B) for (const y of x.S.at(-1).start) {
    const v=link(x,y);
    if (v) {
      const l={x,y,v,I:[],O:[]};
      x.next.push(l); links.push(l);
    }
  }
  for (const p of links) for (const q of p.y.next) {
    const {S,V}=p.y, W=V.slice();
    W[0]=p.v; W[W.length-1]=q.v;
    if (fits(S,W)) { p.O.push(q); q.I.push(p); }
  }
  let changed=true;
  while (changed) {
    changed=false;
    for (const l of links) if (!l.dead && (!l.I.some(p=>!p.dead) || !l.O.some(p=>!p.dead))) {
      l.dead=true; changed=true;
    }
  }
  return links.filter(p=>!p.dead);
}
function describe(b) {
  const j=b.S[0].g.id, anchor=Math.floor(j/2);
  const fmt=a=>a.map(h=>(h-anchor+6)%6).join("");
  return (j%2?"B":"A")+":"+b.S.map(o=>fmt(o.q)).join("/")+" "+fmt(b.F);
}
const stats={oppositePairs:pairs.length, steps:edges.flat().length,
  sextets:0, canonical:0, rings:0, blocks:0, links:0};
for (const S of sextets()) {
  stats.sextets++;
  if (canonical(S)) stats.canonical++;
}
const surviving=[], types=new Set();
for (const r of candidates()) {
  stats.rings++;
  const B=blocks(r), L=survive(B);
  stats.blocks+=B.length; stats.links+=L.length;
  if (L.length) {
    surviving.push(r.key);
    for (const l of L) types.add(describe(l.y));
  }
}
check(surviving.length===1 && surviving[0]===Array(6).fill("13:32").join(" "), "unexpected rim");
const expected=[
  "A:4/51 32154", "A:54//05 3245", "A:54/5 325", "A:54/51 32145", "A:54/51 3215",
  "B:5/05 245", "B:5/5 245", "B:51/05 245", "B:51/5 245"
];
check([...types].sort().join(",")===expected.sort().join(","), "unexpected block list");
console.log(JSON.stringify({stats,surviving,blocks:[...types].sort()}));
