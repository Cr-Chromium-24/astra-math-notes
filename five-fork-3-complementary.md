# The complementary-primary obstruction at a five-site fork

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the jointly terminal sample of [the three-edge theorem](five-fork-2-triples.md). The order of a point is its number of closed labels, high means order at least four, low means at most three. A pair of labels is active at a center when it is the exact list on some open arc of its unit circle. Consider unit neighbors Y,X with different five-lists. Assume the high component containing them has no edge of orders four and five, and neither private letter passes: the label at just one of Y,X does not occupy a whole open arc through that end on the circle of the other. All statements concern this sample.

**Theorem.** Suppose the active graph at Y consists of a two-edge path and a separate edge (exactly these three edges). The two common unit neighbors of Y,X cannot be low with complementary lists. No active graph is prescribed at X.

## 1. The forced labels

Suppose these common neighbors, called primaries, are low and complementary. By [the primary table, §2](neither-five-1-primaries.md) their lists have size three. A primary with both private letters would leave the other with neither, impossible. Thus each has just one. Put Y=0 and in degree notation X=e₀, with e_t the unit vector of bearing t. Reflect if needed, and name the letters so the data are
                 
                 Y:12345,    X:1345k,    U=e₆₀:k45,    V=e₃₀₀:213.

Indeed the primary containing Y's private letter 2 gives both activations 12,23 at Y, and the other gives 45. The primary lists are robust triples by the same table. Generic positions have locally constant lists; for every finite set of angular translates they may be taken simultaneously, densely in every open interval. Generic neighbors 60° apart have disjoint lists by transversality of the chord to both arcs. A sender at Y contains k. By [the three-edge theorem](five-fork-2-triples.md) every generic nonsender is an exact pair 12,23 or 45.

Near V on Γ_Y all generic positions carry 2, since they cannot send and 13 is not active. Thus 2 passes through V on Γ_Y. There are exact 45 arcs arbitrarily close to U and also to X on Γ_Y: at U by the primary table, at X by nonpassage of k and absence of 2 there.

## 2. The open sixty-degree span

Use [the sector and projection results](five-fork-1-projection.md), with full directions using the entire closed support at Y, true directions using the component through Y, and Iᵢ the shortest closed arc containing all full directions of i. In particular each arc has length below 180°. On the interior radii n of the exact 45 arcs, all full directions of 4 and of 5 have strictly opposite projection signs. A genuine 2 sector occupies one tangent direction ±Jn, where J is positive quarter-turn, by [active-pair deletion](active-pair-deletion.md). The choice is consistent at the radii close to X and U. Indeed all full directions of 2 have one fixed strict sign toward V by its through-arc and [Part 1, §2](five-fork-1-projection.md); the projections of Je_t on V are strictly negative throughout and near 0°≤t≤60°. Write ε for the common choice, so εJn is in I₂.

The signs of 4,5 on these radii also agree from one end of the span to the other. Otherwise choose such radii n₀,n₁ close to X,U with reversed assignments. The two closed regions of directions with opposite weak signs on n₀,n₁ are the two short intervals bounded respectively by Jn₀,Jn₁ and by −Jn₀,−Jn₁. More explicitly the requirements ≥0,≤0 in that order give one interval, and ≤0,≥0 the other. Thus one of 4,5 has all its full directions between εJn₀ and εJn₁ on the short interval. That interval lies in I₂, contrary to the genuine sector of this letter just beyond an end of I₂ given in [Part 1, §3](five-fork-1-projection.md).

It follows that at each 0°<t<60° the two tangent directions to n=e_t miss 4,5. Indeed we can bracket t by the two 45 radii just used, and n is a positive linear combination of them. The direction εJn is interior to I₂, so it also misses 1,3. The opposite direction misses 2. By compactness of full direction sets, in small punctured sectors we have
                 
                 εJn : just 2,          −εJn : only 1,3.

Consequently W=−n cannot carry 2: the first sector gives true directions with both strict signs toward W. Nor can W be high. Otherwise, in the absence of order-four neighbors, W would retain both 1,3. On Γ_W approaching Y in the second sector both would be compulsory against W by the singleton test. This gives a common 13 arc through Y.

Such an arc is impossible: Γ_U is covered by 1,2,3 by [complementary coverage, §2](equal-four-1-contacts.md), hence near X by 1,3 alone among these. The circles Γ_U and Γ_Y cross transversely at X. For any point z near Y project to the intersection of Γ_z and Γ_U near X, as in the partial-pole argument there. The projection is constant on every sufficiently near common 13 continuum, since a strictly intermediate intersection on Γ_U would see distances strictly straddling one to that continuum, excluding 1,3 alike. In particular a common arc through Y must lie on Γ_X. This contradicts W≠X.

## 3. The last slot and the switch

The endpoint −U also lacks 2 because it is adjacent to V on Γ_Y, where 2 passes. If high, −U would likewise have list 1345k. On Γ_(−U) near V there would be exact 13 arcs arbitrarily close to V: intersect with unit circles about genuine 2 points tending to Y, using transversality at V. This excludes 2 on a short interval, while neither 1 nor 3 alone can face −U. But the same projection onto Γ_U near X works for centers z near V, since Γ_V and Γ_U cross transversely at X too. Shrinking common 13 subarcs approaching V would have to lie on circles centered arbitrarily close to X. Their unique center is −U, a contradiction. Thus −U is low.

On the arc W=−e_t for 0°<t≤60° the only generic options are sending or the pair 45. There can be no switch between them, including locally at −U. Indeed at such a switch the low list would be k45, a robust triple by [the low-switch argument, §3](equal-five-edges-1-rules.md), which uses only that local list, its two statuses and the center labels 4,5. Thus W and V would be complementary robust triples. The point V+W is a transverse intersection of their circles (W is not parallel to V). It cannot carry 2 because of the 2 passage at V on Γ_Y. Thus Γ_W near V+W is covered by 1,3 among V's labels and both occur there, by transversality to V. This is a second partial pole retaining 13 at V, in addition to X on Γ_U; they are distinct since W≠U. This contradicts [partial-pole uniqueness, §2](equal-four-1-contacts.md).

The two status closures therefore cannot meet on the indicated connected arc. Its generic status is constant and remains the same on a short interval beyond −U by closedness of the excluded supports at −U and the no-switch argument (2 is absent in a neighborhood there). Taking a sufficiently small positive generic t now gives the same status at −e_t and −e_(60°+t). These are adjacent positions: two senders share k, two nonsenders share 45. Both contradict disjointness. This proves the theorem.
