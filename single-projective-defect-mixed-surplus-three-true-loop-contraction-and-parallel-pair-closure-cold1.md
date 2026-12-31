# Independent Cold1 review: one projective defect in the mixed-surplus-three theorem

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS, both cases and stated scoped corollary.** No mathematical gap or counterexample found. I read the frozen single-defect manuscript, the simple-ternary predecessor, and the hereditary mixed-surplus / two-short-circuits manuscript (HC). I independently derived the relation-space finite classification and recomputed the projective tables from sign evaluations and explicit projective lines. This extends the finite check beyond just replaying the author's certificate. I also checked the exact high-flat, quartet-classification and cyclic-lift interfaces cited in HC §6 against their underlying statements. I do not claim a new review of the entire transitive literature.

## Exact quantifiers and what is proved

F is a finite set of **distinct unoriented physical unit axes**, one signed representative per axis. H=⟨F⟩ over Z is free of rank r, V=H/3H, and b uses reduction in that actual group. For 0≤m≤3, |F|=2r+m, and |X|−a(X)−b(X)≤m for every X⊆F, set
\[
d(F)=\#\{x\in F:v(x)=0\}+\sum_{p\in\mathbf P(V),\,n_p>0}(n_p-1),\qquad n_p=\#\{x\in F:[v(x)]=p\}.
\]
If d(F)≤1, there exists **one** F₃-linear functional whose full zero-mark set (not merely a selected independent sublist) is rationally independent. At d=1 this covers exactly one duplicate pair of multiplicity two and no loops, or one actual zero column with all nonzero points pairwise distinct. At d=0 it covers the simple case. No full-plane claim follows, and neither a single repeated class of arbitrary multiplicity nor a loop coexisting with a duplicate is covered.

## 1. Rational contraction, the partition and the fixed point

In C use the original rational matroid. In L every ternary character kills e, so independence has to be tested in the genuine vector quotient (H⊗Q)/Qe, retaining e in the final zero set. For X⊆F−e, a_e(X)=a(X+e)−1, while b(X)=b(X+e) since e has zero actual residue. Therefore the contracted mixed inequality is exactly the old inequality on X+e. The remaining nonloop residues still span the original V; the rational quotient has rank r−1. The union criterion for the contracted rational matroid, original ternary matroid and uniform rank m gives a partition saturating ranks (r−1,r,m) since their sum is |F|−1. Similarly C gives (r,r,m). For |X|<m the uniform rank is already |X|. Thus B is a rational basis of the correct matroid, A spans V and has nullity m. When A−y spans V, exchanging y with any actual b in its rational basis support preserves both facts. If b also supports z, y's new coefficient in z is z_b/y_b, nonzero over Q. No modular B inverse and no ternary contraction are used.

In C every support has ≥2 slots by nonparallel distinct unit axes. In L none is empty, but singleton supports are genuinely possible in the quotient. The fixed point λ is defined **in H** by writing e=3^t g with t maximal and g∉3H; t≥1 exists and is finite, since the nonzero integer coordinates of e in a Z-basis of the free H have bounded common 3-adic valuation. Thus [v(g)]=λ is independent of the partition; “primitive” means 3-primitive here, not primitive at every prime. If P_y={b} in the quotient, y∈U=span_Q(e,b); y,b are independent in the uncontracted space by distinct unit axes. Λ=H∩U has rank exactly two (it contains e,b and lies in U) and Λ∩3H=3Λ, because 3h∈U implies h∈U. Hence Λ/3Λ embeds as a two-dimensional subspace of V. The residues of y,b are nonproportional by global nonloop simplicity and span that whole subspace, which contains v(g). This gives the same λ∈span(v(y),v(b)) at every singleton, even after exchange. More generally, b(X)≤a(X) follows by saturation in the **uncontracted** rational span. It need not follow with a_e on the right, and that stronger inequality is never needed.

## 2. Finite obstruction types and exchanges

Independent classification check. For a minimally blocked indexed set S, write a full relation basis as s rows with relation columns h_i∈F₃^s; s≤3. Its evaluation vectors are exactly the kernel of that row matrix, so blocking means no full signed sum ∑ ε_i h_i=0, ε_i=±1. Minimality means that every one-place erasure admits zero signed sum on the remaining columns: a functional nonzero off the erased index must take value zero at that index, or it would solve the whole set. Conversely these tests imply minimality. A relation column cannot be zero (one could fill its erasure arbitrarily); two cannot be projectively equal (the sign on the surviving copy can be written as a sum of two signed copies, after appropriate reorientation). Thus the entire classification reduces exactly to subsets of the 1, 4 or 13 normalized projective points at relation rank 1, 2, 3. I enumerated all subsets, checking rank, erasure minimality and all GL orbits. The successive orbit sizes are 1; 1; 234 and 78, with the latter two represented by the six- and seven-mark kernels of HC, respectively. The loop and the four-point pencil are the first two. The displayed S₆,S₇ models have the full stated relation matrices. The saturation argument is by nullity: for s=m, other A columns freely extend a basis of span(S), hence signs on them are arbitrary even if in the original coordinates they have components inside span(S). Replacing a mark with another residue inside span(S) while preserving rank preserves this freedom.

