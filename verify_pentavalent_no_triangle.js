"use strict";
// Exact local screen for a five-way center with a triangular sector.
// Angular coordinates use 60 degrees as one unit.
function check(b,s) { if(!b) throw Error(s); }
const hues=[0,1,2,3,4,5], allDifferent=a=>new Set(a).size===a.length;
function* words(alphabet, prefix=[]) {
  yield prefix;
  for (const x of alphabet) yield* words(alphabet.filter(y=>x!==y), prefix.concat(x));
}
// Sector order A,B,E,D,C. Missing hue 5. Optional interior point only on E.
const alphabet=[[2,3],[3,4],[0,4,5],[0,1],[1,2]];
const options=alphabet.map((H,i)=>{
  const out=[];
  for(const a of words(H)) if(a.length) {
    out.push({i,a,point:null});
    if(i===2 && a.length===2) out.push({i,a,point:H.find(h=>!a.includes(h))});
  }
  return out;
});
function* tip(l,r) {
  const a=l.a.at(-1), b=r.a[0];
  if(a===b) {
    if(l.i===2 && l.a.length===1 || r.i===2 && r.a.length===1) return;
    yield [a]; return;
  }
  for(const h of [null,...hues.filter(x=>![a,b,l.i,r.i].includes(x))]) {
    const f=h===null?[a,b]:[a,h,b];
    if(f.some(x=>x!==a && (l.a.includes(x)||l.point===x) ||
                 x!==b && (r.a.includes(x)||r.point===x))) continue;
    yield f;
  }
}
// At x,y,w,z the outside list has one terminal rim neighbor and
// the missing tile. An extra hue may be spare, or may sponsor the
// spoke to the corresponding long tip.
function* flank(w,f) {
  const first=w.i===1 || w.i===4;
  const a=first?w.a[0]:w.a.at(-1);
  const target=[4,2,-1,2,0][w.i];
  const spare=alphabet[w.i].filter(h=>!w.a.includes(h));
  for(const p of words(spare.concat(target))) {
    const g=[a,...p,5]; if(first) g.reverse();
    const active=g.includes(target);
    const repeated=g.some(h=>f.includes(h) && !(w.a.length===1 && w.a[0]===h));
    const forced=f.length===3 && (w.a.length===2 || g.length>=3);
    const full=active||repeated||forced;
    const long=full && w.a.length===1;
    if(long && f.length===1) continue;
    yield {w,g,active,full,long};
  }
}
function* left() {
  for(const C of options[4]) for(const A of options[0]) for(const q of tip(C,A))
    for(const c of flank(C,q)) for(const a of flank(A,q)) {
      if(a.active&&c.active || a.long&&c.long) continue;
      yield {a,c,q};
    }
}
function* right() {
  for(const e of options[2].filter(e=>e.a.length===1)) for(const B of options[1]) for(const D of options[3])
    for(const r of tip(B,e)) for(const v of tip(e,D)) {
      for(const b of flank(B,r)) for(const d of flank(D,v)) {
        if(b.long||d.long|| b.active&&v.includes(1) || d.active&&r.includes(3)) continue;
        yield {b,d,e,r,v};
      }
    }
}
function* stars() {
  const R=[...right()];
  for(const {a,c,q} of left()) for(const {b,d,e,r,v} of R) {
    if(q.includes(1)&&r.includes(0) || q.includes(3)&&v.includes(4)) continue;
    yield {a,b,c,d,e,q,r,v};
  }
}
// Each event x on the unit rim records the complete incident set and
// the ordered list h exterior to the enlarged star. Suppress the M
// sector from this list exactly when the M-tile has been adjoined.
const shortS={id:-1,fan:[0,1,5]}, shortT={id:-2,fan:[3,4,5]};
function ring(K) {
  const {a,b,c,d,e,q:fq,r:fr,v:fv}=K;
  const U=a.g.at(-2)===b.g[1], V=d.g.at(-2)===c.g[1];
  if(U&&(a.g.length===4||b.g.length===4) || V&&(d.g.length===4||c.g.length===4)) return null;
  const X=[],G=[];
  function row(cen,f,h=f) {
    const j=cen.length===2?0:1;
    const x={id:X.length,cen,h,j,fan:cen.concat(f)};
    check(allDifferent(x.fan),"repeated rim hue"); X.push(x);
    for(let k=1;k<h.length;k++) G.push({id:G.length,h:h[k],a:x});
    return x;
  }
  function middle(w) {
    for(let j=1;j<w.a.length;j++)
      row([w.i],w.point===null?[w.a[j-1],w.a[j]]:[w.a[j-1],w.point,w.a[j]]);
  }
  const q=row([4,0],fq); middle(a.w);
  const x=row([0],a.g,U?a.g.slice(0,-1):a.g);
  const y=row([1],b.g,U?b.g.slice(1):b.g); middle(b.w);
  const r=row([1,2],fr); middle(e);
  const v=row([2,3],fv); middle(d.w);
  const w=row([3],d.g,V?d.g.slice(0,-1):d.g);
  const z=row([4],c.g,V?c.g.slice(1):c.g); middle(c.w);
  const n=X.length, starts=[0,y.id,r.id,v.id,z.id], ends=[x.id,r.id,v.id,w.id,n];
  if(!G.length) return null;
  for(const g of G) {
    g.prev=G[(g.id+G.length-1)%G.length]; g.next=G[(g.id+1)%G.length]; g.b=g.next.a;
    g.rim=[g.a]; g.fixed=[g.prev.h]; g.act=[false];
    while(g.rim.at(-1)!==g.b) {
      const cur=g.rim.at(-1);
      if(cur===x || cur===w) {
        const s=cur===x;
        if(s?U:V) { g.fixed.push(5); g.act.push(false); }
        else {
          check(g.h===5,"missing gap");
          g.rim.push(s?shortS:shortT); g.fixed.push(s?0:3,s?1:4);
          g.act.push(s?fq.includes(5):fv.includes(5),s?fr.includes(5):fq.includes(5));
        }
      } else { g.fixed.push(cur.cen.at(-1)); g.act.push(g.h!==5); }
      g.rim.push(X[(cur.id+1)%n]);
    }
    g.fixed.push(g.next.h); g.c=g.rim.length-1;
    if(!allDifferent([g.h,...g.fixed])) return null;
    g.points=g.rim.map((p,i)=>{
      check([g.h,g.fixed[i],g.fixed[i+1]].every(h=>p.fan.includes(h)),"contact order");
      return p.fan.filter(h=>h!==g.h && h!==g.fixed[i] && h!==g.fixed[i+1]);
    });
  }
  return {K,U,V,x,y,r,v,w,z,n,X,G,starts,ends};
}
// Upper bounds D[i][j] on angle(j)-angle(i). A strict comparison
// subtracts one grid unit; the simple-cycle proof justifies this.
const J=16,F=6*J;
function angles(H) {
  const {K,U,V,n,X,G,starts:R,ends:S}=H;
  check(n+1<J,"grid");
  const q=0,x=H.x.id,y=H.y.id,r=H.r.id,v=H.v.id,w=H.w.id,z=H.z.id;
  const D=Array.from({length:n+1},(_,i)=>{
    const row=new Int16Array(n+1); row.fill(500); row[i]=0; return row;
  });
  let bad=false;
  function cap(i,j,u) {
    if(D[i][j]>u) { D[i][j]=u; if(D[j][i]+u<0) bad=true; }
  }
  function fix(i,j,t=J) {cap(i,j,t); cap(j,i,-t);}
  function far(i,j) {if(i>j) [i,j]=[j,i]; cap(j,i,-J); cap(i,j,F-J);}
  fix(0,n,F); fix(r,v); cap(0,r,3*J-1); cap(r,0,-2*J-1);
  for(let i=0;i<n;i++) {cap(i,i+1,J); cap(i+1,i,-1);}
  for(let i=0;i<5;i++) cap(R[i],S[i],J);
  if(K.a.full) fix(q,x);
  if(K.b.full) fix(y,r);
  if(K.c.full) fix(z,n);
  if(K.d.full) fix(v,w);
  if(K.a.g.length===4 || K.b.g.length===4) fix(x,y);
  if(K.c.g.length===4 || K.d.g.length===4) fix(w,z);
  for(const i of [q,r,v]) {
    const a=(i+n-1)%n,b=i+1,off=i===q?F:0;
    cap(a,b,2*J-1-off);
    if(X[i].fan.length===3) {cap(a,i,J-1-off); cap(i,b,J-1);}
    if(X[i].fan.length===5) {
      if(X[a].fan.length>3) fix(a,i,J-off);
      if(X[b].fan.length>3) fix(i,b);
    }
  }
  if(bad) return false;
  const lo=Array(5).fill(100),hi=Array(5).fill(-1);
  for(const g of G) {
    const a=g.a.id,b=g.b.id;
    cap(a,b,J-(a>b?F:0));
    for(const j of [a,b]) {
      if(g.h!==5) {
        const h=g.h;
        far(R[h],j); far(S[h],j);
        const k=j<R[h]?j+n:j;
        lo[h]=Math.min(lo[h],k); hi[h]=Math.max(hi[h],k);
      } else {
        if(j!==x&&j!==y) {far(j,x);far(j,y);}
        if(j!==w&&j!==z) {far(j,w);far(j,z);}
      }
    }
    for(const h of G) if(g!==h&&g.h===h.h) cap(h.a.id,b,-J+(b>h.a.id?F:0));
  }
  if(bad) return false;
  // Intersect the two tangent intervals of each spoke at p.
  for(let i=0;i<5;i++) {
    const L=[],U=[];
    for(const j of [(i+4)%5,i]) {
      const off=j>i?-F:0;
      L.push([S[j],off]); U.push([R[j],off+F/2]);
      if(hi[j]!==-1) {
        L.push([hi[j]%n,off+(hi[j]>=n?F:0)-F/2]);
        U.push([lo[j]%n,off+(lo[j]>=n?F:0)]);
      }
    }
    for(const [a,u] of L) for(const [b,t] of U) cap(b,a,t-u);
  }
  if(bad) return false;
  for(let k=0;k<=n;k++) for(let i=0;i<=n;i++) {
    const a=D[i],b=D[k],p=a[k];
    for(let j=0;j<=n;j++) if(a[j]>p+b[j]) a[j]=p+b[j];
    if(a[i]<0) return false;
  }
  function span(a,b) {
    const off=b.id<a.id?F:0; return [-D[b.id][a.id]+off,D[a.id][b.id]+off];
  }
  for(const g of G) [g.low,g.high]=span(g.a,g.b);
  for(const a of X) {
    if(U && (a===H.x||a===H.y) && span(H.x,H.y)[0]<J) continue;
    if(V && (a===H.w||a===H.z) && span(H.w,H.z)[0]<J) continue;
    if(G.every(g=>!g.rim.includes(a)||((g.a===a||g.b===a)&&g.low===J))) return false;
  }
  check(G.length>=6,"circumference");
  H.spanOK=(a,b)=>span(a,b)[0]<=2*J;
  return true;
}
// Edge order on an exterior tile: preceding outward edge, c rim
// edges, following outward edge, then a word q of free edges.
// Vertex j is where edges j-1,j meet, so its rim vertices are
// 1,...,c+1. L,R are the additional point hues at the outer ends
// of the preceding and following outward edges; for empty q, L
// describes the one common vertex. Unspecified corners are relaxed.
function cell(o,L=[],R=[]) {
  if(!o.memo) o.memo=new Map();
  let key=0;
  for(const i of L) key|=1<<i;
  for(const i of R) key|=64<<i;
  if(!o.memo.has(key)) o.memo.set(key,local(o,L,R));
  return o.memo.get(key);
}
function local(o,L,R) {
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
  if(g.low===J) mark(1,b);
  for (let i=0;i<n;i++) for (const h of P[i]) {
    const e=E.indexOf(h);
    if (e<0) {
      for (let j=0;j<i;j++) if (P[j].includes(h)) mark(i,j);
    } else {
      check(e!==i && (e+1)%n!==i,"incident point hue");
      if (g.act[e] || active[e]) return null;
      active[e]=true;
      mark(i,e); mark(i,(e+1)%n);
    }
  }
  for (const [i,j] of marks) {
    if (1<=i && j<=b && (!(i===1 && j===b) || g.high<J)) return null;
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
  if (!allDifferent(H) || H.length>5) return;
  if (u===H.at(-1) && v===H[0] && H.length>=3) { yield H; return; }
  if (H.includes(u) || H.includes(v)) return;
  if (u===v) { if(H.length<=4) yield H.concat(u); return; }
  for (const p of words(hues.filter(h=>!H.includes(h) && h!==u && h!==v)))
    if(H.length+p.length<=3) yield H.concat(v,p,u);
}
// The whole interval from a to b is within one unit of the
// outside endpoint. Thus a marked unit rim contact is extremal.
function fits(S,V) {
  const a=S[0].g.a,b=S.at(-1).g.b;
  for (let i=0;i<S.length;i++) {
    const {g}=S[i], v=V[i], u=i===S.length-1 ? 0 : v.t;
    for (let j=0;j<g.rim.length;j++)
      if (g.rim[j].id>=0 && v.unit[u][j+1] && g.rim[j]!==a && g.rim[j]!==b) return false;
    if (i && V[i-1].active[V[i-1].b] && v.active[0]) return false;
  }
  return true;
}
// Generate blocks through the least populated outward edges first.
// If any outward edge has no possible block, the ring is discarded.
function blocks(r) {
  prepare(r);
  const G=r.G, N=G.length, choices=G.map(()=>[]);
  for(const g of G) {
    const mid=[];
    for(let h=g.next;mid.length<=3;h=h.next) {
      if(r.spanOK(g.a,h.b)) for(const p of g.options) for(const q of h.options) {
        const S=[p,...mid,q];
        for(let i=0;i<S.length-1;i++) choices[(g.id+i)%N].push(S);
      }
      if(!h.empty) break;
      mid.push(h.empty);
    }
  }
  const B=[],done=new Set();
  for(const row of choices.sort((a,b)=>a.length-b.length)) {
    for(const S of row) if(!done.has(S)) {
      done.add(S);
      for(const F of fanList(S)) {
        const n=F.length;
        const P=S.map((o,i)=>F.filter((_,j)=>j!==i && j!==(i+1)%n && j!==(i+n-1)%n));
        const V=S.map((o,i)=>cell(o,i===0?[]:P[i],i===S.length-1?[]:P[i]));
        if(V.every(Boolean) && fits(S,V)) {
          const b={S,F,P,V};
          S.possible=true; B.push(b); S[0].start.push(b); S.at(-1).end.push(b);
        }
      }
    }
    if(!row.some(S=>S.possible)) return [];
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
    if (x.F.length===x.S.length) {
      const a=x.S[0];
      if (R!==(a.q[1] ?? a.g.prev.h)) return null;
    }
    if (y.F.length===y.S.length) {
      const b=y.S.at(-1);
      if (L!==(b.q.at(-2) ?? b.g.next.h)) return null;
    }
    if (y.F.length===y.S.length+1 &&
        x.F.some(h=>h!==o.g.h && h!==o.q[0] && h!==L && h===R) &&
        y.V.at(-1).active.at(-1)) return null;
    if (x.F.length===x.S.length+1 && y.F.slice(1,-2).includes(L) &&
        x.V[0].active[x.V[0].t]) return null;
  }
  return v;
}
// Each link is a full choice at one exterior tile whose free
// word is nonempty. Recheck the common block with both cells
// complete. Delete links with no predecessor or no successor.
function survive(B) {
  let again=true;
  while(again) {
    again=false;
    for(const b of B) if(!b.dead &&
       (!b.S[0].end.some(c=>!c.dead&&link(c,b)) || !b.S.at(-1).start.some(c=>!c.dead&&link(b,c)))) {
      b.dead=true; again=true;
    }
  }
  B=B.filter(b=>!b.dead);
  const links=[];
  for (const b of B) b.next=[];
  for (const x of B) for (const y of x.S.at(-1).start) if(!y.dead) {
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
const stats={inputs:0,rings:0,angles:0,fullyCovered:0,blocks:0,links:0,live:0,
             tip5:0,typeI:0,typeII:0};
const string=a=>a.join("");
function inspect(r,L) {
  const K=r.K, B=string(K.b.w.a), D=string(K.d.w.a), fr=string(K.r), fv=string(K.v);
  check(string(K.e.a)==="5","opposite hue not missing");
  check(fr==="35"||fr==="305"||fr==="45","r fan");
  check(fv==="51"||fv==="541"||fv==="50","v fan");
  if(K.r.length===3||K.v.length===3) {
    // D=3 is present at a five-way r, and B=1 at a five-way v.
    check(K.r.length===2||K.r.includes(3),"D absent at r");
    check(K.v.length===2||K.v.includes(1),"B absent at v");
    stats.tip5++; return;
  }
  const W=r.G.find(g=>g.a===r.r&&g.b===r.v&&g.h===5);
  check(W&&W.c===1,"no W");
  const near=[...new Set(L.map(e=>e.x))].filter(b=>b.S.some(o=>o.g===W));
  check(near.length,"W not covered");
  if(B==="34"&&D==="01"&&fr==="45"&&fv==="50") {
    stats.typeII++;
    for(const b of near) {
      check(b.S.length===3&&b.S[1].g===W&&string(b.F)==="450","II block");
      const pattern=b.S.map(o=>string(o.q)).join("/");
      check(["02//24","02//4","0//24"].includes(pattern),"II words");
    }
    return;
  }
  check(B==="43"&&D==="10"&&fr==="35"&&fv==="51","type I");
  stats.typeI++;
  check(string(W.prev.fixed)==="415"&&string(W.next.fixed)==="530","flanks");
  for(const b of near) check(b.S.length===2,"W on a long block");
  let seen=false;
  for(const e of L) if(e.y.S[0].g===W) {
    seen=true;
    const a=string(e.x.S[0].q),w=string(e.y.S[0].q),c=string(e.y.S[1].q);
    check(["0","02"].includes(a)&&["4","24"].includes(c),"outer free words");
    check(["0","4","40"].includes(w),"W free word");
    check(string(e.x.F)===(w==="4"?"3540":"350"),"left fan");
    check(string(e.y.F)===(w==="0"?"5140":"514"),"right fan");
    // At the outer end of the edge from beta (left) or delta (right),
    // test only the branch-specific fan facts used in the proof.
    for(const prev of e.I) if(!prev.dead) {
      const f=string(prev.x.F);
      if(w==="4") check(prev.x.F.includes(2),"left missing 2");
      if(w==="40"&&a==="0") check(f==="430"||f==="4302","left exceptional fan");
    }
    for(const next of e.O) if(!next.dead) {
      const f=string(next.y.F);
      if(w==="0") check(next.y.F.includes(2),"right missing 2");
      if(w==="40"&&c==="4") check(f==="104"||f==="1024","right exceptional fan");
    }
  }
  check(seen,"no W link");
}
for(const K of stars()) {
  stats.inputs++;
  const r=ring(K); if(!r) continue; stats.rings++;
  if(!angles(r)) continue; stats.angles++;
  const B=blocks(r);
  if(B.length) stats.fullyCovered++;
  stats.blocks+=B.length;
  const L=survive(B);
  stats.links+=L.length;
  if(L.length) {stats.live++;inspect(r,L);}
}
console.log(JSON.stringify(stats));
check(Object.values(stats).join(",")==="3345,1585,102,64,9886,4793,50,20,21,9","counts");
