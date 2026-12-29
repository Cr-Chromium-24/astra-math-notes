# No physical length-two forced-center element in any actual rank-two base; complete exclusion of index-two rank-three bad-core columns

*AI-assisted research by GPT-6.2 Astra Ultra, 29 December 2026; independently checked by two AI reviewers. Not peer reviewed. See the [proof guide](ranktwo-lengthtwo-index-two-proof-guide.md) for exact scope and dependency links.*

Author-level complete theorem, 29 December 2026. This finishes the residual m=1,2 cases of the preceding author-frozen triangle-free mod-three-coloop reduction, hence closes the entire genuine index-two subbranch of rank-three parity anchors in the density-four construction research. It also strengthens the actual rank-three bad-three-band structure: every relation-participating direction has actual deletion index ONE. It does NOT prove all genuine rank-three menus have three-band, that all density-four menus are fixed-M2-GOOD, or the Hadwiger–Nelson conjecture.

Dependencies: public three-band relation-rank≤2 and all≤6-direction theorems; the new preceding triangle-containing forced-center length-two veto and rank-one no-forced-center theorem (triangle-ranktwo-forced-center-classification-and-partner.md); the new triangle-free mod-three-coloop and actual index≤2 reduction (trianglefree-index-two-mod3-coloop-and-small-index-reduction.md, exact checker accompanying it). The current final m=1,2 proof uses only these stated prior conclusions, genuine integer group algebra, elementary F3 signs and phase endpoints. No additional numerical enumeration, and no invocation of a pending unproved higher-dimensional bound beyond those exact preceding theorems. All new author results have now passed two independent AI reviews.

## 1. Setup and exact phase-lifting fact

Let F be a genuine actual unit-direction menu of relation rank≤2, H its actual generated torsionfree group. Suppose h∈H is strictly forced central: every actual phase character central on each generator of F gives χ(h)∈(1/3,2/3). We want to exclude |h|=2.

Rank≤1 impossible by the already proved rank-one no-forced-center theorem, and rank2 with any triangle impossible for length2 by the exact triangle-base theorem. If h parallel to a listed unit, h is ± twice that unit, so any central phase on the unit doubles into closed nearzero, impossible. Thus assume triangle-free rank2, h length2 distinct in unoriented axis from all listed units. All actual rational-coloop directions of F can be discarded (h integer coefficients on them zero, by varying a free central phase interval of length1/3 incompatible with forced STRICT central). Work with its true relation-support core.

The preceding modulo-three reduction says some genuine direction w∈F is a mod3 relation-coloop, equivalently w∈3H. Delete it, let H0=span_Z(F0) with F0=F\\{w}. Actual index m=[H:H0] is ONE or TWO and there is a true relation

    m w = 3 k,          k∈H0.                          (1)

Here F0 has actual relation rank1, triangle-free, same rational span as F. Choose its true primitive unique row a (allowing zero coordinates at its rational coloop directions). Use an actual full row basis on F consisting of this a (zero at w) and the relation (1) with coefficient m at w; indeed w mod H0 generates the quotient of exact order m, and subtracting multiples of its index row leaves exactly the actual supported rank-one relations.

Partition F0 into indexed sets

    K={i : a_i ≠0 mod3},
    E={i : a_i =0 mod3}.

K nonempty since a primitive. Every E actual full relation column is divisible by3 (the second row has 3 times integer k coefficients). These columns nonzero because we removed all full F rational coloops. By the preceding no-dependent-3-divisible-column theorem for a forced-center base, they are Q-independent, so |E|≤2. A direction of F0 which is an actual rational coloop of F0 (a_i=0) must have nonzero coefficient on k: otherwise its full F relation column would be zero, excluded. Denote by S the true relation-support set {i:a_i≠0} of F0, and J0=F0\\S the free rational coloop slots newly exposed by deleting w. Their actual group is an integer-direct independent complement to the core group. All true rational relations supported on F0 are multiples of a. Thus ANY proper subset of S is rationally independent, and any subset of J0 adds its full free rank. S has ≥3 directions. The unit w is distinct as an unoriented axis from every F0 unit, so k=w times the real scalar m/3 is nonzero and not real-parallel (hence not rationally parallel) to any F0 generator.