For each near family, any live slot in P_y immediately gives rational independence by projection; under global failure all support residues must therefore lie in its common annihilator U_y. In dimension 3 and 4, enumerating every dual vector and every projective line gives the exact U_y and all nonproductive replacements in the checker below. A live single pivot and a productive basis exchange are distinct arguments. When forbidding pencil-reaching chains, any productive exchange would end the reduction, so it is legitimate to force all chosen replacement slots to be nonproductive. The assumption is only used to prove that some mixed partition actually contains a pencil.

S₆: the six bad pairs, in order, are 001/122, 010/111, 100/112, 011/112, 102/111, 110/122. In C, a bad pair contains the marked point y, so if it avoids the unique duplicate class at most one of its points is available on B. The first two pairs are disjoint; the necessary duplicate therefore cannot exist. With no duplicate, even the first pair suffices. In L, the bad pair leaves exactly one possible B projective point and one possible B index. Each P_y is a singleton so λ must be common to all the U_y. The first two meet at 121, excluded by the fourth.

S₇: U_1={0001,0120,0121,0122}, its bad pair N={0001,0121}. In C the duplicate class must be in N; in L the singleton gives λ∈M₀=span(N). At original slot 2 the bad set is {0010,0102,0112}. Its own point is unavailable in both branches, by the restriction on the duplicate or by simplicity. In at least one eligible physical exchange, slot 2 is replaced by 0102 or 0112. The former yields distinguished slot 4 with bad pair {0110,0012}; the latter yields slot 3 with {0100,0011}. Neither pair meets N, contradicting C. Their projective lines each meet M₀ exactly at 0122, forcing λ=0122 in L. Separately in the **original** configuration, slot 5 has bad set {1000,1120,1210}; its two possible exchanges give distinguished slots 6 and 7 with bad pairs {1211,1001} and {1122,1002}. Both lines meet M₀ at 0120, hence λ=0120. Existence of only one choice on each arm suffices; the two forced values contradict. All deletions used here preserve rank; the recomputation checks blocked originals and replacements and nonempty erasure families. Normalization of signs in the tables does not affect any true exchange or λ.

## 3. All partitions retaining the given pencil; shared support

The pencil already uses nullity two. At m=2, off-pencil slots split freely; at m=3 their quotient modulo P has only one relation with support k lifting to p∈P. For fixed restriction ν on P with kernel z, solving on this support is a signed-sum equation with target ν(p). For k≥4 use interior numbers 1,2,3 of plus signs; their sums realize all three targets modulo three. Permuting one plus and one minus within any selected interior weight spans the whole difference hyperplane. For k=3 use a nonzero target if p≠0; k=2 needs target zero (always choose such a pencil kernel); k=1 needs a nonzero target, possible since otherwise the slot would be a loop. In these cases the common annihilator lies on z. This gives a live pivot: C needs ≥2 slots and has at most one B copy of z; L needs ≥1 and has none on z. Hence under global failure every partition retaining that particular four-mark pencil must have k=3,p=0. This is stronger than asserting exceptionality for the initial partition only, and is justified without presupposing that it is preserved by an arbitrary exchange.

The unique three-index relation lifts homogeneously, and every proper sublist of that relation is independent modulo P. Thus its plane Q really meets P trivially; the three indices are distinct projective points in Q. The other columns are free modulo P⊕Q. The near family on A−z has common annihilator [z]⊕L, with L the fourth point of Q, by independent sign choices on P,Q and free slots. This gives v(P_z)⊆[z]⊕L.

If b belongs to P_q∩P_z, with q a triangle mark, physically exchange q and b. T−q is a basis modulo P, so the pencil is retained and the new exceptional triangle must consist of b and two old slots u,w. The rational coefficient update puts q in the new P_z; hence v(q)∈[z]⊕L′ for the new missing point L′. Modulo P, q uses precisely the other two old triangle basis positions, while L′ is in the span of u,w. Uniqueness of coordinates in the basis T−q forces {u,w}=I−q; these are original marks, so Q′=Q even **before** quotienting. Q∩P=0 now gives [q]=L′; with the same two shared triangle points the new third point [b] must be L. Thus every shared slot lies on L. No simple-matroid assumption is being smuggled into this exchange: it is the forced three-index minimal relation in the new quotient chart that supplies distinct triangle points.

## 4. Simultaneous phase and the actual triangular minor

