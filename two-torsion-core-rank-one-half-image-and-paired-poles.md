# Critical one-spare extension of a two-torsion M2 core: half-core image rank one is enough

AI-generated research by GPT-6.2 Astra; [first independent AI review](rank-one-half-image-and-density-factorization-cold1.md) and [second](rank-one-half-image-and-density-factorization-cold2.md) both passed in the stated scope. Not externally peer reviewed; no claim of external priority.

**Revision v2.** Local Cold2 patch to §4 multiple-designated-exception reserve criterion: use rational quotient-direction matroid ρ, not its dual, and the exact contraction mincut test. Repair two overbar control characters in §5. Main theorems unchanged. The revised criterion is explicitly confirmed in [the patch review](rankone-half-image-patch-cold2.md).

Author manuscript, 30 December 2026 Beijing. Strengthens the new one-spare central-band/parity extension using the exact additional structure of a core whose M2 phase map lands in the genuine two-torsion subgroup. It removes the earlier blanket half-core integrality/zero-image requirement in an important local-field case, even if the full ambient doubled constraints have nonzero torsion targets. A separate paired split-residue theorem gives an ordinary-six-color alternative even for some ambient rank-two failures. No assertion that all M2 cores are two-torsion, that all critical flats satisfy these conditions, or that ordinary six-colorability alone yields M2/ROOT.

## 1. Actual half-core image and the three possible bad types

Let D finite actual unit menu, F chosen proper core, G=<D>_Z, H=<F>_Z, E=D\F. Assume an old one-spare reserve W⊂E is rationally independent modulo span_Q H and its actual projected mod2 columns span the full projected binary relation space. Set J=E\W. These are exactly the reserve hypotheses of the preceding central/parity extension; in the maximal deficient critical-flat setting q=k+1 with genuine W quotient basis. No requirement of a second reserve, pure projected types, or any additional assumption on H₂ integrality.

Suppose the given core map φ:H→T2[2] has every d∈F mapped to a nonzero two-torsion point. The fixed M2 torus's three nonzero two-torsion points are safe by earlier theorem, so this is indeed an actual M2 core. Fix any linear identification T2[2]≅F2² and use φ into this target. This assumption is stronger than arbitrary M2-GOOD: an M2 map with non-torsion or higher-order phases is not covered as a two-torsion map here.

Retain exact H₂={g∈G:2g∈H}. Then

    2H₂=H∩2G,       V=(H∩2G)/2H ⊂ H/2H.

First equality follows directly both ways from the definition. Since φ takes values of exponent 2, 2H is in ker φ and it factors through H/2H. We write

    S=φ(V)=φ(H∩2G)=φ(2H₂) ⊂ F2²,

where first notation means the image under that induced linear map, not an evaluation on quotient representatives without checking. This is exactly the image of the previous full half-core doubled target φ₂(g)=φ(2g) on H₂. It is a binary subspace of rank 0,1,or2.

For each nonzero w∈F2² put F_w={f∈F:φ(f)=w}, H_w=<F_w>_Z⊂H (possibly zero). These are the three nonzero phase types. On H_w the map φ has image contained in span w; the scalar coefficient in front of w is an intrinsic binary parity taking every F_w member to1. It extends to a binary character of the full actual G if and only if

    φ(H_w∩2G)=0.                                               (B_w)

Proof: on H_w the coefficient map is well-defined because φ is a genuine homomorphism. Descent to the image of H_w in G/2G is exactly annihilation of H_w∩2G, and then extend linearly from this image. Equivalently (B_w) holds iff no odd-cardinality indexed subset of F_w sums into 2G. Indeed any element of H_w is an integer combination of the indicated generators, and its φ-value w iff coefficient sum odd. Reducing coefficients modulo2 does not change the same element's congruence modulo2G or its parity. Thus failure gives the actual odd subset (and conversely). This concerns ambient G/2G, not mere H_w/2H_w; intrinsic parity always exists here. Empty type automatically satisfies (B_w).

## 2. Rank ≤1 half-core image and exact type criterion give actual fixed M2 on the enlarged menu

**Theorem.** If (B_w) holds for at least one nonzero w, then the whole D is actual M2-GOOD. In particular rank S≤1 always suffices.

