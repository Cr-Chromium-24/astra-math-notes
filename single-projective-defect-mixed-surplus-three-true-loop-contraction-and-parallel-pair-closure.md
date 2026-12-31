# A single projective collision or a single true loop is removable at arbitrary rank with hereditary mixed surplus at most three

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

Frozen author manuscript. The result is uniform in the number of marked physical directions and the rational rank. The two cases have different rational matroids; in the loop case it is essential to contract the entire actual rational line, not merely to delete the loop in the ternary matroid.

## 1. Statement and common mixed-pivot interface

Let F consist of signed unit representatives of finitely many distinct unoriented Euclidean plane axes. Set H=⟨F⟩ over Z, r=rank H, V=H/3H, and write v for actual reduction in this group, b(X)=dim span v(X) and a(X)=r_Q(X). Assume |F|=2r+m with 0≤m≤3 and, for every X⊆F, |X|−a(X)−b(X)≤m. In either of the following two cases there exists χ:V→F₃ whose full set of actual zero marks in F is rationally independent.

(C) No mark is a true ternary loop. All projective classes amongst the indexed v(F) have multiplicity one except for one class R of multiplicity exactly TWO. The argument also works when they all have multiplicity one.

(L) Exactly one mark e is a true ternary loop, and the reductions of all remaining marks are simple (nonzero and pairwise nonproportional).

Here and below a projective point is a line in the vector space V. We distinguish a vector plane (dimension two) from a projective plane (three-dimensional vector span). This is not a result allowing one arbitrarily large repeated class, nor one loop together with repeated nonloop marks.

In (C) take F′=F and take its actual rational matroid M. In (L) take F′=F−e and use for M the actual rational vector matroid on the images in (H⊗Q)/Qe. Its rank function is a_e(X)=a(X∪{e})−1. The formula |X|−a_e(X)−b(X)=|X∪{e}|−a(X∪{e})−b(X∪{e}) holds because v(e)=0. Thus in BOTH cases F′ is partitioned into a basis B of M, an actual full ternary basis, and m extra slots, by the matroid partition theorem with uniform rank-m matroid (for sets of size below m the uniform rank alone suffices). The total ranks equal |F′|: in (L) they are r−1,r,m. In particular A=F′−B spans V, and its ternary nullity is exactly m. We never require the ternary images of B to be independent. In (L), independence of a collection of F′ marks in M is precisely independence over Q of that collection together with e. All ternary phases already kill e.

Use rational B-coordinates in M; denote by P_y the support slots of y∈A in this basis. In (C), |P_y|≥2, by distinctness of the unit axes. In (L) the support is nonempty: no remaining mark is in Qe. When χ is nonzero on A except possibly y, one live (χ-nonzero) slot in P_y suffices: projection onto that true rational slot proves independence of y modulo all zero B marks. More generally for two A zeros, a nonsingular two-column minor on live B slots proves independence by the same projection in M. If χ is nonzero on all A, the conclusion is immediate. These tests concern true coordinates in M and act on all zero marks, not only selected marked slots.

A genuine exchange at b∈P_y takes B to B−b+y and A to A−y+b. When A−y spans V the new pair is again a legitimate partition of the above kind. If b also belonged to P_z for z≠y, then y lies in the new support of z: its new coordinate is the old z-coordinate at b divided by the old y-coordinate at b. This argument holds unchanged in the genuine rational quotient of (L). We assume henceforth that no globally independent-zero phase works, so every eligible mixed partition and every such exchange also fails.

**Fixed primitive point in (L).** Take the largest integer t≥1 such that e∈3^t H, and put λ=line(v(e/3^t)). This is well-defined and nonzero: H is finite-rank free and e≠0. If in any eligible partition P_y={b}, the actual three marks e,y,b belong to the rational plane U=span_Q(e,b)=span_Q(y,b); the latter equality uses distinct unit axes and the nonzero quotient coordinate. The group Λ=H∩U is saturated in H of rank two, and Λ/3Λ embeds in V since 3h∈U implies h∈U. The true reductions of y,b are independent by simplicity. Their span therefore equals the image of Λ/3Λ, which contains v(e/3^t). In particular
    P_y={b} ⇒ λ⊆span(v(y),v(b)).                               (1)
The same λ works after every exchange. For any set of actual marks, b(X)≤a(X) by precisely the same saturation argument, or by integral minors. The use of b≤a below is on actual physical marks, NOT a comparison with quotient rank a_e.

## 2. Reaching a four-point pencil even after a single defect

