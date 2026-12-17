# A pair must activate at every endpoint if all high edges share just two labels

Working mathematical manuscript. Hand proof, not peer reviewed.

Take a sample of six disjoint open subsets of the Euclidean plane, dense in union and each avoiding distance one. Write \(F_i\) for their closures, \(S(p)\) for the labels supported at p, and \(\Gamma_p\) for the unit circle about p. Call p high if it has at least four labels; a high edge joins two high sites at unit distance. An edge ab in the robust graph at p means that every neighborhood of p contains a nondegenerate compact connected set common to \(F_a,F_b\). The pair ab is active at p if both labels occur at p and some open subarc of \(\Gamma_p\) has constant exact list ab. An exterior label is a label not in the list at the center of the circle.

**Theorem.** Work in one sample terminal for the moves of [simultaneous preparation, §2](nonfull-edge-preparation.md). If every high edge has exactly two shared labels, then **each** endpoint of a high edge has an active pair. Equivalently, a high edge with a nonactivating endpoint forces the existence of a high edge with at least three shared labels in that sample.

The two-shared assumption automatically makes both endpoints four-label sites. The theorem does not prohibit a pattern in which all such sites have active pairs. No edge is transported between samples.

## 1. Local tools

We use [the elementary contact arguments](equal-four-1-contacts.md), the high-label witnesses and active degree rule from the preparation, and [the prepared triple rule](prepared-triple-rule.md). Here are the precise uses.

* No open point is unit from a point of its own closed hue (translate by the displacement of a genuine approximation). A singleton list has the same prohibition by density. Distances from a point of a closed hue to a connected set in that hue cannot strictly straddle one, by genuine approximation and connectedness. A through-arc in a hue, meaning that every list along it contains the hue, therefore excludes that hue at any transverse unit neighbor of an interior point. The robust graph on a list is connected. A robust edge is incompatible with an active pair in the same two letters, and absence of a robust edge persists locally.
* Every label of a high site has a witness, i.e. a point of its closed hue on the unit circle of the site. Each active label has at least two robust neighbors. A triple with a label having two witnesses in nonparallel directions has all three robust edges. Every exact triple has its circle covered by the complementary three labels: otherwise a constant-list subarc exists in the three central labels by finite closedness. A singleton fails, a pair gives nonparallel witnesses and hence the forbidden robust edge, and an arc carrying all three excludes all of them in a short transverse sector at the center.
* Thus about a four-site, on any open interval admitting only central labels, exact central pairs occur on a dense open subset. Indeed the all-four arc and a singleton are impossible as before. An exact triple arc would force the fourth label through the center on the circle of every point of that arc, by complementary coverage near the center. This conflicts with a fixed witness for the fourth label by choosing a point off its diameter. In particular a four-site lacking an active pair has its entire circle covered by the two exterior labels.

Two details are useful. First, if ab covers neighborhoods on a circle \(\Gamma_p\) of two distinct transverse intersections with \(\Gamma_q\), then ab is not robust at q. For a sufficiently small connected common ab set near q, project each point v to \(\Gamma_v\cap\Gamma_p\) near the first crossing. The projection is constant: otherwise an intermediate point of \(\Gamma_p\) strictly straddles against the connected set, by local strict monotonicity of the same sign at each crossing, contrary to ab coverage. Thus the common set lies on a unit circle centered near the first crossing. Repeat at the second; no nondegenerate continuum lies on those two circles. The same argument permits different covering circles at the two transverse crossings.

Second, suppose \(S(z)=abg\), ab is nonrobust, and \(p\in\Gamma_z\) witnesses g. Then **a or b is through on \(\Gamma_p\) near z**. Indeed the robust graph is the path a–g–b. In a small disk about z, wherever g is missing the list is just a or just b by connectedness and local absence of ab. By the group-clearance argument of the prepared triple rule, arbitrarily close to z there are a points with open g witnesses, and likewise b points. Their witness circles in the disk are connected arcs missing g and hence entirely in the corresponding singleton. Passing to convergent subsequences of the witnesses gives a through a arc and a through b arc about z on the respective limiting circles. The limiting centers cannot coincide (that would make ab robust), nor can their directions from z be nonparallel (the original singleton arcs would then cross). Thus they are opposite. Any further witness of g in a nonparallel direction, by open approximation, likewise supplies a sequence of arcs entirely in one singleton after subselection and would intersect the opposite sequence. Hence p is one of those two centers, as required.

## 2. The binary hexagon

Suppose a high-edge endpoint \(C=0\) has no active pair. Write h,g for its exterior labels. On \(\Gamma_C\) they cover the circle by §1. Write \(e_s=(\cos s,\sin s)\) in degrees. For the six slots \(e_{s+60j}\), indices modulo six, on a dense open set of parameters all lists are locally constant. Adjacent slots then have disjoint lists by transverse exclusion. Thus exactly one of h,g occurs per slot and these labels alternate. The two alternating assignments, defined by retention of the prescribed labels at all slots, are closed conditions covering the entire parameter circle. Both have nonempty interior, since shifting by 60 exchanges them, and they cannot hold simultaneously on any interval.

