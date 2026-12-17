# Four central labels force a pair unless some high edge shares four

Working mathematical manuscript. Hand proof; not peer reviewed.

Use one sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Thus six pairwise disjoint open hues have dense union in the Euclidean plane and each avoids unit distance. The list \(S(p)\) records memberships in their closed supports; \(\Gamma_p\) is the unit circle centered at \(p\). A site with at least four labels is high and a high edge joins two such sites at unit distance. A pair at \(p\) is active if both labels belong to its list and some nonempty open subarc of \(\Gamma_p\) has exactly this pair as its list throughout.

**Theorem.** If every high edge shares **at most three** labels, every four-site has an active pair. No incidence to a high edge is required of the original four-site.

This extends the four-site binary-circle argument of [active entry](two-shared-active-entry.md), not its exclusion of any other configuration. In particular a switch hexagon can no longer be assumed to have only four-label vertices. We work in the same terminal sample throughout.

## 1. Local tools and a binary circle

We use the elementary arguments of [contacts, §1](equal-four-1-contacts.md), [active entry, §1](two-shared-active-entry.md) and the [prepared triple rule](prepared-triple-rule.md), before any assumption on global high-edge overlaps. Here are the needed facts.

* A singleton list is not unit from its own closed hue. Distances to a connected set of one hue from a point of that same closed hue cannot strictly straddle one. In particular a hue through on an arc excludes any transverse unit witness at an interior point. An actual one-sided arm projecting strictly toward a unit neighbor confines that hue near the neighbor to the closed disk about the arm's base; a projection away gives the closed exterior.
* A robust edge \(ij\) at \(p\) means a nondegenerate compact common continuum in the two closed hues in every neighborhood. Robust graphs on lists are connected; absence of a robust edge persists locally. Active pairs are nonrobust and each activated label has robust degree at least two. At a site of order at least three a label with two nonparallel witnesses has robust degree at least two. Every list sufficiently near a site with an active pair and retaining that pair has at least four labels.
* About a four-site, on any open interval allowing only its central labels, exact active pairs occur on a dense open subset. In particular, without any activation the entire circle is covered by the two exterior labels.
* Two distinct transverse crossings of the unit circle about \(p\) with arcs covered by \(a,b\) preclude robustness of \(ab\) at \(p\). The covering arcs can lie on different circles. Indeed project any sufficiently close common continuum near \(p\) to the crossings of its points' unit circles with each arc. At either crossing the projection has to be constant: an intermediate value would strictly straddle against the continuum, by local strict monotonicity of fixed sign. The continuum would lie on two unit circles with distinct centers.

Assume all high edges share at most three labels. Suppose a four-site \(O=0\) with central labels \(a,b,c,d\) has its circle covered by \(h,g\). This includes the case of no activation. Write \(e_t\) for a unit vector in degrees. For the six slots \(e_{t+60j}\), \(j\) modulo six, generic parameters have locally constant lists by finite closedness. Adjacent slots then have disjoint lists by transversality, so exactly one of \(h,g\) holds at each slot, alternating. The two alternating assignments, defined by retention of the indicated labels, are closed conditions covering the parameter circle. Each has exclusive open intervals (a 60-degree shift interchanges the assignments), and their intersection has empty interior. A **switch** is a parameter in both, so all slots carry \(h,g\). At a right endpoint of an exclusive interval there is a switch with one assignment holding on a whole short interval immediately below it. We call this a lower arm at the switch. No assumption of an isolated switch is made.

## 2. The lists at any switch

Rotate so the switch has slots \(k_j=e_{60j}\). At each \(k_j\) the pair \(hg\) is nonrobust by projection to \(\Gamma_O\) at its two adjacent slots. A list \(hg\) is impossible by connectedness, and a triple containing it would be robust by its two adjacent witnesses. Every slot is therefore high. Put
\[
             M_j=S(k_j)\setminus\{h,g\}\subset\{a,b,c,d\}.
\]
The overlap assumption gives \(|M_j|=2\) or \(3\), and adjacent \(M\)'s intersect in at most one letter. Call these pair and triple positions respectively, referring only to \(M_j\).

