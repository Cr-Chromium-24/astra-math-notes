# A five-site on a high triangle forces a four-site emitter

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one fixed sample terminal for [ordinary preparation, §2](nonfull-edge-preparation.md). The six disjoint open hues have dense union in the Euclidean plane and each avoids unit distance. The list \(S(p)\) records the closed supports containing \(p\). Its size is the order; high means order at least four. A high edge joins high sites at unit distance.

At a center \(C\), a pair of its own labels is active if an open interval of its unit circle \(\Gamma_C\) has exactly that list throughout. Entry \(C\to X\) means such intervals occur arbitrarily close to a unit neighbor \(X\). In particular, an activated pair need not give entry to a specified neighbor.

**Theorem.** Assume every high edge shares at most three labels. If some unit equilateral triangle of high sites has an order-five vertex, then **some high edge sharing three labels has entry from an order-four endpoint**.

The resulting edge need not be a side of the initiating triangle. No absence of entry on two-shared edges is assumed, and there is no restriction on emission from five-sites. In particular no sample or vertex is transported through a later preparation.

## Proof map

Assume (T3), the stated overlap bound, and (R4), the absence of the asserted entry. The accompanying proofs all use this same sample. The [four-site activation theorem](three-shared-active-entry.md), [local hexagon test](three-shared-local-hexagon.md), [dual sides](three-shared-dual-sides.md), [one-way saturation](three-shared-dual-saturation.md) and [two-cover projections](three-shared-split-projection.md) are available under these or weaker hypotheses.

1. **Names and mixed cases.** Let \(Y\) have order five. Its two neighbors \(C,X\) on the triangle must have order four, by counting. They cannot share three by the opening argument of [the sign lemma](three-shared-five-sign.md): each private letter would pass through its own end on the other's circle, excluding that letter from \(Y\). After naming and an isometry take
   \[
      Y=0,\quad C=e_0,\quad X=e_{60},\qquad
      S(Y)=icdhg,\quad S(C)=ijcd,\quad S(X)=ijhg
   \]
   in degrees. Four-site activations form a nonempty matching. A mixed end, with a pair joining a shared and a private label, is impossible by the [two-mixed proof map](three-shared-five-mixed-neighbors.md) and the [one-mixed exclusion](three-shared-five-pure-mixed.md). Thus both ends activate only group pairs.
2. **The opposite site \(D=C+X\).** It cannot have order five by the [shared–shared](three-shared-five-both-tips.md) and [private](three-shared-five-private-tip.md) tests, nor order four by the [opposite-corner proof](three-shared-five-four-tip.md). At low \(D\), the [low-tip proof](three-shared-five-low-dual.md) allows interchanging the ends and reflecting so that \(D\) carries \(cd\), with at most one of \(h,g\) in addition. The sole activations are \(cd\) at \(C\), \(ij\) at \(X\); exact \(cd\) intervals approach \(D\) on \(\Gamma_C\).
3. **The opposite rays.** Put \(E=e_{300}, F=e_{120}\). [Synchronization](three-shared-five-single-tips.md) gives, after naming, \(S(F)=ijc\) and simultaneous exact lists \(Y+u:hg,\ C+u:cd,\ X+u:ij\) on intervals of directions \(u\) approaching both \(X,E\). The [synchronized boundary](three-shared-five-single-boundary.md), [tangent restriction](three-shared-five-single-tangent.md) and [missing-letter test](three-shared-five-single-missing.md) give \(S(E)=jhg\) or \(ijhg\). By the [graph restriction](three-shared-five-single-graph.md) the five-site activates \(ic,hg\) and at most one additional pair joining them.
4. **Return to the covered circle.** The [opposite-site test](three-shared-five-single-opposite.md) forces a further high site \(B=-C\), of list \(jcdh\) or \(jchg\). It gives two explicit generic states near the six reference directions. In the high-\(E\) case, simultaneous restrictions in the reflected frame pin at most one endpoint of a gap in the cover on \(\Gamma_C\), and the [half-cover argument](three-shared-five-single-half.md) excludes that case. In the low-\(E\) case, [two projections and a tangent comparison](three-shared-five-single-close.md) handle all possible accumulation of those endpoints and finish the contradiction.

Only the local two-shared comparisons proved in the indicated parts are needed. The proof does not invoke a result conditioned on *all* high edges sharing two, or forbid entry from a five-site to a four-site. It does not by itself give the stated entry when no high triangle has a five-site.