Fix a triangle slot q. For each of the four candidate z, take both signs on each of the P and Q functionals with kernels [z] and [q] and both signs on each free slot. In the direct splitting their common annihilator is span(z,q), and their full zero marks in A are precisely z,q. Two different candidates have intersecting annihilators exactly [q]. P_q cannot fit entirely on [q] since C has ≥2 slots and at most one additional q copy; L has ≥1 and no q copy. There is therefore at most one unusable z. For any other z one can fix a single such phase live at some b_q∈P_q.

Exclude the pencil class equal to the duplicate R if necessary. Every slot of P_z then has a nonzero L component in [z]⊕L, and is live under **every** member of the chosen z,q family, as L is not the Q kernel [q].
* C and R≠L (including no duplicate): at most one actual B slot on L; |P_z|≥2, so a slot exists outside P_q.
* C and R=L: if two pencil marks were supported only on the at most two L slots, those B slots would give a rational span of dimension ≤2 containing both marks. The actual residues of the two marks and one such B slot span a three-space, since the marks span P and L is outside it. Impossible by b≤a. At most one extra candidate z is excluded.
* L: at most one genuine b_L exists. If the supports of two pencil marks in the **rational quotient** both lay entirely on b_L, both marks would lie in the **actual uncontracted** rational plane span(e,b_L). Their two residues and b_L's have dimension 3, again impossible. If b_L does not exist, common support is empty. Only one additional candidate at worst is excluded.

Thus fewer than four candidates are removed in each case. For any remaining z, choose b_z∈P_z outside P_q, live under the **same** phase as b_q above. In the B basis of the actual rational matroid M the two rows z,q and two live columns b_z,b_q have matrix [(z_bz,z_bq),(0,q_bq)], with nonzero diagonal. Zero B slots project to zero on these two columns. This actual Q-minor gives independence of the whole zero set modulo the independent B zeros. In L the minor is specifically in (H⊗Q)/Qe: independence there of the non-e zero marks implies independence of them **together with e** in the original space, since e≠0. This is not an argument from the existence of two live slots without a nonzero minor.

## 5. Conditional quartet dispatch

For each eligible inclusion-maximal nonspanning m₃=3 flat in the stated inclusion-minimal non-W density-five class, the structural manuscript §§2–3 gives |F|=2r+3, the hereditary bound, and H/3H↪G/3G. Its four outer marks have nonzero primitive free height and any three generate the actual rank-one quotient. A scalar old core exists independently, which is what permits the prior affine obstruction classification; our newly constructed phase need not be that scalar. Its zero marks are rationally independent, so they admit an intrinsic parity character on their generated group and all their canonical old bad lifts are literally zero. There is no claim that the intrinsic parity character extends to a binary character of H.

If all four heights are nonzero modulo 3, extend χ linearly in G/3G and shift by t h for t∈F₃. Each outsider is zero at exactly one of the three choices, so some choice has ≤1 zero outsider. Its nonzero rational height makes it independent of the old zero marks: this gives full P. The classified possibilities are Z with heights (1,1,1,n), or (1,1,2,n) with n≥2 and n≢3 mod 6, or the two-type-pair Z⊕Z/2 case with four 1s. The separate zero-old-winding result has exactly the interfaces (1,1,1,n≥2) and (1,1,2,n≥4), giving at least full W. Among classified cases outside those two interfaces, all heights are nonzero mod 3. The two mechanisms can overlap; no general scalar or large-speed P conclusion is needed. One eligible flat with d(F)≤1 already contradicts the specified minimum, so every eligible flat of any surviving minimum has d(F)≥2. HC's earlier necessary disjoint-circuit condition still applies simultaneously. Neither necessity is sufficient.

## 6. Independent runnable certificate

Save the code as a .js file and run with Node. It uses no packages, database or external data. It enumerates minimal relation systems as well as the primal erasure and exchange tables. This review's finite calculations were actually run. The same code is frozen in the sibling file with suffix _check.js.

```js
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
```

Exact execution output:
```text
relation rank 1 orbit sizes 1
relation rank 2 orbit sizes 1
relation rank 3 orbit sizes 234,78
six 1 001 120 121 122 / 001 122 near 2
six 2 010 101 111 121 / 010 111 near 2
six 3 012 100 112 121 / 100 112 near 2
six 4 011 101 112 120 / 011 112 near 2
six 5 012 102 111 120 / 102 111 near 2
six 6 012 101 110 122 / 110 122 near 2
seven 0102 target 4 0012 0101 0110 0122 / 0012 0110 meet 0122 near 4
seven 0112 target 3 0011 0100 0111 0122 / 0011 0100 meet 0122 near 4
seven 1120 target 6 0120 1001 1121 1211 / 1001 1211 meet 0120 near 4
seven 1210 target 7 0120 1002 1122 1212 / 1002 1122 meet 0120 near 4
PASS
```