We use the reviewed actual mixed-surplus short-circuit manuscript, §§1–3, for its complete ternary classification: a minimally infeasible subset S of a loop-free A of nullity at most three is a four-point pencil, a six-column blocker of dimension three, or a seven-column blocker of dimension four. In the latter two cases the nullity is three and A−S is independent modulo span v(S). A four-point pencil means all four projective points of a common vector plane. No datum about the rational matroid B is used by this classification. If A is feasible, we are done, so choose such an S. When it is not already a pencil, take the following concrete models from that classification, up to signs and linear equivalence:
    S₆=(001,010,100,011,102,220);
    S₇=(0001,0010,0100,0220,1000,1211,1122).
The digits are F₃ coordinates. For each specified index y let U_y be the common annihilator of the near-characters nonzero on A−y. Such characters exist, they necessarily vanish at y, and their common annihilator lies in span v(S), as the remaining signs vary freely. Failure of a one-mark pivot implies v(P_y)⊆U_y. Each y used in the tables below can be removed without lowering the ternary rank. A projective residue u in U_y is called productive if replacing y by u in S gives a full pencil (anywhere within the replaced S). If some b∈P_y is productive we make the true §1 exchange and reach a pencil configuration. Assume for contradiction that no chain of such eligible exchanges reaches any pencil.

For S₆ the following are the complete nonproductive projective residues in each U_y, in order:
    {001,122}, {010,111}, {100,112}, {011,112}, {102,111}, {110,122}.
The first of each pair is y itself up to sign. In (C), at least two B slots are needed in such a pair. The y mark uses one copy of its own point. Unless R is in this pair there can be at most one B slot in it. The first two pairs are disjoint, impossible. In (L), y's point is unavailable on B, and every other point has at most one slot. Hence each P_y is the singleton of the other point. By (1), λ lies in every U_y, whereas their intersection is zero. For instance the first two projective U lists intersect only at 121, absent from the fourth U. The exact certificate below checks all of these claims.

For S₇ use y=0001 first. Its nonproductive pair is N={0001,0121}, and its entire U has projective points {0001,0120,0121,0122}. Thus failure forces R∈N in (C); in (L) it forces λ⊆M₀=span(0001,0121). Now consider the ordinary slot y=0010. Its nonproductive options are exactly {0010,0102,0112}. Its own point cannot occur on B, in (C) because R∈N, and by simplicity in (L). Since P_y is nonempty, exchange it with an actual slot of residue 0102 or 0112. One of these two exchanges is available; we do not assume both. For each resulting configuration the table below gives a new distinguished y′ with exactly two nonproductive residues in U_y′. They are listed as {y′,w′}. In (C) the duplicate class R must belong to this new pair, by the same ≥2-slot argument; both pairs are disjoint from N, contradiction. In (L) use (1) again: λ⊆span(y′,w′), and each such plane meets M₀ in exactly the projective point 0122. Thus the original configuration forces λ=0122.

In (L) independently return to the original S₇ and use y=1000. Its nonproductive options are {1000,1120,1210}. By simplicity and nonempty support at least one of the latter two exchanges is available. The final two rows below force λ=0120, incompatible with λ=0122. Rows refer to the original marked order (indices start at one).
    original y / replacement / new distinguished slot / {y′,w′} / intersection with M₀
    0010 / 0102 / 4 / {0110,0012} / 0122
    0010 / 0112 / 3 / {0100,0011} / 0122
    1000 / 1120 / 6 / {1211,1001} / 0120
    1000 / 1210 / 7 / {1122,1002} / 0120
All four exchanges preserve true ternary span since the deleted slot is not a coloop. The finite certificate checks dimension preservation, existence of near-characters for the new distinguished slot, and the new nonproductive options directly on the replaced seven columns. The ambient free slots remain independent modulo the same actual four-space, so every such near-character extends there with arbitrary nonzero signs. Thus calculating on the local model loses no global constraint. Under either hypothesis a full pencil has now been reached in some genuine mixed partition.

## 3. Pencil preservation and the common support restriction

Let the four pencil marks lie in P, A minus them being T. If m=2 the T images are independent modulo P and for a pencil mark z the near-family nonzero on A−z has common annihilator line(v(z)). When m=3 the T images have just one relation modulo P, with nonzero coefficients on k slots and lifting to target p∈P. We use the exact single-relation extension lemma of the reviewed mixed-surplus short-circuit paper §3: unless k=3,p=0, some z has a nonempty near-family whose common annihilator is contained in line(v(z)). Briefly k≥4 permits full affine sign span at any target, k=3 at nonzero target (choose ν(p)≠0), k=2 at zero target (choose ν(p)=0), k=1 at nonzero target (p≠0 since A is loop-free). Here ν is the functional on P with kernel z. In (C) the line of v(z) has at most one B slot because z uses one copy, whereas |P_z|≥2. In (L) its line has zero B slots by simplicity, whereas P_z is nonempty. Thus any nonexceptional partition already succeeds.