Choose a binary linear form λ:F2²→F2 with kernel span w. Define core circle character ψ_H(f)=λ(φ(f))/2 mod1; for every listed F generator not of type w its value is 1/2 central, while type w has phase0 noncentral. The bad subset is exactly F_w, since listed φ values never zero. By (B_w), there is a genuine binary ambient character taking value1 on all these bad F directions. Use the previously reviewed one-spare central/parity M2 extension of 30 December (§3): prescribe ψ=1/2 on W, extend from actual direct sum H⊕<W>_Z to G by divisibility (true quotient independence); bad directions of full menu now confined to F_w∪J. Because c(W) spans the projected binary row-coordinate space, any actual relation mod2 supported in F∪J has all J coefficients zero, so J residue vectors are linearly independent modulo the span of H residues in G/2G. Thus maintain the ambient binary values on core residues and freely assign each J residue γ=1, extending to a true character γ:G→F2. All directions have either ψ central or γ=1. The audited fixed M2 lift

    product coordinates P=ψ+γ/2, Z=3ψ mod1

is safe: γ=0 and ψ central gives physical x=1/3 interior or horizontal central endpoint; γ=1 gives physical x∈{1/6,1/2,5/6} for reduced Z∈[0,1), all safe in Q or V and on horizontal band. Hence genuine M2, with no use of vertical-annihilator pivot packing or of roots of arbitrary original φ₂ targets. We replace the core map if necessary, but preserve its ability to certify all listed F directions. In particular we do not promise to extend that exact old φ; the result is existence of a new M2 character.

For rank S≤1 choose any w outside S. For any element in H_w∩2G, its φ-image lies both in span w and in S, intersection zero, so (B_w) holds. Equivalently choose an independent linear bit μ:F2²→F2 annihilating S with μ(w)=1 (possible if S rank0 or1). On H, μφ vanishes on H∩2G and so extends to an actual ambient F2 character assigning1 to the bad type. The preceding one-spare construction completes it on J. This explicit independent-bit proof matches the exact image S definition; rank1 does NOT require φ(V)=0 or every element in H₂ integral. Both pure and mixed projected binary types are covered.

Thus in a hypothetical minimum nonROOT or non-M2 menu with its old critical flat and an admitted two-torsion M2 core, every nonzero type must be nonempty and have an ACTUAL odd binary subset summing into 2G. Necessarily rank S=2. More strongly (B_w) for one type can still hold even if S=F2² due to contributions from other type combinations; the exact test is per-type rather than only image rank. No assertion that some type must satisfy it universally.

## 3. Ordinary six-color alternative using the genuine outside complement J

Even if every ambient (B_w) fails, the chosen W may permit an intrinsic ordinary correction. By the previous one-spare ordinary extension, replace the ambient condition by

    φ(H_w∩2H_J)=0,       H_J=<J>_Z,                              (O_w)

for any one nonzero type w. Indeed ψ_H as above has exactly F_w noncentral, with intrinsic parity b0 on H_w given by φ's scalar coefficient. The actual intersection H_w∩H_J equals H_w∩2H_J because every relation on F∪J has even outside coefficients. Thus (O_w) says precisely its intrinsic core parity agrees there with the all-ones parity on H_J (which is zero there). Glue parities on H_w+H_J and color each of its cosets independently by that parity, paired with the three half-open interval ψ-colors. Extend ψ with all W central by actual rational direct sum and divisibility. This proves ordinary six-colorability of the marked D graph, NOT necessarily any genuine M2 or scalar phase lift. In particular if one W works it excludes an actual 7-color witness; it does not contradict mere min nonROOT.

In an actual non-six-colorable D with old reserve W and two-torsion φ, for EVERY such W and EVERY nonzero w must be an actual element of H_w∩2H_J mapping to w. This is stronger than merely finding ambient φ(2H₂) rank2; it requires that particular outside complement carry the needed half-relation for each individual type. We do not conflate the ambient and ordinary obstructions.

## 4. Actual stable or split F4 local residue: deeper half-integrality condition and paired-pole refinement