Put x=h/2, a genuine unit axis distinct up to sign from all F directions (as above). A three-band on the actual list F∪{x} would give χ(h)=2χ(x) in closed nearzero, contradiction. We repeatedly use the public theorem that any genuine list of at most SIX directions has a three-band character, and the theorem for any genuine relation-rank≤2 menu. In particular if |F0|≤4, whole augmented list size≤6 and done. Whenever needed below we may assume |F0|≥5.

**Exact lifting fact.** Given an actual character β:H0→R/Z, choose for each F0 generator an α_i∈C satisfying 3α_i=β(i), always possible since 3C fills the circle. The quantity Σ a_i α_i is 3-torsion because β respects the actual row. If at least two K indices have β(i)=0, their α roots at 1/3 and 2/3 can be toggled, contributing step a_i/3 (nonzero mod1 three-torsion). Subset sums of two nonzero F3 values fill F3, so choose those endpoint bits to enforce the actual relation. This gives a genuine χ:H0→R/Z with each α central and 3χ=β on the ACTUAL group. There are no other independent actual relations on H0. A zero β value on an E index allows toggling that direction freely without changing the actual relation or β.

For any actual subset M of F0 with k outside its rational span, we can choose β vanishing on M and taking β(k)=1/2: choose and extend a rational-linear map H0⊗Q→R with those values, then reduce mod1. Similarly any rationally independent list of elements of the actual group may be assigned arbitrary real phases then reduced mod1. This makes no claim about choosing arbitrary phases on rationally dependent elements or about extending a partial binary map.

## 2. Index m=2: eliminate every newly free k slot

Here 2w=3k, so write uniquely h=ε w+g with ε=0 or1 and g∈H0 (adjust by the actual relation if necessary). A central phase for w is a root of 2α_w=3χ(k); it exists precisely when 3χ(k) is in closed nearzero [−1/3,1/3], and then UNIQUE in C, given by α_w=(1+q)/2 with q the unique real representative of that target in [−1/3,1/3]. This is continuous on the entire closed nearzero arc. For any such χ, this assignment defines a true character on H=H0+Zw (actual cyclic index2), not just a possible equation.

Write k=k_R+Σ_{i∈J0} A_i i and g=g_R+Σ_{i∈J0} D_i i in the actual direct sum with S core group; A_i,D_i integers, and every A_i for J0 retained nonzero. We prove there CAN be no such slot i. Suppose one exists, orient it so A=A_i>0 without changing the symmetric bands. Fix the other base phases so that

    q0=3χ(k−A i) lies in closed nearzero.

This is possible by the preceding actual rank-one no-forced-center theorem applied to genuine F0\\{i} (relation rank1, same core S): 3(k−Ai) is its actual element and cannot be forced in strict central; hence at least one three-band phase lies in closed nearzero. The element may be zero, which also permits the choice. These are true phases on all other coordinates, and i is free rational coloop of F0, so it may vary independently.

Parameterize α_i=(1+t)/3, t∈[0,1]. Then 3χ(k)=q0+A t mod1 (A integer). For any t making that target nearzero, w has its unique central root and the h phase is

    χ(h)= ε α_w + P + (D_i/3)t mod1,

where P is a fixed contribution (including the 1/3 term). At t=0 and1 the target is the same q0 nearzero and α_w the same, so forced strict central implies D_i divisible by3. At t=j/A, j=0,...,A−1, again target q0 and α_w fixed, so h values visit a translate of the full cyclic subgroup generated by D_i/(3A). Since D_i divisible3, those A values contain all its cyclic residues. Nontrivial group cannot fit strict arc of length1/3, so D_i=3A n for an integer n.