Consequently EVERY partition retaining this pencil has k=3,p=0 in the assumed failure. Its three special T marks I form a genuine ternary triangle spanning a plane Q with Q∩P=0. Let L denote the missing fourth projective point in Q (different from the hypothesis label (L)); other T slots are free modulo P⊕Q. The near-characters at any pencil mark z have common annihilator line(v(z))⊕L, since the unique projective functional on Q nonzero on the three I marks kills L and its sign may be varied independently of the sign on P. Hence v(P_z)⊆line(v(z))⊕L for every z.

For q∈I and a pencil mark z, every b∈P_q∩P_z has v(b) on L. To see this, exchange q with b. The old T−q is a basis modulo P. The retained pencil forces the same exceptional case by the preceding paragraph. The new homogeneous triangle must use b and two original T−q marks u,w; its plane Q′ is disjoint from P with missing line L′. The true support update in §1 puts q in the new P_z, whence v(q)∈line(v(z))⊕L′. Modulo P, v(q) uses exactly the two basis slots I−q; the image of L′ is in span(u,w) modulo P. Since v(q) is nonzero modulo P, comparison of these two nonzero basis coordinates forces {u,w}=I−q. Hence Q′=Q in V, not only after projection. Since Q∩P=0 we have line(v(q))=L′. The two triangles share u,w and q is the new missing point; b must be the former missing point L. This proof uses actual marked indices even if two other marks have the same reduction.

## 4. A true two-column pivot in both rational matroids

Fix any triangle mark q. For a pencil mark z, consider all χ with nonzero restrictions on P,Q having kernels line(v(z)), line(v(q)) there, and arbitrary nonzero signs at the free T−I slots. Their joint annihilator is exactly span(v(z),v(q)): signs vary independently on P, Q, and every free coordinate. Exactly z,q vanish in A. For at most ONE choice of the four z can v(P_q)⊆span(v(z),v(q)), because two such planes intersect only on line(v(q)). In (C) P_q has at least two slots, at most one on q's line; in (L) P_q is nonempty and none is on that line. Call that at-most-one z unusable. For every other z a member of this phase family is live on some b_q∈P_q.

In (C), first exclude also the pencil mark z whose line equals R, if any (at most one). Then every slot b∈P_z lies in line(v(z))⊕L with nonzero L coefficient. In (L) this holds for every z by simplicity. Consequently for the phase just described ALL slots in P_z are live: the phase kills z and is nonzero on L because L is different from the Q-kernel q.

It remains to secure b_z∈P_z outside P_q. If (C) holds and R≠L (including the simple case), at most one B slot is on L, so the common support lemma and |P_z|≥2 suffice. If R=L, at most two B slots on L exist. At most one pencil mark z can have its support entirely on these slots: if two z₁,z₂ did, the actual rational rank of their union with those B slots would be at most two, while the true residue span contains v(z₁),v(z₂) and L, of dimension three. (The supports are nonempty, so some B mark on L exists if either z does.) Exclude that at-most-one z. Every remaining z has a support slot outside L, hence outside P_q.

Under (L), at most one global B slot b_L is on L. If b_L exists, at most one pencil mark z can be supported ONLY on b_L in the genuine rational quotient: two such marks z₁,z₂ would both belong to the actual rational span of {e,b_L}, of rank two, while v(z₁),v(z₂),v(b_L) have rank three. The empty support is impossible. Exclude this at-most-one z, and every remaining P_z contains a slot outside P_q by §3. Thus in all cases at least one of the four z remains (even excluding the unusable z for P_q). Fix its phase, b_q and b_z as above. The coordinate matrix of rows z,q on the live slots b_z,b_q is upper triangular with respective nonzero diagonal entries: q has zero coordinate at b_z. It is nonsingular over Q. Our two-slot test gives rational independence of the actual full zero set, including e in (L), contradiction. This finishes the proof.

## 5. Consequence in the specified density-five quartet class and limits

The reviewed hereditary mixed-surplus short-circuit theorem §6 applies without modifying its quotient hypotheses. For an inclusion-minimal non-W density-five quartet with a high-m₃ flat F as specified THERE, the flat has the hypotheses of §1, |F|=2r+3, and its reduction embeds in the larger actual group mod three. The character we produce on F has all nonzero marks central and all actual zeros rationally independent, hence genuinely intrinsic binary with zero old winding (the phase on old bad marks is zero). When the four true heights are all nonzero mod three, extend χ and shift by the three height phases: some shift leaves at most one zero outsider, rationally independent of the old flat by its nonzero height; this yields P on the complete quartet. In the other remaining classified large-speed cases, the separately reviewed zero-old-winding extension yields at least W, which suffices to rule out that minimum; no uniform P or scalar assertion for those cases is needed.

