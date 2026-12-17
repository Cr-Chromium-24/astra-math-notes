# No simultaneous binary switch through six local arcs at a four-site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one ordinary terminal sample as in [four-site activation](three-shared-active-entry.md). Assume all high edges have at most three shared labels. Let \(O=0\) be any four-site, with central labels \(a,b,c,d\) and exterior labels \(h,g\). Write \(\Gamma_p\) for the unit circle centered at \(p\), \(S(p)\) for the closed-support list, and \(e_t\) for unit vectors in degrees.

**Theorem.** If a relative neighborhood of each of \(k_i=e_{60i}\) on \(\Gamma_O\) is covered by \(h,g\), then **each of the six sites carries just one of these two labels**, and they alternate. There may be additional central labels. The direction frame is arbitrary.

Only six short arcs are being tested; there is no condition on the rest of \(\Gamma_O\).

## 1. Localizing the switch lists

Generic small rotations of the test hexagon have exactly one alternating assignment by transversality, and the two closed assignments cover the rotation interval. If any one site at rotation zero has both letters, its adjacent sites must as well, since a sole exterior letter persists on an interval and is through against the first site. Thus a counterexample has both letters at all six slots.

We apply [four-site activation, §2](three-shared-active-entry.md) with the following localization. Nonrobustness of \(hg\) at each \(k_i\) uses only projection to the two adjacent local arcs. Thus again \(S(k_i)=M_i\cup\{h,g\}\), where \(M_i\) has size two or three and neighboring \(M\)'s intersect in at most one letter.

At a pair position \(M_i=ab\), a mixed activation is impossible as before. The pair \(hg\) may a priori activate elsewhere, but **cannot** occur on exact subarcs of \(\Gamma_{k_i}\) arbitrarily close to \(k_{i\pm1}\). Translation by \(-k_i\) takes such subarcs to \(\Gamma_O\) near \(k_{i\pm2}\), since \(k_{i\pm1}-k_i=k_{i\pm2}\). The displacement is transverse to the subarcs, so excludes both of the required exterior letters there. Consequently \(\Gamma_{k_i}\) near either adjacent slot is still \(c,d\)-covered: the alternative of a central-only gap has no possible exact pair.

All remaining arguments of the cited §2 now apply, since they use just these local covers. In particular, with suitable numbering and labels, even positions carry \(ab\), odd ones \(cd\), in addition to \(hg\); extra letters occur only at nonadjacent positions. Both \(ab,cd\) are nonrobust at \(O\). For each odd position \(k_j\), on the unit circle centered at **some** neighboring slot there is a \(c,d\) cover near \(k_j\). Indeed when \(M_j=cd\) either neighbor works by local nonrobustness of \(hg\) at \(k_j\); if there is an extra, both neighbors are pair positions with the just-proved cover. The analogous fact holds at even positions.

## 2. An activation at the center

By [four-site activation](three-shared-active-entry.md) there is an active pair at \(O\). It cannot join \(ab\) to \(cd\), since with \(ab,cd\) already nonrobust its endpoints would have robust degree at most one. Rename and rotate so that \(ab\) activates.

At \(O\) choose a radius interior to an exact \(ab\) interval, nonparallel to the six directions. Two short opposite open tangent sectors miss \(a,b\) by bracketing points on the interval, and are each monochromatic by local nonrobustness of \(cd\) and connectedness of the robust graph. They have opposite letters \(c,d\) by nonstraddling against an odd slot.

At every odd slot, therefore, \(c,d\) are confined to opposite closed radial sides of \(\Gamma_O\). The covering arc from §1 through that slot is transverse to \(\Gamma_O\), so carries \(c,d\) on its two opposite punctured sides. Testing those actual arms back against \(O\) confines \(c,d\) near \(O\) to opposite closed sides of the unit circle about the odd slot. Using two distinct odd slots, no punctured-near point at \(O\) can have both \(c,d\). In particular no nearby point off \(O\) is high, and none has \(ab\) either by its activation at \(O\).

Now at every pair position \(i\), \(\Gamma_{k_i}\) near \(O\) is covered by the complementary pair: otherwise \(M_i\) would occur as a common pair arc arbitrarily near \(O\), against its local nonrobustness. On the two punctured sides the complement labels are exclusive and locally constant, hence constant on each side. Two of the at least three pair positions have the same parity. Their arms give exactly the strict antipodal contradiction of [four-site activation, §5](three-shared-active-entry.md).

**Angular consequence.** On the circle of directions delete the closed union of the six rotations through multiples of 60 degrees of the closure of the exact active-pair subarcs at \(O\). At every remaining parameter the six exterior choices are unique and alternating, hence constant as a labeled assignment on each connected component of the remaining open set. Indeed near each of the six slots an exterior-free gap would supply an exact active-pair subarc. This consequence does not assert that the deleted set is small or that there are no boundary events.
