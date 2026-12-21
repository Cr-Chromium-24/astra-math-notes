# Seven-site partial menu and terminal triangles in the both-leafless two-core branch

*AI-assisted research note; independently checked, not peer-reviewed.*

**Theorem.** Let G be a finite seven-vertex-critical marked planar unit-distance graph on distinct sites. Assume its degree-six graph has exactly two leafless low components C,D, and the induced high graph has exactly two induced six-vertex-critical cores. Take any selected sets U_W of non-cut vertices of odd blocks W in one component. Let X be the union of their partial high sites, where “partial for U_W” means marked-adjacent to some but not all of U_W. Then **|X|≤7**. Consequently, **every terminal block in either component is a triangle, and no two terminal triangles share their cut vertex**. The proof permits unmarked geometric unit pairs.

Dependencies: the audited same-two-physical-failed-triples lemma, the four-pin special-hub count and the whole-block comparison, the audited six-singletons theorem for two terminal triangle tips (at least seven total high pins; at most one common), the audited ten-rich bound, and the preceding separate proof in [the sole-cycle exclusion](two-high-cores-no-sole-odd.md). In particular, the last proof gives two multiblock components with at least two terminal odd blocks each, and any possible long terminal block must be a pentagon. The argument here is analytic.

## 1. |X|=8 cannot occur

The prior uniform union packing gives, for every opposing rich low's four-pin set B,

    X ⊆ B ∪ Hub(B) ∪ Exterior(B),

where the hub set has at most two sites outside B and at most two sites of X outside B and the hubs can be supplied by the two fixed physical failed comparison triples T₁,T₂. If equality |X|=8 holds, every member of B, both hubs, and two explicitly distinct exterior sites must belong to X. In particular for every opposing rich B both T_i supply a tested pair contained in B, and the respective T_i third sites lie outside B and are distinct.

If T₁,T₂ are disjoint, the two tested pairs are disjoint, so each opposing B is exactly their union and all opposing rich lows' pins together lie in T₁∪T₂, a fixed six-site pool. But take the two non-cut tips u,v of a terminal triangle in that component (it has one by the preceding proof). Both have four high pins and their cut low already uses one of the two possible geometric common unit neighbors, so their pins require at least seven distinct high sites. This is a contradiction.

If T₁,T₂ share two sites, distinct exterior sites force each B to use both common sites. Indeed, using exactly one common site and the two exclusive sites makes the other common site the exterior site for both triples, and using no common site cannot provide two sites of either triple. Only two low centers can be unit from the same fixed pair, whereas the opposing multiblock component has at least four rich lows. Distinct physical triples cannot share all three sites.

It remains to consider T₁∩T₂={s}. Distinct exterior sites force every opposing B to contain s: if s were absent, each tested pair would be the two non-s sites of that triple and s would be the exterior pin for both. Consequently **every rich low in the opposing component has marked high neighbor s**.

Now choose, in the opposing component, U_W to be the set of ALL non-cut low sites of each of its terminal blocks W, and let Y be the union of the resulting partial high pins. All selected low sites are rich and lie on the unit circle about s. A different high site can geometrically see at most two of them (intersection of two distinct unit circles). Such a high site is therefore always partial for any terminal block in which it occurs with at least four selected lows. If there are two selected lows, they are the tips of a terminal triangle; then s and the cut low already occupy their two common unit neighbors, so any different high is again partial if attached to either. Thus Y contains all three other high pins of every selected low, and s does not belong to Y because its marked attachment is universal for every selected set.

Write k for the number of selected terminal non-cut lows in this component. It is even and at least four, since each terminal odd cycle contributes its length minus one and there are at least two terminal blocks. If k≥6, the 3k incidences since s is ignored, with at most two per pin, require |Y|≥9, already contrary to the uniform eight-site bound. Otherwise k=4, from two terminal triangles. There are 12 incidences on Y. A pin in Y can meet two tips only when they are from different triangles; for each of the four cross pairs there can be at most one such high, since s is already one common unit neighbor. Thus at most four duplicate incidences, giving |Y|≥8, and equality follows. Apply the same saturation statement in reverse: all original-side rich rings B′ contain s, since the same two physical triples meet only at s and both exterior sites are distinct. But saturation for Y also forces all B′ pins to lie in Y, while s∉Y. This final contradiction proves the seven-site theorem for arbitrary X.

## 2. No terminal pentagon, and no two terminal triangles at the same cut

For a terminal pentagon, take its four consecutive non-cut lows as U and call the remaining cut low e. A universal pin q for U would put its four distinct lows on the unit circle about q, along three consecutive hexagonal unit steps. Distinctness forbids any immediate reversal, so the path endpoints would be antipodal. Their only common geometric unit neighbor would then be q. But both endpoints are unit adjacent to e in the cycle, and e is a low distinct from q, impossible. Thus the partial set contains every high pin of U. These are 16 incidences on at most seven sites, so the sum of common-high pair incidences is at least 2·16−3·7=11, using binom(d,2)≥2d−3 for integer d. On the other hand, among six pairs of U, three already have a common low apex (the two skip-one pairs through the intervening non-cut low, and the endpoint pair through e). The sum is therefore at most 2·6−3=9, contradiction. The independent prior ten-rich argument eliminated all other long terminal lengths, so all terminal blocks are triangles.

Suppose two terminal triangles in the same component shared a cut low e. Take their two sets of non-cut tips and let X₁,X₂ be the respective partial sets. Both have size six by the audited triangle menu. A point of X₁∩X₂ selects exactly one attached tip on each shore. There are four such cross pairs, each already having the common geometric low neighbor e, so at most one high can belong to each pair. Thus |X₁∩X₂|≤4 and |X₁∪X₂|≥8, contrary to §1.

## 3. Explicit low skeleton residual (optional combinatorial corollary)

Each component has at least two terminal triangles, each supplying two distinct rich tips. With at most ten rich total, the two counts of terminal blocks are 2+2 or 2+3.

- If a component has two terminal triangles, it is a block-cut path. Its two terminal cut vertices are distinct, so the path between them has at least one internal block. Every internal block has exactly two cut vertices. An odd block of length ≥5 then contributes ≥3 non-cut rich lows, beyond the total surplus of at most two. Thus all internal blocks are bridges or triangles. Each internal triangle and each internal junction between two bridges uses one surplus rich low.
- In the 2+3 branch there is no rich surplus at all, so the two-terminal side is exactly two terminal triangles linked by a single bridge. On the three-terminal side the block-cut tree has exactly one branching node of degree three. If that is a block, it is a central triangle (any longer odd cycle would have additional rich non-cut lows) with three cut vertices; each arm from its cut to its terminal triangle's cut is of zero or one bridge, since any internal triangle or two consecutive bridges would use surplus. If the branching node is a cut, each arm is likewise zero or one bridge, with at most one zero arm by disjointness of terminal cuts. These descriptions do not claim geometric realizability or eliminate all such configurations.

No assertion about ordinary whole-plane six-colorability follows.

See also [the eighteen-site bound](two-high-cores-leafless-eighteen.md), [the terminal-block comparisons](three-high-cores-terminal-blocks.md), and [the robust overlap bound](three-high-cores-singleton.md).