At a pair position with \(M_i=ab\), the only possible activation is \(ab\). A mixed activation would give its \(h\) or \(g\) endpoint robust degree at most one, since \(hg\) is already nonrobust. An \(hg\) activation is impossible by translating its interval by \(-k_i\) to the \(h,g\)-covered \(\Gamma_O\), off the two parallel directions. At an adjacent slot on \(\Gamma_{k_i}\), the labels \(c,d\) must cover a neighborhood: otherwise an open gap of central labels would force \(ab\), even though the adjacent slot misses at least one of \(a,b\). Here and below, shrink near a point to exclude any labels absent there. Hence if the adjacent position is a pair it must have **both** \(c,d\), since a sole one through contradicts the transverse witness \(O\). If it is a triple it also has both by the overlap limit. Projecting at these two crossings of \(\Gamma_{k_i}\) with \(\Gamma_O\) shows \(cd\) nonrobust at \(O\).

Triple positions are not adjacent. Their flanking pair positions have **identical** sets. Otherwise write the middle triple as \(abc\) and the two pairs as \(ad,bd\): each must use \(d\) by overlap. The preceding paragraph makes \(bc,ac\) nonrobust at \(O\), leaving \(c\) with at most one robust neighbor. But \(c\) is witnessed by the middle slot and by the next slot beyond \(ad\), since that slot contains the complement \(bc\). These directions are 120 degrees apart, impossible.

Consequently with suitable indices and names, pair positions on even indices have \(ab\), those on odd indices \(cd\); at a triple position the indicated pair is present with one extra. This follows by going around the circle, passing either to the complementary pair at the next pair position or over one triple to an identical pair. Both \(ab,cd\) are nonrobust at \(O\). Indeed complements of occurring pairs have already been handled. If all pair positions have one parity, each of its three occurrences \(k_i\) has a neighborhood on \(\Gamma_{k_{i+1}}\) covered by that pair. Otherwise a gap would force an exact \(hg\) interval against \(k_{i+1}\), contrary to the local nonrobustness at \(k_i\). Two such distinct crossings suffice.

## 3. Forcing central arms

At a switch with a lower arm exchange \(h,g\) so that \(h\) holds on even slots just below the switch and \(g\) on odd ones. Call a pair position usable if it is inactive (no pair activates there), or at least one neighbor is a pair position. We claim that at every usable pair position \(i\), on \(\Gamma_{k_i}\) at \(O\) a single letter of the complementary pair is through on the side of small negative angular offsets. The letter may depend on \(i\).

Rotate, exchange parities and rename as needed to take \(i=0,\ M_0=ab\) and \(h\) lower at \(k_0\). Set
\[
  Z=k_0+e_{120+\delta},\qquad P=k_0+e_{180+\delta},\qquad
  Z'=k_0+e_{240+\delta}.
\]
These tend to \(k_1,O,k_5\). At all three \(c,d\) cover: near the neighboring slots by §2, and near \(O\) because an \(ab\)-only gap there would force an exact \(ab\) arc despite its nonrobustness at \(O\). Thus the two closed alternating assignments cover a short parameter interval, by generic transversality. If both hold then all three sites have \(cd\).

For all sufficiently small \(\delta<0\), **neither \(Z\) nor \(Z'\) has \(h\)**. At \(k_2\) the lower \(h\) arm points at 30 degrees, strictly toward \(k_1\), so near \(k_1\) this hue is inside the closed disk of \(k_2\). The displacement of \(Z\) for negative offset points initially at 30, outward from that disk. At \(k_4\) the lower \(h\) arm points at 150, strictly away from \(k_5\), so near \(k_5\) the hue is outside the open disk of \(k_4\). The negative displacement of \(Z'\) points initially at 150, into that disk.

If \(k_0\) is inactive, its entire circle is \(c,d\)-covered. Both assignments on the three slots would give a switch of this full binary circle. Indeed if just one full assignment held it would persist on a neighborhood, so a through-letter would conflict with the adjacent double. In this new switch \(P\) has list \(abcd\), since it is high and close to \(O\). Its pair relative to \(k_0\) is \(ab\), so both neighboring slots must contain \(hg\) by §2 applied at center \(k_0\). This contradicts the preceding paragraph.

