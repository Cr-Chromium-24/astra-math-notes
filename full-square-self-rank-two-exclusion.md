# Full-square shortest-seven residual has self angular rational rank exactly one

*AI-assisted working manuscript, independently checked by two reviewers; not externally peer reviewed.*

Frozen 26 December 2026. This is a further structural restriction on the remaining finite h=8,d=7 full-square branch, not an elimination of rank-one or the whole plane. It combines the newly proved abstract infinite-cross pair lemma, all-infinite direction argument, and the independently developed nine-path selector theorem.

## Dependencies and scope

Use prior exact residual full-square classification radial-rank-eight-seven-full-square-five-roots.md and checker: q=2, four outside columns, N=11, five distinct rooted positive radii; exact four class menus on K5 minus outsider pair. The five self angles are nonzero. Previous theorem excludes self rational rank≥3. New nine-path exact selector reduction square-nine-paths-character-divisibility.md and verify-rank-eight-seven-square-nine-paths.js supplies six core-pair/outsider paths with opposite cyclic orientations and three additional both-outsider paths centered at each core. These are genuine direct or single-radius-cut selectors and preserve all needed pendant extensions; if one rooted path 3-colors, original graph 6-colors. Use corrected full-angular-rank≥3 path theorem, corrected torsion-leaf independent-pair theorem, and new torsion-middle independent-leaves lemma in nine-path manuscript.

Also use the new abstract two-layer infinite-order doubled-cross three-color theorem abstract-two-ring-infinite-cross-three-color.md (valid on quotients, nonzero selfs), and our all-infinite direction-reduction theorem full-square-infinite-self-direction-reduction.md. The latter's purely combinatorial 51→14 equality-pattern check verify-full-square-infinite-self-direction-reduction.js was executed PASS; its human proof is independent of the enumeration.

## 1. Rank two, mixed torsion

If total self rational rank exactly two and one or more selves torsion (zero vector), there is a triple consisting of one torsion self and two rationally independent non-torsion selves, not entirely core. If chosen torsion root is outsider, choose any independent pair. If chosen torsion root is core and a chosen independent pair is not both other cores, we are done. If pair consists of both other cores, any nonzero outsider is independent of at least one of these two, providing an appropriate triple; if both outsiders torsion, choose one of them as torsion root with the independent pair. The nine-path theorem selects every 3-subset except all-core, so some such triple is available in a definite orientation. Torsion-leaf independent-pair theorem or torsion-middle independent-leaves theorem (according to orientation) supplies three colors. Hence rank-two obstruction cannot have any torsion self.

## 2. Rank two, all self steps infinite

Consider the three core vertices A₀,A₁,A₂ and outsiders X,Y. The six original core-pair plus outsider selectors can be cyclically oriented as middle A_i, core leaf A_(i+1), outsider X, and middle A_(i+1), core leaf A_i, outsider Y. If all selected paths fail, the all-infinite direction theorem yields:

- Outsider self directions coincide in a rational line W.
- Every doubled core cross lies in W modulo torsion (torsion allowed only when both of its core self endpoints also have direction W).

For completeness the path rules used there are: a path with self span rank2 can fail only when its cross rational rank2; if cross rank≤1, either noncollapsing, independent-self restoration, or the common quotient hue construction (both leaves non-torsion modulo cross group and middle uses complementary two colors) gives three colors. And for independent crosses, quotient by either one removes a leaf; if the two retained self steps survive nonzero, the retained cross has infinite order on the quotient, so the abstract two-layer theorem and infinite leaf list extension give three colors. Thus for a failed path, each cross's rational direction must match one of the two remaining self directions (middle and the nonremoved leaf). If three self directions all parallel, failure requires the entire angular group rank1 by the same quotient/cross-rank reasoning. The earlier direction manuscript proves outsider/core conclusions directly and by optional exact table.

Since total self rank is two and both outsiders lie in W, some core self B lies outside W. That core is middle of two original selected paths, one with each outsider, arising from the opposite cyclic orientations. In both paths the self span is rank2 (contains B and W). Failure requires cross rank2. Their core edge doubled cross steps lie in W or are torsion by the preceding direction restriction. Thus each is actually non-torsion in W and its accompanying outsider spoke cross direction is outside W. We conclude BOTH B→X and B→Y doubled spoke directions lie outside W.

The exact ninth-path family includes the rooted path with B middle and both outsiders as leaves. Its self span is rank2. If it fails three-colorability then its two cross directions must be independent. Applying quotient-transfer to each spoke shows each cross direction must equal either the middle self direction B or the remaining outsider's self line W. But both spoke directions are already outside W, forcing both parallel B. This contradicts their required rational independence. Thus one of the available paths three-colors, impossible for an obstruction. All-infinite self rank2 excluded.

## 3. Rank zero

Total self rank zero means all five actual root self angles have finite order in R/Z, hence rational angles. The established theorem all-torsion-self-three-paths.md (published in the research repo, independently checked) explicitly states: for three DISTINCT POSITIVE concentric circles each with rational self unit-chord angle in turns, retaining each self and the two leaf-middle cross types, the entire genuine path is properly three-colorable, without restrictions on either cross angle. The square residual's selected paths meet those exact hypotheses; all five selected root radii are distinct and positive, each supports actual unit self type. Choose any selected rooted path; other components are at most two-circle components, safely color and extend pendants if a cut. No assertion that the theorem applies to quotient non-Euclidean layers is needed. Hence rank zero also impossible.

The preceding exact square theorem rules out rank≥3. Together, rank0, rank2 and rank≥3 are excluded: any remaining full-square obstruction must have self angular rational rank EXACTLY ONE. This does not imply all self angles are torsion-free, that the self subgroup is cyclic (it may have finite torsion), or that all cross steps lie in that rank-one self span. Those questions remain.

No new claim on short-support or radial-rank families outside this exact residual. This result awaits independent audit of the new abstract pair theorem, all-infinite direction proof, and dependencies.
