# Rank-one full-square residual: elimination of all deep 2-adic common self ideals

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This is a scoped theorem strengthening the earlier common-ideal and nonunit reductions. It uses the exact five-root square menus and their genuine core triangle + nine selectable paths. No assertion is made about the remaining shallow 2-adic or prime-to-2 ideal cases.

## 1. Statement and inputs

Use the rank-one angular group of all five half-self units x_i and nine cross angular units z_ij (edges of K5 minus the outsider edge). They are algebraic, and can be written x_i=ζ_i t^{m_i}, z_ij=η_ij t^{p_ij}, with roots of unity ζ_i,η_ij and common generator t. Actual full self rotation is u_i=x_i^2. The earlier chord identity, valid up to torsion signs if x_i are individually inverted or negated, is
    a_i=x_i-x_i^{-1};  a_i^2+a_j^2+a_i^2 a_j^2=a_i a_j(z_ij+z_ij^{-1}).
The common unit-place ideal theorem gives equality over all five roots of α=v(a_i)=v(u_i−1) whenever t is a unit at the given place (all root/cross units then local units).

Let v be any finite place above 2 where t is a local unit, write e=v(2)>0. **If α>e, this full-square radial configuration has a legitimate 3-colorable selector and hence cannot remain a non-six-colorable finite graph.** In particular for an algebraic-unit generator, every prime above 2 now has α<=e.

The exact selector geometry is supplied by radial-rank-eight-seven-full-square-five-roots.md, square-nine-paths-character-divisibility.md and verify-rank-eight-seven-square-nine-paths-triangle.js. The following argument in fact uses only a rank-one angular group and all actual cross types of K5 minus outsider edge, no extra rank hypothesis.

## 2. Abstract path criterion using equal 2-primary self valuations

Let the three full self free exponents A,B,C of a rooted path be nonzero with common integer s=v_2(A)=v_2(B)=v_2(C). Let D,E denote the doubled cross free exponents incident with the middle (twice the unsigned actual cross exponents). Put v_2(0)=infinity. Then the path admits a proper three-coloring whenever v_2(D),v_2(E) are both different from s.

Proof: on each orbit of the free+torsion angular group, define the phase character from the free exponent by k/2^(s+1) times that exponent, with k odd. This sends all self steps to 1/2. For a cross step c, the two angular shifts are ±c. The two corresponding phase differences can simultaneously be put into I=[1/3,2/3] by one ring shift whenever their circular distance ||χ(2c)||<=1/3. This holds because a closed arc of length 1/3 can contain two points at circular distance <=1/3, and translation moves that arc to I. For a path, choose two leaf shifts independently and use the three half-open phase intervals.

If a doubled cross exponent has v_2>=s+1, its phase is 0. If v_2<s, put j=s+1−v_2>=2. As k ranges through odd residues, its phase ranges uniformly through odd numerators modulo 2^j. For j=2, all such phases have distance <=1/3 from 0. For j=3, exactly ±1 mod8 (half of odd residues) work. For j>=4, strictly more than half work: writing q=2^j, the number of good odd residues is 2 times the number of positive odd integers <=q/3, at least q/3−1>q/4. Lift the conditions to a common modulus via equal-size fibers. The two conditions therefore intersect except possibly when both j=3 and their good sets are disjoint.

In that exceptional case, both doubled cross valuations equal s−2, so s>=2. Gauge each leaf's free-exponent coordinate by an actual cross shift, to give cross steps 0,D and 0,E from leaf to middle (sign convention can be chosen freely by using the opposite gauge). All gauged edges preserve cosets of 2^(s−2)Z in free-exponent coordinate. Divide within a coset by 2^(s−2) and reduce modulo 8. Self steps are all 4 mod8; doubled cross steps are odd. Scale all coordinates by the odd inverse of the first doubled shift so that D=1, and use leaf gauge sign to make E=3 if its residue is ±3; disjoint good sets occur precisely in this case. The following arrays indexed 0..7 are proper:
    left   A=[0,0,0,0,1,1,1,2]
    middle B=[1,1,1,1,2,0,2,0]
    right  C=[0,0,2,0,1,2,0,2].
Direct checking gives A_i != A_(i+4), B_i != B_(i+4), C_i != C_(i+4), A_i differs from both B_i and B_(i+1), C_i differs from both B_i and B_(i+3), all indices mod8. Pull back the quotient coloring. Torsion coordinates can be ignored throughout. This completes the criterion, including the exceptional mod8 case (credit to independent Construct lane).

Characters on the angular subgroup color all complete rings in a selected component by choosing a basepoint for each common coset of that subgroup in the circle. All unit rotations stay in their coset. This does not require a measurable coloring.

## 3. Exact local arithmetic when α>e

All u_i are principal local units with depth α>e. The local logarithm on this deep subgroup is an injective valuation-preserving additive homomorphism; this is the standard convergent logarithm/exponential pair at valuation >v(2). Extend it to all local units by powering into the deep group and dividing by that power; the extension vanishes on torsion. Write L=log(t). Since log(u_i)=2m_i L is nonzero of valuation α, every m_i is nonzero, L≠0, and all m_i have the same v_2=r. In particular all full selfs have identical v_2=r+1, and
    β=v(log(x_i))=α−e>0.
Independently invert each x_i as needed so the normalized odd integer m_i'=m_i/2^r is 1 modulo 4. This flips a_i sign where necessary, accommodated in any cross equation by replacing z_ij by −z_ij for a single sign flip; torsion signs do not change any free exponent or logarithm. Further independent pairwise sign choices x_i→−x_i are likewise allowed in that equation, fixing u_i.