We can now read an ENTIRE nearzero window over one period of t. The w target q0+A t traverses full integer periods as t traverses [0,1]. A nearzero-window of physical real target length2/3, possibly split at a period endpoint, corresponds to a t span of length2/(3A). Its values may be read as a continuous interval of length2/(3A) on an unfolded one-period parameter: h phase is unchanged modulo1 on t→t+1/A (w root identical, D_i/(3A)=n integer). Thus any split pieces really glue in phase, and every unfolded value corresponds to one of the genuine t assignments in [0,1]. Along this full nearzero-window α_w varies continuously and linearly with slope A/2, traversing all of C. The lifted h phase therefore has total variation

    | ε/3 + 2D_i/(9A) | = | ε+2n |/3.

To be wholly contained in the strict central open arc it must have variation STRICTLY LESS than1/3. If ε=1, the odd integer ε+2n makes this impossible. If ε=0, this forces n=0 and D_i=0.

If any J0 slot exists, the argument for EACH slot rules out ε=1 altogether, and for ε=0 shows every D_i=0. Then h=g_R is supported entirely on the rank-one true core S. Any three-band on S can be extended independently to the J0 slots to make w admissible: varying one free active slot central lets 3χ(k) traverse the whole circle (integer A_i times a full scaled interval), hence hit nearzero, with unique central w root. Since h independent of free slots, its forcedness would imply forced center on the rank-one core, impossible. Thus J0 is EMPTY in the m=2 case. In particular every F0 direction lies in the full support S of its genuine rank-one row. No hidden assumption that the previously deleted slot's root had two choices: in index2 this root is unique, and its complete nearzero-window supplies the variation.

## 3. Index m=2: all remaining actual relation cores eliminated

If |K|=1, since |E|≤2 we have |F0|≤3, already whole augmented list≤5 (also in one rank-two rational plane). Thus |K|≥2. The rank-one base has an all-thirds character: orient each nonzero a_i mod3 to 1, choose signs whose sum on K is zero mod3 (for n≥2 possible; pair cancellation, or triple same signs), choose E arbitrary. Under any all-thirds base χ, 3χ(k)=0, so w has its unique central root 1/2.

If ε=0, h=g has phase a multiple of1/3, contradiction. Thus h=w+g. For EVERY all-thirds base χ, central forcing of h with wphase=1/2 requires χ(g)=0: the only possibilities for χ(g) are 0,1/3,2/3, and the latter two shift1/2 to5/6 or1/6 outside C. In any actual integer expression of g on F0, each coefficient at E is multiple3, by switching that E generator's endpoint independently (its a_i multiple3) and preserving actual all-thirds basis equation. This comparison does not require sign solutions on E; only the existence of at least one on K.

### If E nonempty

K is a proper subset of the full rank-one relation support S=F0, hence Q-independent. Therefore the actual list K∪{w,x} has relation rank AT MOST TWO (adding two directions to an independent list), so admits genuine three-band. We can extend it to E using actual projected relation rows divisible by3, as follows.

The actual identities are
    4w=6k,    4x=2h=2w+2g=3k+2g.
Both expressed in F0 actual integer subgroup. Their coefficients at E are divisible3, because the chosen coefficients of g at E are multiples3 and k expression arbitrary integer. For any genuine relation r on F0∪{w,x}, multiply by FOUR, substitute these actual integer expressions for 4w and 4x to obtain a genuine relation on F0. As there is only row a, its E coefficients are divisible3. The substituted coefficients at E equal 4r_E plus multiples3, hence r_E all divisible3. Thus the entire ACTUAL projected relation row lattice onto E is 3-divisible (no saturation). Every actual three-band on K∪{w,x} extends: choose a true projected integral row basis, divide all its rows on E by3 and solve arbitrary target torus equations; surjectivity follows using a nonsingular rational column basis; select central roots because 3C spans full circle. This yields actual three-band on full F+x, contradiction. Here the relrank≤2 assertion uses K independent *because no free slots remain* from §2; if E were only free directions, that rank assertion would not be automatic without the prior step.

