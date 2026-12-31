# Cold2 independent audit: the two-prime affine gap and the rank-four mixed-torsion branch

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**Verdict: PASS.** Audit of the 30,051-byte, 93-line author manuscript `relative-mthree-two-mixed-crt-deficit-one-and-rankfour-two-surplus-closure.md`, 31 December 2026 (Beijing). I checked the analytic argument independently without consulting the first review. Section 7 records an independent, reproducible finite check used to challenge the projective-column and binary-label selections. The finite check does not prove the mathematical reductions to those selections.

## 1. Inputs, and what I did not assume

Here an original direction is a genuine planar unit axis, with one orientation fixed. The ambient original group G is its literal integer span, free of rank R. The original input D is inclusion-minimal without W and has |D|=2R+5. W is the preceding lifted-winding certificate; supplying an actual scalar character in the closed band U=[1/6,5/6] suffices for W. This is a one-way implication. For X in D, write r(X) for rational rank, b_p^G(X) for rank in **ambient** G/pG, m_p(X)=|X|−r(X)−b_p^G(X), and δ(X)=|X|−2r(X).

I compared the following four manuscripts at the points used:
1. `torsionful-affine-three-surplus-rank-four-and-density-five-mthree-two-core-reduction.md`, §4: in the branch with all nonspanning m3≤2, choose an inclusion-maximal nonspanning F with m3=2. This makes F an actual rational flat of D. F has a scalar character by the previous hereditary-density-three result. For Γ=G/⟨F⟩ and E=D minus F, there are no rational loops. For q=rank Γ≥2, E, with its prescribed affine offsets, is itself minimally infeasible; it is not enough in the proof merely to know E contains an infeasible subset. The reason is that earlier exact surplus-two infeasibility would have rational rank one, whereas any infeasible subset here must span rational rank q; and intrinsic surplus-three forces the whole E by the upper bound on proper ambient surplus. For the relative marks let ρ denote rational rank and β denote rank in Γ/3Γ. For every nonempty rationally nonspanning Y, M(Y)=|Y|−ρ(Y)−β(Y)≤−1. Indeed M(Y)=m3(F∪Y)−2; maximality and the nonspanning upper bound give the strict gap. The whole E has |E|=q+b+3, with b=dim Γ/3Γ≤4 and q≤4. Also b=q+2−δ(F); if q=4 then b=q, δ(F)=2. No low-q1 whole-list conclusion is used.
2. `density-five-fullspan-residual-modthree-quartet-or-two-deletion-scalar-structure.md`, §§1–3: in the separate maximal nonspanning m3=3 branch, F is a density-three flat; the true quotient has q=b=1 and four outside nonzero-rational marks, any three of which generate Γ. Restricting the inherited offsets to any proper outside sublist gives hereditary M≤1 and is feasible on its generated subgroup (its intrinsic mod-three ranks are at least the ranks of its images in Γ). The full four-mark problem cannot succeed. These facts supply the fixed-offset *minimal* problem and the no-coloop condition in the new §4. The upper bound on *proper* M, not bare rank-one counting, is needed for the first property.
3. `affine-one-spare-torsion-jump-and-modthree-centralization-codimension-one-rigidity.md`, §3.1: the three choices with one spare control a central band for the *prescribed* character and allow an exception only on one actual rational line. Below I reconstruct this on original affine characters with strong-safe phases. The original statement cannot simply be invoked on a circle character and then divided by two in Hom(Γ,T).
4. `maximal-density-three-absorption-two-surplus-centralization-codimension-four-complete.md`, §2, supplies the two-row syndrome and repeated-column selection, including the case of two outsider columns. Its full W statement instead presumes an appropriate old phase and a rational basis of size q. The old relative q=4 case has 2q+2=10 marks and I a rational basis of four. The present low-m3 F has δ(F)=2 and 11 outside marks, and I has **five** marks forming a binary basis. It cannot be asserted Q-independent. The new argument reuses the local ternary syndrome lemma, not the old ten-mark theorem. The beta2-loop mechanism and the actual beta2 exchanges below justify the changed conclusion.