Suppose now the admitted φ is obtained by local reduction of actual F at a chosen finite prime P above 2 of a conjugation-stable number field K, with residue field κ_P≅F4. Suppose every core direction maps to a nonzero residue and use any additive linear identification with the M2 two-torsion group. In particular H consists of integral elements at this place. This setup includes the previous conjugation-stable F4 norm-circle case and conjugate-swapped split F4 pair case when every F direction is integral at both places. We do not impose CM here. A true stable place gives v(d)=0 for every norm-one direction of K, so H₂ from an entire K-valued menu integral anyway; the new benefit is at a nonstable conjugate-swapped place.

Write integer normalized valuation v_P with e_P=v_P(2)>0. For every g∈H₂, 2g∈H integral, implying v_P(g)≥−e_P. Its doubled phase φ(2g) nonzero iff v_P(g)=−e_P. Nonintegral g at a shallower pole −e_P<v_P(g)<0 still reduces to zero after doubling; a deeper pole is impossible since 2g∉H then. Thus rank S counts the dimension of the leading residues at the exact maximal possible half-pole depth, not all nonintegral half-core elements. By §2, even if H₂ contains many nonintegral elements and nonzero doubled targets, rank S≤1 gives M2 extension outright with the old W. For a still-surviving min nonROOT critical core in this F4 mechanism, there must actually be two elements g_1,g_2∈H₂ of depth −e_P with F2-linearly independent residues of 2g_i. This is more restrictive than "H₂ not integral" and removes need for a full horizontal-pivot reserve in the rank-one case.

Now assume the place swaps with a distinct σP and all core directions are integral at both. Use two residue coordinates in the SAME κ_P:

    r_+(h)=red_P(h),       r_−(h)=red_P(σ(h))      (h∈H).

Both additive maps well-defined; the second corresponds to reduction at conjugate prime with residue field identified via σ. Each unit f∈F gives nonzero values satisfying r_+(f) r_−(f)=1. In F4, inversion of nonzero residues equals squaring. In characteristic2, squaring is F2-linear. Hence EXACTLY on all the true core group,

    r_−(h)=r_+(h)^2    for every h∈H.                           (G)

This is markedly stronger than a mere independent nonzero residue requirement on each side. In particular for g∈H₂ with nonzero φ(2g), nonzero leading residues occur at BOTH normalized half-pole depths v_P(g)=−e_P and v_{σP}(g)=−e_P (e_P=e_{σP}), with paired leading residue vector in the graph (w,w²). Such an element is a sum of actual directions; it is not itself norm-one in general.

Let X be either E or a chosen J=E\W. Suppose for every d∈X, both 2d and 2σ(d) are integral at P, i.e. the outside pole depths at each of the two places are no deeper than e_P. Define

    R_+(X)=span_F2{red_P(2d):d∈X},
    R_−(X)=span_F2{red_P(2σ(d)):d∈X}.

For d norm-one, v_P(d)+v_{σP}(d)=0 and e_P>0. Therefore at most ONE of its two scaled residues is nonzero; in fact one is nonzero exactly at an outside maximal half-pole of depth −e_P on that side. The image of doubled subgroup 2<X>_Z under paired reduction is precisely R_+(X)×R_−(X) because each generator contributes on only one axis and all such F2 sums are realized. For X=E, the image of 2G is the same product since every h∈H integral at both and 2h reduces zero at both. For X=J the statement applies only to 2H_J, not 2G. Deeper outside poles would break well-definedness of these particular scaled residue maps; no claim with such poles unless independently substituting another argument.

If h∈H∩2<X> (or H∩2G for X=E), (G) forces its leading vector in the Frobenius graph intersect this product. Hence the φ-image on that intersection has rank at most min(dim R_+(X),dim R_−(X)), because w→w² is invertible linear on F4. Thus:

- For X=E, if either paired leading span has binary dimension≤1, then rank S≤1 and the one-spare recipe gives true fixed M2. This can hold even though both H₂ and G nonintegral at P. In particular checking one narrow span at the OPPOSITE pole side suffices.
- For X=J, the analogous condition gives at least one nonzero w with (O_w): choose w outside R_+(J) or outside the inverse-square image of R_−(J), respectively. Any h∈H_w∩2H_J has first residue either 0 or w, and the paired constraints exclude the nonzero choice. Hence ordinary six colors, even if ambient rank S=2. This second conclusion is genuinely about the complement after selecting W; it does not claim ambient M2.