Choose a right endpoint of an open component on which one assignment holds and the other fails. Rotate coordinates and exchange h,g if needed. At \(k_j=e_{60j}\) both h,g occur at all six sites. On a short interval immediately **below** this angle configuration, h is through on even slots and g on odd ones. No condition on the opposite side is imposed.

At \(k_j\), hg is nonrobust: project to \(\Gamma_C\) at its two adjacent slots by §1. An exact hg list is therefore impossible, and any exact triple containing hg would be robust by the two adjacent witnesses. All six slots are high neighbors of C. Since adjacent ones already share h,g, their remaining pairs are disjoint. Write
\[
      S(C)=abcd,\qquad S(k_{2j})=abhg,\qquad S(k_{2j+1})=cdhg .
\]

At C **both ab and cd are nonrobust**. For example \(\Gamma_{k_1}\) near \(k_0\) and \(k_2\) is covered by a,b. Otherwise on an open gap only h,g could occur, both compulsory against \(k_1\). This would make hg robust somewhere arbitrarily close to one of the even sites, contrary to its local absence. Apply the two-crossing projection at C. The cd case uses an even center in the same way.

## 3. The three tangent directions

We prove that a fixed c or d is through on \(\Gamma_{k_0}\) at C on the side reached by **negative** angular offsets. Near C this circle is cd-covered, since otherwise a gap forces an ab arc against \(k_0\), impossible by the nonrobustness at C. It is likewise cd-covered near both \(k_1,k_5\), by nonrobustness of hg there.

If \(k_0\) has an active pair it can only be ab. A mixed pair joining h or g to a or b would leave that exterior letter of C of robust degree at most one at \(k_0\), since hg is already missing. An exact hg arc on \(\Gamma_{k_0}\) is impossible by translating its radii to \(\Gamma_C\), where at least one of h,g must occur: on a generic small interval the corresponding lists at the two translated points are disjoint by transversality. Furthermore, if ab activates at \(k_0\), then cd activates at \(k_1\). Translate the same exact ab interval to \(\Gamma_{k_1}\); neither exterior label a,b of \(k_1\) is available there. Hence a central pair activates by §1, and the same argument as at \(k_0\) leaves only cd.

For small signed \(\delta\) put
\[
      z=k_0+e_{120+\delta},\qquad y=k_0+e_{180+\delta},
      \qquad z'=k_0+e_{240+\delta}.
\]
At zero these are \(k_1,C,k_5\). All three slots are cd-covered; as in §2 the two closed alternating assignments cover the parameter interval.

Suppose both assignments hold at some sufficiently small \(\delta<0\). In particular z and y retain both c,d. But h is absent at z. Indeed the lower h arm at \(k_2\) has direction 30, strictly toward \(k_1\) of bearing 0. Hence near \(k_1\) h is confined to the closed disk of \(k_2\) by nonstraddling with this arm. The derivative of z for increasing \(\delta\) at zero is a positive multiple of \(e_{210}\), with strictly negative projection on \(k_1-k_2=e_0\). Thus the negative offset lies outside that disk. We have
\[
                        cd\subseteq S(z)\subseteq cdg .
\]

If \(k_0\) has no active pair, its **entire circle** is cd-covered. At this offset both full six-slot assignments then hold (the three slots already exhibit both, and a single through choice at any other slot on an interval would force the choices at the three by adjacency). More directly, if just one full assignment held at the offset, it would hold throughout a neighborhood by closedness of the other, impossible against the neighboring double at y or z. Hence z has two nonparallel witnesses for c,d, and cd is nonrobust there by projection to the two adjacent slots. This contradicts either possible list.

If \(k_0\) has an active pair, cd is nonrobust at \(k_1\) by the translated activation above, and hence also at nearby z. This excludes cd alone. For cdg, the last observation in §1 applies with g witnessed by \(k_0\). One of c,d is through on \(\Gamma_{k_0}\) at z, impossible against y by transversality. This completes the negative-offset exclusion.

The two closed assignments on the connected short negative interval are consequently disjoint, so one holds throughout. In particular **one of c,d is through at C in direction 90** on \(\Gamma_{k_0}\). Apply the same proof with the even indices cyclically rotated. This gives one of c,d in each of the three directions \(90,210,330\) at C. Two of the three actual arms have the same label. For each pair of directions some odd \(k_j\) has strictly opposite projections on them (for \(90,210\) take \(k_1\), then rotate). This odd site carries both c,d, contradicting nonstraddling. The theorem follows.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