The preceding scalar and W results, including the transitive flatness input of Wang–Xue, arXiv:2612.28987v1, Theorem 1.1, are retained with their original hypotheses. This check verifies how the new proof uses those results; it is not a fresh proof of that external theorem or of the full earlier research series. The relative vectors need not be original-length unit vectors. All group characters below are on actual subgroups or on their stated actual quotients, with possible torsion.

## 2. Independent two-prime gap and one-spare reconstruction

Use T=R/Z and L=[−1/3,1/3] modulo one. Each of the two antipodes of y belongs to L exactly when y lies in S=[1/6,1/3]∪[2/3,5/6]. In other words S is the full inverse image of C0=[1/3,2/3] under doubling. Every phase has a legal correction by a half into L. Its three equally spaced third-corrections offer at least two choices into L (strictly forbidden open arc length 1/3), and at least one into S (doubled orbit meets the closed C0). At y=1/6 there are exactly two choices into S; at y=1/4 label zero is safe. These endpoint facts use closed arcs.

For an indexed family let k(Y)=|Y|−b2(Y)−b3(Y) in the respective true ambient residue spaces. If a proper nonempty maximal-k subset F has k(F)≥k(E), then every outside sublist Y has
  |Y| ≤ (b2(F∪Y)−b2(F))+(b3(F∪Y)−b3(F)).
The argument works for F empty too; choose a maximizer over all proper subsets. The two rank differences are precisely the actual residue ranks in Γ/(⟨F⟩+pΓ). The matroid-union condition gives a partition of the outside positions into I2 independent modulo 2 and J3 independent modulo 3 there. A feasible restricted character on ⟨F⟩ extends by circle divisibility. Pick third labels on the independent J3 to put them in S; a true F3-linear functional realizes them on the quotient, so the extension preserves F. Then choose half labels on independent I2 similarly; they preserve F and leave the two possible phases on each J3 inside L. No dependence between I2 and J3 at the other prime causes difficulty: the operations are ordered. Full feasibility contradicts minimal failure. Therefore **every** proper subset has k(Y)<k(E), in particular k(E)>0. The maximum size of an independent two-matroid union is |E|−max k(Y)=|E|−k(E)=b2(E)+b3(E); hence it attains both full ranks and has precisely k(E) omissions. For k(E)=1, removing any designated spare gives k≤0 on the rest. When its remaining size equals the sum of global ranks this provides full disjoint bases there as well.

With J independent modulo three and spare p in its mod-three span, let P be the actual residue-coordinate support. If P empty, preset the original affine phase of p to 1/4 (nonzero rational projection); all third labels on J fix p. If P has two rationally independent marks, prescribe their original phases 1/6 and extend. Such prescriptions on independent marks give actual characters on their free subgroup, even if Γ has torsion. Two allowed third labels at each such mark give two two-element sets after multiplication by the nonzero support coefficients. They sum to all of F3. Fix all other J labels and achieve a strong-safe label at p. If P lies in one rational line and p is not on it, first fix a base character on ⟨P⟩ and choose legal labels on P. This fixes the *label* at p. On ⟨P⟩+Zp the sum is direct, so choose p's original affine phase to reach 1/4 after that fixed label. Extend the base character, choose remaining labels, realize the functional. Thus failure requires p and its nonempty support on one rational line with a nonzero ternary relation.

For the low m3=2 relative problem q≥2, every rational line is nonspanning and its marks are ternary-independent: M≤−1 and ρ=1 imply |Y|≤β(Y). In particular no ternary loop. Here k(E)=q+3−b2. Its positivity implies b2≤q+2. At equality k=1, take I2,J3 and spare p. The one-line exception is impossible. Make J3+p strong-safe and correct I2 by half labels. This contradiction gives b2≤q+1. Since G is free, dim Γ/2Γ=R−b2^G(F); consequently r(F)−b2^G(F)≤1 and m2(F)=δ(F)+r(F)−b2^G(F)≤δ(F)+1≤3. For Γ itself b2−q counts the number of cyclic 2-primary factors, not their orders. For q=1 the full list is in one line and that independence argument is unavailable.

## 3. q=4, b2=5: obtaining a full five-mark rational flat in every mixed packing

Now b3=q=4, so Γ has no 3-primary torsion, though 2-primary torsion is precisely at issue. Every subgroup K has no 3-primary torsion either, whence dim K/3K=rk K, and the ambient rank of its images is ≤rk K. The ternary independence of line classes therefore makes the rational projected list simple. A nonspanning rational flat of rank s has at most 2s−1 marks by strict M. In particular the rank-two and rank-three caps are 3 and 5. The flats are rational, not mod-three flats and not saturated character domains.

