# The separate-edge private letter cannot have two low primaries

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [the setting of Part 5](five-fork-5-three-axes.md). Thus Y and X are unit neighbors of different five-lists with neither private passage, in one high component with no four–five edge, in the jointly terminal sample. The active graph at Y consists exactly of the hub edges pi,pj and the separate edge de.

**Claim.** If the private letter at Y is d, at least one of the common unit neighbors of Y and X is high.

Suppose both are low. Denote the private letter at X by k. By [Part 5](five-fork-5-three-axes.md) there is a double-private primary. It must have list dek by [the primary table](neither-five-1-primaries.md), since e is the only active mate of d. A single-private primary with d would activate two distinct edges at d, impossible. One with k alone would need an active pair of Y avoiding d, hence one of pi,pj, and at X would activate both edges from k to that pair. The double-private primary already activates ke at X, exceeding the active degree bound in this case. Thus both primary lists are dek.

Put Y=0 and X=e₀ in degree notation. With uᵣ=e_(60r+t) at small simultaneous generic offsets as in [Part 4](five-fork-4-repeated.md), write yᵣ=S(uᵣ) and xᵣ=S(X+uᵣ). Senders in the y row carry k and all other generic slots there are exact active pairs by [Part 2](five-fork-2-triples.md). The slots y₁,y₅ approach the two primaries and each has the two cofinal options of sending and de.

**Neither y₂ nor y₄ can be de.** Otherwise the corresponding x slot, which tends to a primary and misses de by column disjointness, is the singleton k against X.

Take generic samples arbitrarily close to zero on which y₁ sends. Its neighbor y₂ must therefore be a hub edge. The opposite y₅ cannot be de by the opposite union bound, so it sends. Thus y₄ is a hub edge too.

Consider the short closed direction arc I of p as in [Part 5 §1](five-fork-5-three-axes.md) and its image on the circle of unoriented lines (angles modulo 180°). This image is a proper closed interval. Perpendiculars to exact de slots lie inside it, whereas perpendiculars to exact hub-edge slots are strictly outside it. At each of the axes through the two primaries, exact de is cofinal. On the simultaneous samples just obtained, the slots opposite these two positions are both hub edges. Thus the two distinct limiting perpendiculars are both endpoints of the interval. Rotating both ends by the same sufficiently small nonzero angle puts one strictly inside the interval, not both outside. This contradicts the simultaneous samples and proves the claim.