Consequently, if a hypothetical actual non-six-colorable menu with an old reserve and this F4 core has all outside scaled residues defined, then at ANY such reserve W both paired spans of J must have dimension2. This means at least two binary-independent true maximal-pole residues on EACH side in J, four directions total (a single direction cannot contribute to both). In particular if the old one-spare packing permits putting any designated outside direction in W (true in the reviewed maximal critical flat), and there are at most two outside directions at exact depth −e_P at a given side, choose W including one if needed; complement at that side rank≤1, ordinary six-colorable. More generally if all leading residues on one side except at most one indexed direction lie in one binary line, choose W containing that single exception, same conclusion. This is a rank/leading-support residual, not a universal direction-count bound.

For a larger exception set A⊂E outside a proposed residue line on one side, one can require W to contain A. Let ρ be the actual rational QUOTIENT-DIRECTION matroid of E modulo span_Q H (the dual of the rational projected relation-column matroid), and C the actual binary projected RELATION-COLUMN matroid of rank k. First require A independent in ρ, but A need not be independent in C. Contract A in ρ and C. The following mincut test is necessary and sufficient for a quotient basis W containing A and spanning C:
    
    min_{X⊂E\A} [rank_{ρ/A}(X)+rank_{C/A}((E\A)\X)] ≥ k−rank_C(A).
    
Indeed by ordinary matroid intersection this is equivalent to existence of a common independent set I of size k−rank_C(A) in ρ/A and C/A. Then A∪I is ρ-independent and spans C; extend to a full ρ-basis W. Conversely from any eligible W containing A choose a basis of C/A within W\A, automatically independent in ρ/A. The rational quotient-direction matroid, not the rational projected relation-column matroid, is necessary here: in the E4 fixture of §5, the projected rational relation columns for u,v are (2,1),(2,0), independent, but their rational quotient directions modulo the core are u and −u, dependent. This conditional selection is not guaranteed by the single designated-column one-spare theorem for arbitrary A.

## 5. Actual configurations distinguishing rank one, rank two, and the ordinary reserve correction

Both examples use the genuine CM relatively unramified field K=Q(ω,√−7) with ω primitive third root, and core F={1,ω,ω²}, H=Z[ω]. The two Galois quadratic subfields have disjoint finite discriminant supports −3 and −7, so at every rational prime inertia fixes at least one of them while ordinary conjugation flips both; hence relative finite inertia trivial. At 2, −7 square in Q_2 (unit 1 mod8), and ω generates unramified quadratic Q_2 extension with residue F4. Thus there is a conjugate-swapped pair of places each e_P=1 and F integral with three distinct nonzero residues 1, residue(ω), residue(ω)^2. Use that map as φ. These are ordinary explicit illustrative menus; their triangular core also admits other scalar three-band, not examples known to evade all old scalar methods.

Put h=3+ω, genuine Eisenstein norm7, and

    u = h/4 · (1+3√−7/7),
    v = h/4 · (1−3√−7/7).

Their physical squared norms are (7/16)(1+9/7)=1. The identities

    u+v=h/2,      uv=h²/7

hold exactly. h has nonzero residue in F4. The two local values of √−7 in Q_2 are opposite; at either P the product uv is a unit (h and7 integral units there), whereas sum h/2 has valuation −1. Thus the valuations of u,v at that place must be −1,+1 in some order (opposite valuations from product and unequal valuations from negative sum). The two places swap them under √−7 flip (σ also conjugates h, a local unit), so both signed full pole profiles are exactly opposed. Since u∉Q(ω), the Q-subspaces Q(ω) and uQ(ω) have trivial intersection. The rotated axes uω^j and vω^j within each of their 3-orbits are distinct unoriented axes. Between the u and v families, possible same/opposite axis would imply u/v a root of unity in Q(ω)∩Q(√−7)=Q, hence ±1, false. Thus the menus below have the stated distinct axes and all outside directions are outside the rational core span Q(ω), genuinely a flat.