With b2=5, k(E)=2 gives some partition I,B with I a true binary basis of five and B the remaining six, spanning the four-dimensional ternary space. In fact the argument applies to every such partition. On B the relations among its ternary mark vectors form a two-dimensional row space R. Put a basis of R into a matrix A and denote the columns c_i∈F3². Let C be the support of its nonzero columns. For a given list of label values a_i the exact compatibility equation is Aa=0: its solutions are the row space of the actual ternary marks viewed as functionals on those marks. No absolute or signed choice of representation of a projective c_i matters. If all of B is strong-safe, or all of B except *true binary loops* is strong-safe and those loops are in L, the independent binary corrections on I solve E.

**If |C|=6.** There are four projective column types. Suppose each used type has at least three away from it. Pick four with two of a common type and two outside that type, with the two remaining columns independent. If some type has multiplicity three choose two of it and two outsiders, leaving one of each group. With largest multiplicity two, the four other marks include two distinct types; choose a pair to leave two distinct types (each occurs at most twice). Independent leftover columns mean no nonzero R row supported on the chosen four: their *marks* are ternary-independent and hence rationally independent. Preset their original phases to 1/6. After fixing all first-choice labels and any labels on the two others, each flexible position can add a nonzero multiple of its column. The first pair's four subset sums cover its F3 line; the two outsiders' sums cover the quotient line. Thus the four cover F3² and repair every target syndrome.

Otherwise a dominant type has at most two outsiders. One outsider implies a row supported on just one mark, i.e. a ternary loop, forbidden. With two outsiders d,e they are ternary-proportional nonloops by the row annihilating the dominant type; they are rationally independent by simplicity. Pick dominant p. Removing d,p leaves a ternary (thus rational) basis J containing e. Among the other three dominant basis coordinates all three occur in p's actual ternary expansion: a relation vanishing at d is nonzero at each dominant column. Their rational span has dimension 3 and does not contain e, hence intersects the two-plane span(d,e) in dimension ≤1; choose two of them independent modulo this plane. Preset d,e to original affine phase 1/4 and the chosen two to 1/6; the four prescriptions are independent. Assign e label zero so d has label zero. Fix other J labels and use the two flexible coordinates of p to hit a legal label at p. This is an actual character, attained without dividing by two in Hom(Γ,T).

**If the actual rational nullity of C is at most one.** Independent marks can be preset. In the one-dimensional case, C's integer presentation ker(Z^C→⟨C⟩) has rank one. Let n be its actual generator; it may have nontrivial content and has support ≥3 by rational simplicity. For original affine phases y the compatibility target is n·y=n·t modulo 1. If n has an odd coordinate, 2(n·S)=n·C0 is the whole circle because the real interval image has length ||n||₁/3≥1. Over each value choose the two preimages by toggling that one original coordinate by 1/2. This proves n·S=T. If all entries are even, put u=n/2 in **the free integer coefficient vector space only**; n·S=u·C0=T because ||u||₁≥3. This does not impose u as a group relation and does not try to halve a character. Either argument solves the exact target, so it factors to ⟨C⟩ and extends. Remaining B marks are independent modulo ternary span(C), since no kernel row uses them. Third labels making them strong-safe can therefore be applied while leaving C fixed.

These alternatives contradict failure. Since rankβ(C)=|C|−2, rational nullity is at most two, and hence must equal two. We now have |C|≤5, ρ(C)=β(C)=|C|−2<4. Strict M≤−1 implies |C|−2(|C|−2)≤−1, i.e. |C|≥5. Thus exactly five active marks span rational and ternary rank 3 in every mixed packing; the rational rank-three cap makes them the **entire** indexed E-flat in that span. All I marks and the one B residue coloop lie outside that span.

## 4. Five active marks: singleton columns, weak labels and the one-swap contradiction

