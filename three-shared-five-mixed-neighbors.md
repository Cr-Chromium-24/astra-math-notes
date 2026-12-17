# A triangle with two mixed neighbors of a five-site forces a four-site emitter

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one fixed [ordinary terminal sample, §2](nonfull-edge-preparation.md). The six open hues have dense union in the plane and each avoids unit distance. Lists consist of labels present in their closed supports. A high site has at least four labels; a high edge joins high sites at unit distance. At a center \(V\) a pair of its own labels is active if it is the exact list throughout some open interval on its unit circle. There is entry \(V\to W\) if such intervals occur arbitrarily near its unit neighbor \(W\).

**Theorem.** Suppose all high edges share at most three labels. Let a five-site \(Y\) have adjacent four-site neighbors \(C,X\) sharing two labels with one another. Suppose each of \(C,X\) has an active pair with one label shared by \(C,X\) and one private. Then **some three-shared high edge has entry from a four-site end**.

The resulting edge need not lie on the given triangle. We make no restriction on emission from five-sites or on two-shared edges. This is not an assertion that every high component contains such a triangle.

## Proof and index

Assume (T3), the stated overlap bound, and (R4), the negation of the required entry. At a four-site the active pairs form a matching by robust degree, so at each of \(C,X\) there is one mixed pair or two mixed pairs. Work in degrees with \(Y=0,\ C=e_0,\ X=e_{60}\).

1. **Two dual ends.** [Common sign](three-shared-five-sign.md), [second ring](three-shared-five-second-ring.md), [positive sign](three-shared-five-positive.md), [exterior double](three-shared-five-double.md) and [the dual–dual conclusion](three-shared-five-dual-mixed.md) give a contradiction.
2. **Just one dual end.** [One-dual sign](three-shared-five-one-sign.md), [projected switch](three-shared-five-one-switch.md) and [dual flank](three-shared-five-dual-flank.md) precede [the one-dual conclusion](three-shared-five-one-dual.md). That last part interchanges the two four-site names; the single end is then \(C\). It distinguishes a strict approach from an actual arm.
3. **Both single.** [The switch rule](three-shared-five-single-switch.md) and [the split-cover test](three-shared-five-single-sign.md) exclude simultaneous simple splits. [The two-switch rows](three-shared-five-single-rows.md) give, up to reflection, an accumulating sequence of actual changes in the two-letter cover on \(\Gamma_X\) near \(Y\). No individual change need be isolated. [The switch elimination](three-shared-five-single-end.md) handles all three possibilities for the other cover there, giving the last contradiction.

One-dual and both-single reductions reuse only the portions of the earlier calculations whose arm inputs are re-established there. The local single-private rule in the switch elimination §1 needs only (T3),(R4) and the indicated two-site activations. No general classification of two-shared high edges under a stricter overlap assumption is invoked.