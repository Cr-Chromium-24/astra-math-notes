# A relative-cap clearance cut, and reciprocal entry at every unequal three-shared four–four edge

Work in the proper dense-open six-hue sample with no genuine relays selected in [relay-free high entry](relay-free-high-entry.md), with its rank preparation and available shadow-anchored actions. For the five-site central-only tests use the same [strong core-clearing](short-relay-unit-blocks.md) version. All overlap and chart conclusions are pointwise in this selected sample. No (T3), (R4), or asserted activity at an arbitrary four-site is needed.

**Relative-cap lemma.** Let \(C,P\) be unit neighbors, \(P\) of order four or five. Suppose \(d\in S(P)\setminus S(C)\) passes through \(P\) along \(\Gamma_C\), and a shared label \(i\) belongs to the same unit-gap block at \(C,P\). Then a named-link-preserving, relay-free rank move at \(P\) is available. In particular this passage is impossible at termination. Compared with the earlier [one-private entry lemma](relay-overlap-four-reciprocal.md), the four-end need not have an active pair: only the bad cut locus **inside the cap** is relevant for genuine new label gains.

## 1. No \(d\) witnesses throughout the interior cap

The \(d\)-through arc at \(P\) and the absence of \(d\) at \(C\) imply that the only possible \(d\)-witness at \(P\) is \(W=2P-C\). Therefore any closed \(d\)-witness for points sufficiently close to \(P\), if one exists, must be very close to \(W\). Moreover near \(W\), all \(d\)-points have radius at least two about \(C\): a point of radius slightly below two is strictly closer than one to its radial mate on the \(d\)-through arc near \(P\), and strictly farther than one from a second fixed point of the same connected arc (choose it distinct from \(P\)). This would strictly straddle against the connected arc. It follows by the reverse triangle inequality that the entire small open-side cap \(|z-C|<1\) near \(P\) has no old closed \(d\)-witness. On the dividing arc close to \(P\), there is no old genuine \(d\)-witness either, since the arc already carries closed \(d\).

Write \(m=|S(P)|\). The cap is used because the same-block source \(i\) near \(P\) is on its closed inside. Let
\[
 B_0=\Big(\bigcap_{h\in S(P)\setminus\{d\}}F_h\Big)
       \cap\overline B(C,1)\cap\overline B(P,\rho),
\]
where \(\rho\) is small enough to ensure the preceding witness and through assertions. This is the closed **gain** obstruction; we do not claim the intersection of the remaining three full supports at a four-site is totally disconnected everywhere near \(P\).

## 2. \(B_0\) is totally disconnected and gives the ordinary closed cut

For \(m=5\) the obstruction already lies in \(H_4\). For \(m=4\), set \(A=S(P)\setminus\{d\}\), a set of three labels. If a nondegenerate compact continuum \(K\subset B_0\) meets the strict inner cap, it contains a nondegenerate subcontinuum \(K'\) wholly in that strict cap. Indeed take a small closed ball about such a point lying in the strict cap; if it does not already contain all of \(K\), boundary bumping gives the nondegenerate component reaching its boundary. The compact union of the unit circles over \(K'\) avoids \(F_d\) by §1, hence a whole neighborhood of it does too. The [two-outside-hues obstruction](high-link-cuts.md), §1, applies to \(K'\) and its three common labels \(A\): among the remaining three palette labels only the two other than \(d\) are available around those circles. Contradiction. If \(K\) is entirely on the dividing arc, that arc carries \(d\) as well, so \(K\subset H_4\), impossible by total disconnectedness of \(H_4\).

Consequently \(B_0\cup (H_m\cap\overline B(P,\rho))\) is compact totally disconnected, by the same finite-union argument in [boundary cuts](high-link-cuts.md). Choose the standard small patch with boundary avoiding this union. Transfer the old open \(i\) inside the patch to \(d\), removing \(i\) on the closed cut. Every gain of closed \(d\) lies in the strict cap (the seam already carries it), so cannot have an old unit witness, and two gains cannot have a link by small diameter. The old \(H_m\) is absent on the cut. If a new \(H_m\) point appeared there, its gain of \(d\) would be at a point retaining all other center labels in the closed cap, namely in \(B_0\), which the cut avoids. The interior loses \(i\). This is the rank-\(m\) move with full closed-cut clearance. It is shadow-anchored: the entire small closed cap, including its dividing arc, avoids the old **genuine** \(d\) unit shadow, and its straight segments to \(P\) stay there; \(P\) itself is the old closed target. Thus the move belongs to the relay-preserving menu without assuming unrestricted direct-transfer terminality.

## 3. Directed consequences and their exact coverage

Suppose a unit edge \(C,P\) of orders four or five has **exactly one** private hue at \(P\) and some shared same-block label. Then there is cofinal exact pair entry \(C\to P\). Otherwise the sole private hue passes through on \(\Gamma_C\) by the central-only density lemma for order four or five, and the relative-cap lemma applies. The polarity rule still makes any entering pair one same-block hue and one different-block hue.

It follows that:

* **Unequal \(4\)–\(4\) sharing three:** by [the all-different-block lens obstruction](three-shared-relay-lens-obstruction.md), some shared hue has the same block. Both endpoints have exactly one private hue, so there is **reciprocal** directed exact-pair entry. No activation premise on the four-sites remains.
* **\(4\)–\(5\) sharing three with at least one same-block shared hue:** the four-end has one private hue; hence there is directed exact-pair entry **from the five-end to the four-end**, no need to assume that four-end active. The reverse direction is not asserted: the five-end has two private hues.
* The earlier [overlap-four reciprocal theorem](relay-overlap-four-reciprocal.md) already covers the unequal nonfull four-shared edges.

Thus among the unequal nonfull high edges obtained by the global entry theorem, the branches not already giving a directed cofinal entry are **four–four overlap two** and **four–five overlap three with all shared hues in different blocks**. In the latter [the lens argument](three-shared-relay-lens-obstruction.md) supplies one specified-palette robust complementary triple in the open lens, not an exclusion. Nor is the directed entry received in the other branches itself a contradiction.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