If a type represented by just d occurs in C, a nonzero row annihilating c_d is nonzero at every other active position. Thus C−d spans ternary rank three, all four remaining positions are noncoloops. If β2(d)≠0, choose a nonzero binary basis coordinate x∈I and swap d into I, x into B. The new I′ is a binary basis and B−d still spans ternary rank four. Thus B′ is a permitted packing. Its new position x is a ternary noncoloop; rationally x lies outside span(C) by the full-flat property. If β3(x) is outside β3(C), a relation expressing x through B−d must use the old B coloop, adding it as a sixth active mark together with C−d and x. Otherwise at least C−d+x are active and have rational rank four. Both alternatives contradict §3. Therefore **every singleton column type belongs to a true β2-loop**.

Nonzero columns of five marks in two dimensions span at least two types. Up to multiplicities they are 4+1, 3+2, 3+1+1, 2+2+1, 2+1+1+1. The 4+1 case makes a ternary mark loop. In 3+1+1 choose two of the triple and both singleton loops; in 2+2+1 choose one pair, one from the other pair and the singleton loop; in 2+1+1+1 choose the pair and two singleton loops. Preset only chosen marks that are *not* binary loops. In each case their complementary positions within C occupy two independent c-column types: a selected loop plus an unselected other type, or two or more loop types. This proves the selected nonloops are ternary-independent, hence rationally so. At each preset we obtain two strong-safe third labels; at each selected binary loop there are at least two L-safe labels unconditionally. Choose any two legal labels, whose difference is nonzero regardless of whether the two labels wrap through zero. Projective multiplicities on the four allow the line-plus-quotient covering as before; every syndrome feasible. Binary half-shifts do not alter loop phases. Under failure we are left with 3+2 only.

Write P for the two positions, T for the three. The kernel row space decomposes as the sum of disjoint supported rows, each nonzero on its entire P or T support. Hence the β3-mark circuits are a parallel nonzero pair and a triangle of rank two, with rank sum three. The two P marks are rationally independent. If a P position is a binary loop, select both P and any two T as flex; the nonloops among those selected are ternary-independent, as at most one P is preset. If no P is a loop but at least two T are loops, use the two independent true P as presets and those T loops as flex. If just one T is a loop, both P are preset; at least one of the other two T is outside the rational two-plane span(P), by the cap three. Preset that third rationally independent mark, using the loop as the other flexible T mark. Each case again offers two labels on two positions in each of the two independent column lines, covering all syndromes. Consequently all five are β2-nonloops, a statement available for every mixed packing under failure.

For clarity one can finish without identifying the name of the new pair. If any T lies in span(P), choose that d (there is at most one), otherwise choose any d in T. Some basis coordinate x of β2(d) is nonzero, so perform a genuine binary basis swap. B−d spans ternary space (the old three-circuit), and the old two-term relation on P survives. New x participates in a relation since it was inserted into a spanning list. Thus new active E-flat C′ contains P and x, and x∉span(C). If d were in span(P), the new *full* flat would include d although d was removed from B′, contradiction. In the other case the full intersection E∩span(P) consists of P, by old fullness. Both distinct rank-three rational spaces contain this two-plane; their intersection is exactly that plane. Thus C∩C′=P. C′ needs three marks from outside C, while B′ has only the old B coloop and x, i.e. two! This contradiction is independent of the choice of allowed pivot and does not use independence of five original rational vectors in four dimensions. The manuscript's extra observation that the same pair circuit persists is valid, but is not required in this version.

This excludes b2=5 for relative q=4. Since §2 already excludes b2=6 and any larger value, b2=q=4. In a finitely generated abelian group this excludes the entire 2-primary part; absence of the 3-primary part was inherited. Other torsion, or a torsionfree relative failure, has not been excluded.

## 5. The separate high-m3 quartet

Here |E|=4, q=b3=1, each mark has nonzero free coordinate, and the four given offsets form a minimally infeasible list. The same strict k gap gives b2≤2. If b2=2, k(E)=1. For **every designated** spare p the other three can be split into a binary basis I of two, and one ternary basis mark j. If p were a ternary loop we could preset it to 1/4 and correct j then I: impossible. All ternary residues are nonzero. No 3-primary torsion and q=1 mean the free-coordinate coefficients are nonzero mod three. Change signs to make the free coefficients positive; negate corresponding offsets, preserving the symmetric L and S.