**Rank-one half-core image despite actual nonintegrality.** E={u,v,ωu,ω²u}, in that order. Its quotient directions have genuine rational rank q=2 modulo F core (represent u and ωu independent). A coefficient row (a,b,c,d) projects into H exactly if a=b+d, c=d and b even: quotient component ((a−b−d)+(c−d)ω)u vanishes, original remaining term b h/2 belongs Z[ω] iff b even because h primitive mod2. Thus exact projected row basis (2,2,0,0),(1,0,1,1), binary rank k=1. W={u,ωu} genuinely independent mod H and full c rank. All true G elements lie in the actual direct sum H+Z(h/2) plus Zu+Zωu (the first part contained Qω, second its u-multiple), so

    H₂=H+Z(h/2).

Indeed double membership forces both u-quotient coefficients zero, and every element of the first part doubles into H. The half-core contains h/2 of valuation −1 at both chosen places, not integral. Its φ(2H₂) image is precisely F2 span of red_P(h), nonzero rank1. The rank-one theorem applies without needing H₂ integrality. This example has actual q=k+1, k=1, not the vacuous free-extension case.

**Rank-two ambient all-three-type obstruction, but ordinary selection works.** E={u,v,ωu,ωv,ω²u}, same F. Quotient has rational rank2. For coefficients (a,b,c,d,e), quotient vanishing gives a=b+e,c=d+e, residual (b h+d ωh)/2 in H. Since residues of h,ωh are binary independent, this requires b,d each even. Exact projected row basis (2,2,0,0,0),(0,0,2,2,0),(1,0,1,0,1), binary rank1. Thus q=k+1 again. H₂ now contains h/2 and ωh/2, and their doubles have independent residues; actually the rational-core part of G is H+Z(h/2)+Z(ωh/2)= (1/2)H (multiplication by h is invertible mod2), so all of 2-torsion core's types have their singleton actual direction in 2G. Ambient per-type criterion fails for all three. We do not claim every other M2 phase would fail or that D is non-sixcolorable.

Nevertheless choose P side where u has pole. Take W={u,ωv}, independent quotient (u and −ωu) with c span from first column. J={v,ωu,ω²u}. In J the u side contributes two leading residues while opposite side only the single v leading residue, hence R_−(J) rank1, and §4 proves ordinary six-colorability by intrinsic reserve correction. This exhibits a genuine rank-two all-three-type ambient obstruction for the chosen φ which does not imply failure of ordinary paired-residue extension. It also illustrates why simply proving φ(V) can be rank2 and every type ambient-bit-blocked is insufficient to conclude the remaining geometry inaccessible. Notice again the actual core triangle is three-band, so older scalar extension still works in this fixture; no stronger comparative optimality claim.

## 6. Scope and remaining rank-two branch

The main M2 theorem replaces a zero half-core image by rank≤1, or by the strictly more flexible per-type actual subgroup condition, and applies directly to the old one-spare critical situation irrespective of its pure/mixed binary branches. For the F4 local mechanism, nonintegrality alone no longer constitutes a meaningful obstruction: a candidate full half-core rank2 requires two independent maximal-depth residues, plus each individual type must be ambient-bit blocked. The paired-residue theorem gives more ordinary-six-color cases when reserve removal narrows one side, and necessary maximal-depth support restrictions on an actual non-six-colorable menu. It works also in non-CM stable number fields with the indicated actual residue situation, not assuming all unit directions are roots of unity.

We have not proved that every 2-torsion M2 core is of the residue family or that every M2 core has a two-torsion certificate. We have not excluded rank-two cases with all three types self-odd in ambient and on every eligible outside complement, nor larger outside pole depths where a scaled residue map ceases to exist. The old minimum nonROOT phase feasibility context must remain distinct: only §2/ambient case of §4 yields fixed M2 and contradiction there; ordinary §3/J case is useful for actual non-sixcolorability without necessarily contradicting nonROOT. The previous one-spare central/parity addendum and the audited M2 parity-safe formula plus exact actual projected row rank conditions are the cited dependencies. No general density-four or plane theorem. Both independent reviews passed.
