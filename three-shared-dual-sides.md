# The two radial sides at a three-shared dual edge

Working mathematical manuscript. Hand proof, not peer reviewed.

Fix one sample of six disjoint open hues in the plane, dense in union and each avoiding unit distance, terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). Lists \(S(X)\) are by closed support; \(\Gamma_X\) denotes the unit circle about \(X\). A pair of labels at a center is active there if it occurs as the exact list throughout a relatively open interval on its circle. A four-site with two active pairs is dual. A site of order at least four is high.

Let \(X\) be dual and \(O\) a high unit neighbor sharing just three labels with \(X\). **No other edge is restricted.** Name the letters so that
\[
             S(X)=ijkq,\qquad S(X)\cap S(O)=ijk,
             \qquad X\text{ activates }ij,kq .
\]
Use \(O=0,\ X=e_0\), with \(e_t\) the unit vector of bearing \(t\) degrees.

**Theorem.** After reflection and possibly interchanging \(i,j\), on \(\Gamma_O\) near \(X\) the increasing side is exactly \(ik\), and \(q\) holds throughout the decreasing side. Near \(O\) the full closed support of \(i\) is confined to one closed radial side of \(\Gamma_X\), and both \(j,k\) to the other. No private letter of \(O\) (a label at \(O\) missing at \(X\)) can hold throughout a relative neighborhood of \(O\) on \(\Gamma_X\). Consequently:

* If \(O\) has order four, there is **reciprocal entry**. That is, on \(\Gamma_X\) arbitrarily near \(O\) there are exact \(ij\) intervals, as well as the \(ik\) arm in the other direction.
* If \(O\) has order five with private letters \(d,e\), either there is reciprocal entry as above, or \(d,e\) cover on \(\Gamma_X\) near \(O\) and **each** has relatively open intervals there arbitrarily close to \(O\), missing the other. Coverage uses at least one indicated letter at every point and does not preclude extras.

## 1. The actual incoming arm

Use the [local properties of a dual center, §1](two-shared-dual-entry.md), before any bound on shared labels. Relative to an interior activation radius at \(X\), all limiting directions of the two respective closed supports have opposite strict projection signs. Each punctured-near list at \(X\) has at most one member of each active pair. The two short opposite open tangent sectors perpendicular to an interior activation radius carry just the two respective members of the other pair, one in each sector.

Take interior activation radii nonparallel to \(OX\). Thus along each short punctured side of \(\Gamma_O\) at \(X\) at most one fixed member of each pair is possible, with opposite options on the two sides. On the side disallowing \(q\), a singleton is impossible against \(O\), forcing exactly the two remaining options. Rename and reflect to get \(ik\) on the increasing side. A singleton \(j\) would likewise be impossible on the other side, so \(q\) holds there. This strengthens the [incoming entry test](three-shared-dual-overlap.md) to an actual arm.

## 2. Opposite radial sides and order

Write \(J\) for positive quarter-turn. Choose interior radii of \(ij,kq\) activation at \(X\) nonparallel to the horizontal and to one another, and represent their axes by \(e_m,e_n\) with \(0<m,n<180\), respectively. The signs at projected secants are taken with these lifted vectors even if an activation radius is antipodal to its lift. By §1 both \(i,k\) have the upward tangent as a limiting direction, so \(i\) is positive on \(e_m\) and \(k\) on \(e_n\).

The two tangent sectors perpendicular to \(e_n\) therefore place \(i\) in direction \(\operatorname{sgn}(m-n)Je_n\), and \(j\) in the opposite direction: indeed \(e_m\cdot Je_n=\sin(m-n)\). Likewise \(k\) has the sector in direction \(\operatorname{sgn}(n-m)Je_m\). Thus on \(O-X=-e_0\) the projections are strictly opposite for \(i\) versus \(j,k\). These sectors supply connected arms through \(X\). A strict approach toward \(O\) confines that letter near \(O\) to the closed disk about \(X\), one strictly away confines it to the closed exterior, by [nonstraddling](equal-four-1-contacts.md). This proves the asserted radial split, and at least one shared letter has an arm through \(X\) entering the open unit disk of \(O\).

In particular **all** such lifted \(m\)'s are larger than **all** such \(n\)'s, or all are smaller. Otherwise one of these same components would have strict comparisons of both signs against \(O\). Equality of two lifted interior bearings is impossible too, by perturbing them. The ordering is on the open projective chart, not a restriction on equality at its ends.

## 3. A private passage would permit an ordinary move

Suppose a private \(d\) of \(O\) passes through \(O\) on \(\Gamma_X\). This makes \(2O-X\) its only possible unit witness at \(O\), since \(d\) is absent at \(X\) and every other position is transverse. The target \(d\) is cuttable at \(O\) in the sense of [boundary cuts](high-link-cuts.md). This holds for order five; at order four take any active pair at \(O\) omitting \(d\), here \(ik\). It precludes a nearby common continuum in the three remaining labels.

For all sufficiently near \(p\) in the closed disk of \(X\), a closed \(d\) witness \(w\), if any, must be near \(2O-X\) by compactness. Then \(|w-X|\le2\); strict inequality gives transverse crossings of \(\Gamma_w\) with the through-arc on \(\Gamma_X\), impossible. In the equality case \(p\) itself is on that arc.

Take the shared label with an inward arm at \(X\) from §2. Its closed support near \(O\) is confined to the closed disk of \(X\). Transfer its old open points inside a small ordinary patch about \(O\) to \(d\), removing its open set on the closed patch. Every actual gain of the closed target is in the old closed source and hence has no old closed target witness, by the preceding paragraph. The patch diameter is less than one. The boundary can be chosen nowhere dense, missing the common locus of all other center labels by cuttability; thus at the boundary the possible gain of \(d\) cannot restore the full center order. Inside, the source disappears. This is a forbidden rank move as in [ordinary preparation, §4](nonfull-edge-preparation.md), proving the nonpassage assertion.

Finally, if \(X\) has no exact \(ij\) intervals approaching \(O\), the [central-only arc test](three-shared-active-entry.md) gives exterior coverage on \(\Gamma_X\) near \(O\), since \(q\) is absent there. With one private letter this is impossible. With two, the failure of either to pass gives open intervals of the other as claimed.