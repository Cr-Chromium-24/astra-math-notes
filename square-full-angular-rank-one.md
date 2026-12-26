# Full-square radial residual: all five self and all nine cross steps lie in angular rational rank one

*AI-assisted working manuscript, independently checked by two reviewers; not externally peer reviewed.*

Working combination, 26 December 2026. Use exact h8,d7 square residual five-root K5 minus outsider edge (radial-rank-eight-seven-full-square-five-roots.md), exact nine-path selector family (square-nine-paths-character-divisibility.md), self-rank-one reduction (full-square-self-rank-two-exclusion.md), and the new abstract infinite-cross pair theorem, all-infinite direction proof, and torsion-variation extension (infinite-cross-pair-odd-torsion-variation.md). This is a structural restriction for the remaining square family, not its complete exclusion.

Let the rank-one rational span W of all five self angular steps modulo torsion be nonzero. Some self steps may be torsion. Claim: if all nine selectable rooted three-ring paths fail three-colorability, then every doubled angular cross step among the nine actual coupled cross types (the K5-minus-outsider edge graph) has rational vector in W. Thus the actual finitely generated angular group of these five selfs and nine doubled crosses has rational rank exactly one. Its torsion subgroup is finite cyclic because it is a subgroup of R/Z; no assumption of torsion-free or cyclic group.

## 1. Paths with at least two infinite self roots

By preceding two-layer and torsion-variation lemmas, any selected rooted path whose three selfs all lie in W and at least two are infinite is 3-colorable if its full angular rational rank exceeds one: the all-infinite case follows from the previous path-direction proof, two parallel infinite with torsion middle/leaf from Lemma2 of infinite-cross-pair-odd-torsion-variation.md. Hence failure of one such path forces both of its cross vectors in W.

There must be at least two infinite self roots: four or more torsion roots contain a triple including outsider, selectable by the exact nine-path theorem. Any three actual torsion self roots on a selected path three-color by published all-torsion-self-three-paths.md (distinct positive radii, arbitrary cross angles). If precisely two infinite roots, the other three torsion roots must be exactly the core triple, which is the ONLY 3-subset not selected. Thus the two outsiders are infinite.

If at least three infinite roots, at most two torsion roots. Each actual cross edge with at least one infinite endpoint belongs to a selected path with at least two infinite selfs:
- For a core-core edge, its two original selectable paths use one outsider each. If both endpoints infinite, done. If only one infinite, at least one outsider infinite because at most two torsion overall and one already endpoint.
- For a core-outsider spoke edge, it belongs to one original core-pair+outsider path and one both-outsider path. The two possible third roots are distinct (other core and other outsider). If both endpoints infinite, done. If only one infinite, at most one of these distinct third roots torsion (at most two torsion overall and one already endpoint), so choose infinite third.
Such edges must all have cross vector in W by first paragraph.

If only two infinite roots (the outsiders), the three both-outsider paths centered at core roots each include both infinite leaves, so all six spoke crosses in W outright. The other three actual cross edges are torsion-core pairs.

## 2. Torsion-torsion cross edge

It remains only an actual cross edge between two torsion self roots. If precisely two infinite roots, all torsion are core, and every such core pair has a selected path with one infinite outsider as leaf. If at least three infinite roots, there are at most two torsion roots. For a torsion-core pair choose an infinite outsider in a selected original path. For a torsion-core/outsider spoke choose the both-outsider path centered at this torsion core, using other outsider (infinite) as other leaf. There is no actual outsider-outsider edge. In every case obtain a selected path with torsion middle and torsion first leaf, infinite other leaf. Denote doubled cross d between torsion roots, and e between middle and infinite leaf. The latter's rational vector already lies in W by §1.

Suppose d has rational vector outside W, so in particular d infinite. If e is infinite, quotient by <e>, removing infinite leaf. Both torsion self steps survive nonzero (infinite cyclic subgroup meets torsion trivially); the image of d remains infinite since its rational direction was outside W. Use abstract infinite-cross two-layer 3-coloring theorem on retained pair in quotient, lift and extend removed infinite leaf by two-lists. If e torsion instead, infinite leaf's self step in W is rationally independent of both retained torsion selfs, e, and d outside W. Delete this independent leaf self step, color the genuine two-ring torsion pair (prior two concentric circles theorem), give edgeless infinite leaf color against its at most two middle neighbors, then restore the independent self step by level-shift coloring. Either way selected path three-colors. Thus a failed path forces d vector also in W.

This proves every actual cross vector lies in W. (Actual single cross angles have same rational line as doubled steps, since multiplication by two is invertible on rational vector space.) All resulting angular units lie in a rank-one finitely generated subgroup of the unit circle, isomorphic to Z⊕finite cyclic T, with possible finite torsion offsets in each step. This is the precise arithmetic residual, not a claim that generator is a root of unity or that torsion offsets vanish.

This proof depends on the new abstract quotient/odd-torsion lemmas and exact path selectors. It has been independently checked by two reviewers. Remaining rank-one arithmetic/geometric cases may include algebraic unit generators, nonunit generators, and two to five infinite self roots. None is excluded solely by this structural statement.