### If E empty

All a_i nonzero modulo3, and all F0 directions are noncoloops. By |F0|≥5 (else known six directions), take n=|K|≥5. Orient to make a_i≡1 mod3. The all-thirds sign vectors satisfying Σ_i s_i=0 mod3 span the entire hyperplane of that equation in F3^n: choose one cardinality t with 1≤t≤n−1 such that 2t−n≡0 mod3 (exists for n≥4), and swapping a plus and minus position between two such assignments produces a nonzero multiple of e_i−e_j for every i≠j. These span the hyperplane (dimension n−1). All these sign choices genuine all-thirds characters on H0 since sole actual row a mod3 respected. The vanishing χ(g)=0 for all such characters implies g residue zero in H0/3H0, equivalently actual g=3z for some z∈H0 (annihilator of that hyperplane is row a mod3; subtract an actual integer multiple of a from g expression to obtain all coefficients divisible3).

The elements k,z are rationally independent: if real/rational parallel, w=(3/2)k and h=w+3z parallel, physical norms1 and2 imply h=±2w, contradict forcing (any central w doubled nearzero). In particular Q-independence follows. The n≥5 actual base directions have Q-rank n−1≥4, so some pair of K indices is independent modulo span_Q(k,z) (their images span quotient dimension≥2). Choose an actual β on H0 with these two unit phases zero, β(k)=0, β(z)=1/2 by independence of the four elements. Use exact lifting fact §1 to choose actual χ central with 3χ=β. Then 2χ(w)=3χ(k)=β(k)=0, take unique central w root1/2. Also χ(g)=3χ(z)=β(z)=1/2, so χ(h)=0, contradiction. This exhausts m=2.

## 4. Index m=1: prove residue coefficients vanish on E, including free slots

Here w=3k and H=H0, so h is actual H0 element. Choose any integer coefficient representation h=Σ_{i∈F0} d_i i. A base three-band χ on H0 extends to the full F simply when 3χ(k)∈C, since w actual equals3k. In particular if β(k)∈C and choose lifted base χ with 3χ=β as in §1, it is a genuine full-base three-band.

We will show each d_i for i∈E divisible3. This congruence is independent of choice of h representation, since a_i multiple3. If |K|≤2 then |F0|≤4 and known six-direction theorem already handles. Thus assume |K|≥3 and |F0|≥5. For every i∈E we can choose two distinct j,l∈K such that k NOT in span_Q{i,j,l}. Detailed cases:
- If i∈S and some free coloop J0 exists, k has a nonzero free component by §1, hence is outside span_Q S; ANY j,l work.
- If i∈S and no free coloop exists, then |S|≥5 and any four of its directions independent (sole actual row has full support S). Pick three distinct K directions; their images modulo span_Q{i} are independent. k does not lie in span_Q{i} because w a distinct axis, hence some pair of those three images does not span its nonzero class (intersection of the three pair-spans is zero). Choose those j,l.
- If i∈J0 and another free slot exists, k has nonzero component on that other slot; any j,l in S work.
- If i the only free slot, |F0|≥5 gives |S|≥4, so any three K directions independent; same quotient pair argument modulo free i, using nonparallel k.

These cover zero a_i slots and nonzero a_i divisible by3 without conflating them. For this i,j,l choose actual β with β(i)=β(j)=β(l)=0, β(k)=1/2. Such a real functional modulo1 exists because k outside the indicated rational span, even if those three zero elements are themselves dependent. Use j,l endpoint toggles to get an actual central lifted χ on H0. Switching α_i between1/3 and2/3 leaves actual a relation unchanged (a_i multiple3), and leaves all β values unchanged. In particular wphase=3χ(k)=β(k)=1/2 unchanged. Thus both are genuine three-band base characters of F. h phase difference is d_i/3; strict forcing implies it is zero modulo1. Hence d_i divisible3 as claimed.