For distinct roots i,j let k_ij=v_2(m_i'−m_j')>=2. This is finite: equality of m_i' and m_j' would imply log(u_i/u_j)=0, and their ratio lies in the injective deep local subgroup, so u_i=u_j and the two physical radii coincide. Here u_i may have been inverted, which still implies equal radii.

From log(u_i/u_j)=2(m_i−m_j)L and the deep logarithm isometry, 
    v(u_i/u_j−1)=α+k_ij e.
For w=x_i/x_j, w^2=u_i/u_j. The two quantities w−1,w+1 differ by 2 and their valuations sum to α+k_ij e>2e. Consequently one has valuation exactly e and the other α+(k_ij−1)e. Choose the sign of w (equivalently sign of x_i in the pair equation) so
    v(x_i/x_j−1)=α+(k_ij−1)e>α.
Then x_ix_j=(x_i/x_j)u_j satisfies v(x_ix_j−1)=α and hence v(1+1/(x_ix_j))=e: its numerator is 2+(x_ix_j−1) with unequal term valuations. The identity
    a_i−a_j=(x_i−x_j)(1+1/(x_ix_j))
therefore gives v(a_i−a_j)=α+k_ij e.

The exact chord equation becomes
    (z_ij−1)^2/z_ij = (a_i−a_j)^2/(a_i a_j)+a_i a_j.
The two right valuations are 2k_ij e and 2α. If k_ij e<α they are distinct, giving v(z_ij−1)=k_ij e>=2e>e; otherwise v(z_ij−1)>=α>e. Thus the signed z_ij is in the deep logarithm subgroup. If the first case occurs, its free exponent p_ij satisfies
    v_2(p_ij)−r=k_ij−β/e.
If the second case occurs, v(log z_ij)>=α>β, so v_2(p_ij)>r (including p_ij=0). In the first case the left side is an integer, forcing β/e integer. This derivation allows any torsion factors of t and the angular units.

It follows that unless K=β/e is an integer >=2, all cross exponents have v_2(p_ij)≠r. If K is an integer >=2, the only edges with equal valuations, called PRIMARY, satisfy exactly k_ij=K. All other cross edges have v_2(p_ij)≠r, equivalently their doubled cross valuation differs from the full self valuation r+1. In particular k_ij>K implies v_2(p_ij)>r.

## 4. Primary graph and a good selector

When K is integral, partition the five normalized odd integers m_i' by residues modulo 2^K, with a next-bit subclass for each residue modulo 2^(K+1). A primary pair lies in the same 2^K class but opposite next bits.

If there is an available rooted path whose two cross edges are nonprimary, Section 2 colors it. Suppose no such path exists. The three both-outsider paths force every core root to have a primary spoke to at least one outsider.

If the outsiders belong to distinct classes modulo 2^K, the three core roots split between those classes. Two belong to the same class associated with one outsider; both are opposite its next bit, so their mutual core edge is nonprimary. The other outsider, being in a different class, has nonprimary spokes to both. There is an available core-pair path with that other outsider at either prescribed orientation, carrying two nonprimary edges, contradiction.

If the outsiders belong to the same 2^K class but opposite next bits, every core root is in that class. Two cores have the same bit; their mutual edge is nonprimary and the outsider with this bit has two nonprimary spokes. Again the corresponding core-pair path works.

Only the case of both outsiders in the same 2^(K+1) class remains. All three cores must then lie in the opposite subclass of the same 2^K class. Their three core edges have k_ij>K, hence v_2(p_ij)>r. All six outsider spokes are primary, but the genuine core-triangle selector suffices.

For that triangle choose free-exponent phase χ=1/2^(r+2) (full-self valuation r+1). Every self phase is 1/2, and each unsigned cross phase is either 0 or 1/2 because v_2(p_ij)>r. Changing one ring phase offset by 1/2 toggles the cross phases of its two incident edges; thus the parity of the number of half-turn edges is the sole invariant. If even, offsets can make all three cross phases 0, after which adding three distinct offsets 0,1/3,2/3 to the three rings makes all cross phases proper. If odd, offsets can make all cross phases 1/2, already proper. All self phases unchanged. This works for both signs of each cross. Color the two isolated outsider self rings independently.

In all cases one genuine selector has a 3-coloring; other isolated pairs and cut pendants extend as in the prior geometric theorem. The parity-selector construction yields six colors, contradicting the supposed non-six-colorable marked graph. Therefore α>e is impossible in the rank-one residual.

## 5. Scope and replay

The short checker verify-rank-one-square-deep2.js independently verifies the mod8 arrays and exact primary graph patterns (all set partitions of five labels plus one bit per label). It also checks the triangle gauge on all eight cross sign patterns. The combinatorial proof in Section 4 is direct, not dependent on enumeration. In particular primary graphs are 109 distinct actual-edge patterns, of which just one lacks a nonprimary path: all six outsider spokes primary, all three core edges nonprimary because all cores occupy the same next-bit class. Every realization of this pattern has all core edges k>K.

This resolves every deep 2-adic unit-place branch of the rank-one full-square structure, including arbitrary algebraic torsion and arbitrarily large common α. The remaining places above 2 may have α<=e; the proof provides no exclusion of those or of generators whose common ideal is prime-to-2. This is not the full rank-eight theorem or the plane six-color problem.