For any two p,j whose complement is a binary basis, use their actual pair relation generator n=(a,−b), a,b positive. Test whether n·S fills the circle. With some odd coefficient and a+b≥3, its double covers all targets, and the independent antipodal change at an odd coefficient interchanges the two lifts. With both even, (a+b)/6≥1 suffices by the actual n=2u calculation in §3. The only remaining positive pairs are (1,1) and (2,2). If the pair map were surjective one could satisfy their prescribed original offsets on their literal subgroup, extend and use the last half-shifts on I. Thus failure entails one of these two rows for every admissible pair. Equivalently the two free coefficients are equal and the actual difference has order 1 or 2. These are necessary conditions, not claims about every choice of low-row offsets.

The graph joining p,j when the *other* pair is a binary basis is connected. Indeed every three original E generate Γ, hence deletion never cuts the binary rank below two. If a loop occurs, the other three must be the three different nonzero F2² types. Edges incident to that loop form a star. For two nonzero types only, each must occur twice; all cross-pairs are edges. For three nonzero types with no loop the multiplicities are 2,1,1; all pairs except the two singleton positions are edges. These alternatives exhaust the rank-two length-four lists with no coloop. Thus positive free coefficients agree globally and must be 1 by generation. All differences are 2-torsion by summing along graph paths. A fixed E mark with free coefficient 1 generates a copy of Z complementary to the subgroup of differences, and the latter generate all actual torsion: express everything by this mark and differences; no nonzero multiple of the mark can contribute to a pure torsion element. Their exponent is at most 2, and binary dimension two now implies exactly one cyclic Z/2. This rules out higher 2-powers and odd torsion in this particular rank-one branch. The possible binary types of oriented E are exactly two, with free parity 1; rank and no-coloop force 2+2. Nothing in this implication proves that the residual cannot occur for an actual old scalar core or that such a geometric example exists.

## 6. Verdict and boundaries

No gap found in §§1–4 of the author manuscript. The new low-m3 restrictions are b2≤q+1 for q=2,3,4 and b2=q for q=4; the new high-m3 b2=2 result is necessity of the stated exact quotient and markings. In particular:
- Low q=1 was **not** passed through line independence. Low q=2,3 is **not** solved. For low q=4 the case having neither 2- nor 3-primary torsion remains, as does the deeper low-m3≤1 situation without the specified F.
- The high quartet's b2=1 branch and its b2=2, 2+2 residual remain. No quotient type is asserted to lift to a genuine planar minimum example.
- This is an actual-group mixed-torsion reduction, not a proof that every density-five menu has W, still less that the plane is six-colorable or not. It places no restrictions on arbitrary non-scalar six-colorings.

## 7. Executable finite sanity tests

The program below is standalone JavaScript (e.g. Node). Ternary symbols 0,1,2,3 denote the four projective directions represented respectively by (1,0), (0,1), (1,1), (1,2); orientations are accounted for by the 16 possible nonzero label differences in a selected four. In the independent final binary check the symbols instead denote the zero vector and three distinct nonzero directions of F2². Ordered words, not isomorphism classes, are counted. The P/T check runs over all nonempty binary-loop masks and all four permitted possibilities for which, if any, T mark lies in span(P); it checks availability of presets justified by either the direct-sum ternary circuits or the rational two-flat cap. The outputs describe only these finite choices. The consequence that these are the correct choices to consider, along with actual torsion, original affine representability and logical scope, comes from the analytic proofs above.