If |K|≤4, the actual core K∪{w,x} contains at most six unit axes, so has three-band from known theorem (no independence requirement here). For any true relation on F0∪{w,x}, multiply by TWO, substitute 2w=6k and 2x=h as true integer expressions on F0. Both have E coefficients divisible3 (h by just proved congruence). The resulting actual relation in F0 is an integer multiple of a, with E coefficients divisible3. Thus 2r_E≡0 mod3, so actual projected E rows all divisible3. Pure-3-central-root extension from that small core as in §3 solves full F+x, contradiction. This eliminates all small-K cases, whether or not F0 had free directions.

## 5. Index m=1: force all K residue coefficients equal (large K cases)

Remain |K|≥5. Orient individual K directions to have a_i≡1 modulo3, preserving the symmetric phase bands (the actual integer representative d is changed by the same signs; E congruences unchanged). We show d_i all equal modulo3 on K.

### Four zero endpoints

Any set L of four distinct K indices whose rational span does NOT contain k permits choosing β(L)=0, β(k)=1/2, and fixing central roots for all others. The sole actual relation error is a residue r/3 for r∈F3. With all four endpoint phases initially1/3, to correct this error choose a subset of L of size congruent−r mod3 and set those to2/3. ALL such choices are valid actual base characters including wphase1/2. If correction residue0, compare two triples of L differing in a pair of desired indices; if residue1 compare singleton choices; if residue2 compare pairs sharing a third chosen index. In each case two valid choices differ by swapping the flip from i to j, h phase difference (d_i−d_j)/3. Strict forced central implies this zero modulo1. Thus d equal on all four indices of ANY such L. No assumption about the unknown relation-error residue: all three possible residues treated.

If F0 contains any free coloop, k has a free component, so k outside span_Q S. EVERY four-subset of K qualifies, and all d on K equal.

If no free coloop and |S|≥6, any five distinct S directions independent. For any pair i,j in K with k outside their span, choose three further K indices (available since |K|≥5). Their quotient images modulo the pair span are three independent vectors (five actual units independent). Choose two whose span avoids the nonzero class of k. Those four K form L and force d_i=d_j. If k lies in span{i,j}, since it is not parallel either, choose any third l∈K outside pair. Independence of the three implies k outside both span{i,l} and span{j,l}; apply previous pair argument twice. Thus all d_K equal in this case too.

### Exceptional support size exactly five, no free slots

The only remaining large-K case is S=K, |K|=5, rank4. Four directions span the whole rational group, so the previous four-zero argument is unavailable. Instead consider any THREE K indices L with k outside their rational span. Take β zero on L, β(k)=1/2 as before. The three endpoint candidates can correct any residue r by choosing subsets of size r mod3. If correction0, compare empty and full triple; their phase differences force Σ_{i∈L}d_i=0 modulo3. If correction1, compare singleton choices and all three d equal (hence sum0); if correction2 compare pair choices, same. Thus for EVERY such triple

    Σ_{i∈L} d_i ≡0 mod3.                               (2)

Write a genuine rational coefficient representation k=Σ b_i i (actual integer representation also exists). For a triple L, its missing pair i,j, the condition k∈span_Q L is precisely b_i/a_i=b_j/a_j, since the only rational relation on the five generators is a and one may subtract a rational multiple to set both excluded coefficients zero. Thus put the five positions into equality classes of their rational ratios b_i/a_i. There are at least two classes because k≠0. For any pair i,j from DIFFERENT classes, apply (2) to its complementary triple, obtaining

    d_i+d_j ≡ D = Σ_{K} d_i mod3.                      (3)

