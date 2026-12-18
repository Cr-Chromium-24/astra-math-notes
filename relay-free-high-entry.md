# Relay-free simultaneous preparation: the high-edge entry

Use [shadow-anchored preparation](relay-shadow-preparation.md), with the same rank convention and named-link preservation as in the original ordinary preparation and strong rank-three core preparation. Start with a proper dense-open six-hue sample having no genuine relay. In the resulting relay-free representative the transverse-witness triple rule holds, a high site exists, and the audited edgeless-locus argument can be used with its actual local hypotheses. The existing unequal-nonfull edge argument also works after replacing its singular use of the unrestricted direct-transfer prohibition by the shadow-cone test in §4 below. All conclusions are about the new representative, and nothing here asserts T3 or R4 nor retention of a specified edge.

## 1. Group clearance is shadow-anchored

In [prepared-triple-rule](prepared-triple-rule.md), the exceptional fill transfers an entire group \(A\) in the graph obtained on deleting hue \(h\). Its old closed \(A\)-union in the clearance ball has no old genuine \(h\) witness. For any old open point \(x\) transferred from \(A\), traverse the segment to the old center \(p\) inside the larger convex clearance ball. Stop at the first point carrying \(h\), which exists by closedness since \(p\) has \(h\). On the segment before that point, the closed support list lacks \(h\); by connectedness and the disjoint closed group alternatives its group must stay \(A\). The endpoint remains in the old closed \(A\)-union and already carries \(h\). Therefore the segment is a shadow-free path to an old target point. The rank, cut and no-new-named-link checks are those of the original group-clearance proof. This makes the whole group-clearance action available in the same relay-free preparation. Leaf clearance in that paper was already available by the supported-interface check. Thus its complete transverse-witness rule and active-pair persistence corollary hold.

In particular [terminal-high-site](terminal-high-site.md) applies: its sole added local hypothesis is the order-three part of this transverse-witness rule. It guarantees a high site in this *same* relay-free sample, without any additional rank selection or re-preparation.

## 2. The punctured-binary hull action is shadow-anchored

In [punctured-binary-hulls, §3](punctured-binary-hulls.md), every genuinely gained point in a filled maximal hull \(H(X)\) is assigned its old monochromatic outer boundary hue \(h(X)\). The whole hull misses the unit shadow of old genuine \(h(X)\): if any old genuine witness's unit circle meets it, the same circle also exits the small disk containing it (its diameter is two), and a connected arc on that circle must cross the hull's boundary, where its own old hue occurs. This contradicts genuine-to-closed exclusion. The hull is connected, and an old boundary point is a shadow anchor inside the same small working ball. This verifies the extra condition even for arbitrarily many distinct maximal hulls and varying assigned target colors. All [original hull checks](punctured-binary-hulls.md), including no new named link, are unchanged.

## 3. Applying the edgeless proof with explicit local inputs

For the seventeen-part [edgeless-locus](edgeless-high-locus.md) hand chain, use these inputs in place of blanket ordinary terminality:

* Its complementary poles, four-site and five-site arguments use high-label witnesses, active-label degree, and the transverse-witness triple rule and its corollary. The sectors and boundary comparisons in the cited equal-four and full-six sections are fixed-sample geometric arguments; the extra local input in [equal-four entry](equal-four-2-entry.md) is the already available active-label degree rule.
* Its graph and full-center fan/winding exclusions use the same data and the two-sector active-pair deletion rule, already shadow-anchored. In particular the apparent “two tangent transfers” at row 1749 are the geometric direction transfers in that manuscript, not another editing condition.
* Its actual nontrivial closed components at the isolated full site in the two-triangle fan use exactly the hull action in §2. This is the additional terminal action in the last two diagram rows.

These give “edgeless implies no high site” with the original local proof in one fixed relay-free sample. By §1 it has a high site, so it has a high unit edge. All local action types used here may be included in one ordinal preparation, rather than obtaining several incompatible representatives.

## 4. The sole unrestricted direct-transfer call in the nonfull reduction

The [nonfull-edge theorem](high-edges-need-different-nonfull-lists.md) invokes local conditions of [one-active-through-doubles](one-active-through-doubles.md) and [dual-four-six](dual-four-six.md). Their active degrees, exact-three, witnesses, supported-interface, two-sector and single/two-wedge conditions have already been obtained. The remaining arbitrary direct-transfer condition of the through-double overview is called **only** at [one-active-bb-9-finish, §5](one-active-bb-9-finish.md). At that actual call it is stronger than needed.

In that notation \(Y=0,X=e_0\), the target is the label called \(p\) there (rename it \(\ell\)); \(X\) carries \(\ell\), whose only closed unit witness at \(X\) is \(Y\). Near \(Y\) the old \(\ell\) support is exterior to the open disk about \(X\). Every limiting direction of the source \(k\) at \(X\) lies strictly between bearings \(30^\circ,90^\circ\). By compactness choose a closed, slightly larger cone of directions still strictly within the open right half-plane and admitting all sufficiently near source displacements. Let \(w-X\) be *any* nonzero sufficiently short displacement in this cone, not just an actual source point. A possible old target witness \(z\) of \(w\) must be near \(Y\), by the uniqueness at \(X\) and compactness. For a cone uniform over its directions, \((X-z)\cdot(w-X)>0\) when \(z\) is near \(Y\). But \(|X-z|\ge1\), so
\[
                  |w-z|^2=|X-z|^2+
                         2(X-z)\cdot(w-X)+|w-X|^2>1.
\]
Thus the **whole** punctured cone is free of old target witnesses; its apex \(X\) itself has no old genuine target witness by its closed target membership. Along the straight radius from a gained point to \(X\) we therefore have a shadow anchor. The same ordinary move and cut from the original proof are available because the active pair \(D\) omits the target \(\ell\). This supplies exactly the one direct-transfer contradiction used in the nonfull reduction, without asserting the arbitrary prohibition elsewhere.

The original nonfull proof can now be followed with this call replaced: its equal-five/five-six and equal-four local comparisons use witness/active data, its dual-full exclusion uses the two explicit interface/wedge prohibitions, its low-single, low-double and full-hexagon branches use the same stated inputs, and the through-double cases use §4 just at the terminal step. It follows that the constructed sample has an edge whose two high endpoint lists differ and neither is full. A reader can use the named weak preparation of §1–§3 without using this last additional package. No no-relay conclusion is transported backward from an arbitrary ordinary representative, and neither the high edge nor its chart has been prescribed in advance.

*AI-assisted research (GPT-6.2 Astra), independently checked; not peer reviewed. This is a scoped result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508).*