```js
// Finite local checks only; no external dependencies.
'use strict';
const v = [[1,0], [0,1], [1,1], [1,2]];
const mod = n => (n % 3 + 3) % 3;
function enumerate(n, visit, w = []) {
  if (w.length === n) return visit(w);
  for (let a = 0; a < 4; ++a) enumerate(n, visit, [...w, a]);
}
const counts = w => [0,1,2,3].map(c => w.filter(i => i === c).length);
const at = (n, mask) => Array.from({length:n}, (_,i)=>i).filter(i=>(mask>>i)&1);
const positions = w => Array.from({length:w.length}, (_,i)=>i);
const need = (b, label) => { if (!b) throw Error(label); };
const out = {fourShape:0, sixNoLoop:0, sixBalanced:0, sixDominant:0,
  fiveSingletonWords:0, fiveSingletonMasks:0, pairTripleWords:0,
  pairTripleMasksVp:0, quartets:0, quartetCases:{loop:0,two:0,three:0}};

// Exactly two in some projective type and the other two outside it.
const flex = w => counts(w).includes(2);
enumerate(4, w => {
  if (!flex(w)) return;
  ++out.fourShape;
  for (let d=0; d<16; ++d) {
    const sums = new Set();
    for (let z=0; z<16; ++z) {
      let x=0, y=0;
      for (const i of at(4,z)) {
        const s = ((d>>i)&1) ? -1 : 1;
        x += s*v[w[i]][0]; y += s*v[w[i]][1];
      }
      sums.add(3*mod(x)+mod(y));
    }
    need(sums.size===9, 'four-label coverage');
  }
});

enumerate(6, w => {
  const t=counts(w), max=Math.max(...t);
  if (max>=5) return; // only one projective type, or singleton relation
  ++out.sixNoLoop;
  if (max===4) {
    ++out.sixDominant;
    const dom=t.indexOf(4), others=w.filter(c=>c!==dom);
    need(others.length===2 && others.every(c=>
      mod(v[dom][0]*v[c][1]-v[dom][1]*v[c][0])!==0), 'two outsiders');
    return;
  }
  ++out.sixBalanced;
  let possible=false;
  for (let m=0; m<64; ++m) {
    const sel=at(6,m), rest=at(6,63^m);
    if (sel.length!==4) continue;
    if (flex(sel.map(i=>w[i])) && w[rest[0]]!==w[rest[1]]) possible=true;
  }
  need(possible,'six active');
});

enumerate(5, w => {
  const t=counts(w);
  if (Math.max(...t)>=4) return;
  if (t.includes(1)) {
    ++out.fiveSingletonWords;
    const must=w.reduce((a,c,i)=>a|(t[c]===1 ? 1<<i : 0),0);
    for (let l=0; l<32; ++l) {
      if ((must&l)!==must) continue; // all singleton positions are binary loops
      ++out.fiveSingletonMasks; let possible=false;
      for (let m=0; m<32; ++m) {
        const sel=at(5,m);
        if (sel.length!==4 || !flex(sel.map(i=>w[i]))) continue;
        const nonPresets=at(5,31^(m&~l));
        if (new Set(nonPresets.map(i=>w[i])).size>=2) possible=true;
      }
      need(possible,'loop-assisted selection');
    }
    return;
  }
  ++out.pairTripleWords;
  const P=positions(w).filter(i=>t[w[i]]===2), T=positions(w).filter(i=>t[w[i]]===3);
  for (let l=1; l<32; ++l) for (const u of [-1,...T]) {
    ++out.pairTripleMasksVp; let possible=false;
    for (const i of T) for (const j of T) if (i<j) {
      const presets=[...P,i,j].filter(k=>!((l>>k)&1));
      const p=presets.filter(k=>P.includes(k)).length, z=presets.filter(k=>T.includes(k));
      if ((p<=1 && z.length<=2) || (p===2 &&
          (z.length===0 || (z.length===1 && z[0]!==u)))) possible=true;
    }
    need(possible,'pair+triple with a loop');
  }
});

enumerate(4, w => {
  const rank = a => Math.min(2,new Set(a.filter(x=>x!==0)).size);
  if (!positions(w).every(i=>rank(w.filter((_,j)=>i!==j))===2)) return;
  ++out.quartets;
  const kind=w.includes(0) ? 'loop' : new Set(w).size===2 ? 'two' : 'three';
  ++out.quartetCases[kind];
  const seen=new Set([0]);
  for (let k=0; k<4; ++k) for (const i of [...seen]) for (const j of positions(w)) {
    if (i!==j && rank(w.filter((_,a)=>a!==i && a!==j))===2) seen.add(j);
  }
  need(seen.size===4, 'binary complementary-basis graph');
});
console.log(JSON.stringify(out));
```

Observed exact output:

```json
{"fourShape":180,"sixNoLoop":4020,"sixBalanced":3480,"sixDominant":540,"fiveSingletonWords":840,"fiveSingletonMasks":8640,"pairTripleWords":120,"pairTripleMasksVp":14880,"quartets":78,"quartetCases":{"loop":24,"two":18,"three":36}}
```

End of Cold2 audit. No claim depends solely on the finite tests.