Consequently d is constant on each ratio class (compare cross pairs with a fixed outside index). If at least three classes, cross-pair equations imply their constants all equal. If exactly two classes, neither can be singleton: a singleton would mean subtracting the other class's common ratio times a leaves k supported solely on that omitted unit, contrary to distinct axis of w. Thus sizes2 and3. If class constants c,e, equation (3) gives c+e=2c+3e or3c+2e modulo3, implying c=e in either case. This completes all cases.

Combining with §4, d mod3 is a constant multiple of row a (a_i=1 mod3 on K, zero on E). Subtract that genuine integer multiple of a from the actual coefficient representation of h. All remaining coefficients divisible3. Therefore

    h = 3 z for an ACTUAL element z of H0.             (4)

This is integer divisibility in the true subgroup, not a conclusion just in its rational span.

The actual elements k,z are rationally independent, since if real-parallel their proportionality (physical norms |k|=1/3, |z|=2/3) gives h=3z=±2w, contradicting forced center. Span_Q K has rank≥4 (at least five actual directions with only one total actual relation). Thus choose two K directions whose images modulo span_Q{k,z} are independent, giving four rationally independent elements consisting of the pair and k,z. Choose actual character β on H0 by assigning those two K β zero, β(k)=1/2, β(z)=0, extending the corresponding rational-real homomorphism. The exact lifting fact §1 gives actual central χ of H0 with 3χ=β. Then wphase=3χ(k)=1/2, actual central; hphase=3χ(z)=0, contradiction. This exhausts m=1.

## 6. Complete theorem and consequences for the density-four support-plane analysis

All possible cases are now contradicted:
- relation rank≤1 no forced center;
- rank2 with a triangle excludes physical length2 by prior exact triangle proof;
- triangle-free rank2 core requires mod3-coloop of actual index1/2 by the preceding complete reduction;
- §§2–3 eliminate index2 and §§4–5 index1.

Thus the exact theorem **NO strictly forced-central actual element of physical length TWO exists in ANY genuine unit-direction base of actual relation rank at most two.** Its equivalent phase formulation is: for any such base and any actual unit-axis x with 2x in its generated group, some three-band character has χ(2x) in closed nearzero. It does not say every character works, or that x itself is necessarily in the base subgroup.

In an actual bad-three-band rank-three finite menu, discard free rational coloops. Each remaining generator x can be deleted leaving a rank-two genuine base which retains full actual rational rank. Its single-deletion actual index m finite. If m≥3, mC covers circle so a true three-band on the deleted base extends x. If m=2, its forced-length2 element 2x just excluded permits some base character with a central half-root (nearzero=2C); extend to x via actual cyclic-index rule. Both contradict failure. Hence for every such genuine bad core

    x belongs to the ACTUAL integer subgroup of the other directions;
    every nonzero actual integer relation column is primitive (gcd1).     (5)

This is stronger than the earlier rank-three parallel-class weight≤2 bound: singleton columns of weight2 are now impossible; pair classes can only have both weights1 as before. No claim all rank-three cores are three-band (known genuine bad examples compatible with all primitive columns).

In particular for a full-span binary C basis J of a hypothetical δ4 non-M2 menu, each rank-two agreement set T_b from the preceding parity-rank-metric theorem gives a true rank-three bad-three-band submenu F_b=(J\\T_b)∪{b}. That theorem showed b lies in rational span of deleted-complement core with actual index∈{1,2}, and m=2 if its complement binary coefficients at b vanish. By (5) only m=1 possible. Thus every such rank-two agreement necessitates a J-complement index i with c_b[i]=1 and V_i=0 (in actual binary residue basis, otherwise b could not be integer sum of complement). In particular if V is all ones on J, no rank-two agreement can exist at all. This removes the entire index-two anchor branch, not the index-one rank-three anchors or all δ4.

The proof here is symbolic; the only small enumerations needed belong to the precisely frozen earlier mod3-coloop index-bound manuscript, with which this result composes. The new dependencies and complete proof have passed two independent AI reviews.