Otherwise \(ab\) activates at \(k_0\), and one neighbor, say \(k_j\) with \(j=1\) or \(5\), has \(M_j=cd\). Translate the \(ab\) interval to \(\Gamma_{k_j}\) by \(k_j-k_0\) off parallel radii. Neither exterior letter \(a,b\) is available, so \(cd\) activates at \(k_j\) by §2. Any sufficiently near site carrying \(cd\) has at least four labels, but the corresponding one of \(Z,Z'\) admits only \(c,d,g\). Again the two assignments cannot both hold.

Connectedness of the short negative interval now gives the claim. If the switch is isolated we can also reflect the picture to obtain an actual arm on the opposite side at every usable position.

## 4. Active pair positions

If a pair position \(i\) has an activation, the switch is isolated. We also need a constraint when two such positions have the same parity. Again put \(i=0\), so \(ab\) activates. Choose an interior activation radius nonparallel to either direction from \(k_0\) to \(k_1,k_5\). In two short opposite open tangent sectors at \(k_0\), \(a,b\) are absent by strict straddling against two bracketing points of the arc. Each sector has just one of \(h,g\) throughout by local nonrobustness of \(hg\), connectedness of the robust graph and connectedness of the sector. The sectors use different labels by nonstraddling against \(k_1\).

Thus both at \(k_1\) and at \(k_5\), \(h,g\) lie on opposite closed radial sides relative to \(k_0\). This isolates the switch, since \(\Gamma_O\) is transverse there. In particular \(h,g\) have actual opposite arms at both neighbors on \(\Gamma_O\). Testing these arms back at \(k_0\) puts \(h,g\) on opposite closed sides of **both** circles about \(k_1,k_5\). Hence no punctured-near point at \(k_0\) has both. Nor can it have \(ab\), since that activation would require order four and hence both \(h,g\).

Now \(\Gamma_{k_1}\) near \(k_0\) is covered by \(a,b\) by the \(hg\) nonrobustness argument of §2. Thus its two punctured sides each have a fixed one of \(a,b\), necessarily different since \(O\) witnesses both transversely. These arms put \(a,b\) near \(O\) on opposite closed radial sides relative to \(k_0\).

If there are two activated pair positions of the same parity, the last conclusion with their two different circle centers precludes any nearby \(ab\) off \(O\) (rename for that parity). Thus §3's point \(P\) cannot carry \(cd\) on a simultaneous reversal, for **any** pair position of that parity: such a point would have two transverse witnesses \(Z,Z'\) of \(cd\) and locally nonrobust \(cd\), hence order at least four, forcing \(ab\). This proves the two-sided arm conclusion for that parity even at unusable positions; the three-slot cover did not require usability.

## 5. The antipodal strict inequality

Two distinct same-parity pair positions cannot both have the two-sided conclusion. Normalize these positions to \(0,2\). On their circles at \(O\) the negative-offset arms have directions \(90,210\), respectively, and use different letters of \(c,d\) by their strictly opposite projections toward \(k_1\). Name the letters \(c,d\) respectively. The opposite arm on \(\Gamma_{k_0}\) has direction 270 and must have \(d\) since \(k_1\) witnesses \(c\). But every nonzero point of this arm lies strictly farther than one from \(k_3=-k_0\), while the \(d\) arm at 210 points strictly toward \(k_3\). This contradicts nonstraddling against \(k_3\), which contains both letters. The strict exterior comparison uses the externally tangent circles, not a first-order sign on a perpendicular.

Therefore no isolated switch is possible. Indeed two activated pair positions of one parity were covered in §4. Otherwise there are two usable pair positions of one parity. With zero or one triple this is immediate. With two triples at distance two use the two positions on the opposite parity adjacent to the remaining pair of the triples' parity; with two opposite triples the four remaining positions all have a pair neighbor. With three triples, all remaining positions have the same parity and at most one is activated.

Thus, by §4, all pair positions at every switch are inactive. Choose now the right end of an exclusive interval as in §1. At least two pair positions have one parity. Normalize them to \(0,2\) as above. We have the negative-offset arms \(c:90,d:210\), even if the switch accumulates from above. There are right ends of exclusive intervals at arbitrarily small positive angles \(s\): between the original switch and a nearby later switch, the exclusive open sets are dense in union; take an interval component meeting that intervening open arc. Its right end cannot pass the later switch.

At such a nearby switch the two original pair slots still have the exact same lists by high order and closedness. The negative arm at \(O\) obtained from the rotated slot 0 has direction \(90+s\), with a letter in \(c,d\). It cannot have \(d\), since the old direction 210 projects strictly away from \(k_1\) while \(90+s\) projects toward it. It cannot have \(c\), since \(90+s\) points strictly toward \(k_3\) whereas the old 90 arm lies strictly outside its open unit disk off \(O\). This final contradiction excludes the binary circle and proves the theorem.