In particular every eligible high flat of any still possible such minimum has at least TWO projective defects, counting its true loops plus, for each nonzero projective class, its excess multiplicity over one. Indeed zero defects is the simple case, and a single defect is exactly (C) or (L). This necessary condition coexists with the prior two index-disjoint short circuits in a common ternary space of dimension at most three. It is not sufficient. Two loops, loop plus repeated pair, a triple class, and two distinct repeated classes are not uniformly closed by this work. The genuine three-loop example remains an obstruction to the all-group ternary/binary criterion despite its central ninth-root repair. We neither need a lift to order nine here nor claim such a lift generally. The entire plane question is open.

## 6. Standalone exact finite verification

The following JavaScript uses only complete enumeration of F₃³ and F₃⁴. It verifies §2, including exactly the two plane intersections required in (L) and the availability of local near-characters after replacements; its integer vector-space tests contain no floating-point geometric input.

```js
const check=(v,msg)=>{if(!v)throw Error(msg)};
function atlas(strings) {
  const C=strings.map(s=>[...s].map(Number)), d=C[0].length;
  const V=Array.from({length:3**d},(_,i)=>Array.from({length:d},(_,j)=>Math.floor(i/3**(d-1-j))%3));
  const pt=a=>a.map(x=>x*(a.find(t=>t)||0)%3).join('');
  const P=V.filter(a=>a.find(t=>t)===1),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0)%3;
  const rkfull=S=>new Set(V.map(x=>S.map(b=>dot(x,b)).join(''))).size===3**d;
  check(rkfull(C),'original not full');
  const line=(a,b)=>[pt(a),pt(b),...[1,2].map(k=>pt(a.map((s,i)=>(s+k*b[i])%3)))].sort();
  function pencil(S){const uniq=new Set(S.map(pt));return S.some(a=>S.some(b=>pt(a)!==pt(b)&&line(a,b).every(t=>uniq.has(t))))}
  const row=j=>{
    const S=C.filter((b,i)=>j!==i);check(rkfull(S),'deletion lowers rank');
    const near=V.filter(x=>S.every(a=>dot(x,a)!==0));
    check(near.length&&near.every(x=>!dot(x,C[j])),'near family');
    const all=P.filter(b=>near.every(x=>!dot(x,b)));
    const bad=all.filter(b=>!pencil([...S,b])).map(pt).sort();
    return {all:all.map(pt).sort(),bad};
  };
  return {row,line:(x,y)=>line([...x].map(Number),[...y].map(Number))};
}
const eq=(a,s,label)=>check(a.slice().sort().join(' ')===s.split(' ').sort().join(' '),label);
const six='001 010 100 011 102 220'.split(' '), seven='0001 0010 0100 0220 1000 1211 1122'.split(' ');
const T=atlas(six), rows=six.map((_,j)=>T.row(j));
['001 122','010 111','100 112','011 112','102 111','110 122'].forEach((s,j)=>eq(rows[j].bad,s,'six bad'));
check(!rows[0].all.some(p=>rows.every(r=>r.all.includes(p))),'six common point');
const t=atlas(seven);eq(t.row(0).all,'0001 0120 0121 0122','tip plane');
eq(t.row(0).bad,'0001 0121','tip bad');eq(t.row(1).bad,'0010 0102 0112','left');eq(t.row(4).bad,'1000 1120 1210','right');
const M=t.line('0001','0121');
for(const [j,u,i,s,p] of [[1,'0102',3,'0110 0012','0122'],[1,'0112',2,'0100 0011','0122'],[4,'1120',5,'1211 1001','0120'],[4,'1210',6,'1122 1002','0120']]) {
  const C=seven.slice();C[j]=u;const h=atlas(C),r=h.row(i);eq(r.bad,s,'replacement bad');
  const [a,b]=s.split(' ');check(a===[...C[i]].map(x=>+x*(+[...C[i]].find(c=>c!=='0'))%3).join(''),'indexed tip');
  const n=h.line(a,b);eq(r.all,n.join(' '),'replacement plane');eq(M.filter(x=>n.includes(x)),p,'intersection');
  console.log('exchange',u,'tip',i+1,'bad',s,'meet',p);
}
console.log('six common point: none; all seven original and replacement rows verified');
```
