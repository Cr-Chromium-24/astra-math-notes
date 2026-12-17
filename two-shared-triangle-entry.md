# A two-shared high triangle forces exact pairs approaching a high site

Working mathematical manuscript. Hand proof, not peer reviewed.

Work in a [simultaneously prepared sample](nonfull-edge-preparation.md) with all high edges sharing exactly two labels (T). As usual lists are closed supports of six disjoint open hues with dense union and each avoiding unit distance. High means at least four labels. A pair of center labels is active there if some open arc of its unit circle has that exact list. The two shared labels on a high edge and the two private pairs at its ends partition the six labels.

Say there is **entry** if there is a high edge C,X for which arbitrarily near X on \(\Gamma_C\) there are open arcs with exact list the pair shared with C. Existence of entry is stronger than abstract activation of the pair. It does not assert a full punctured interval or choose an old endpoint in a different sample.

**Theorem.** Under (T), if the high graph contains a triangle, there is entry (not necessarily on the original triangle).

Assume (R): no entry. At every high neighbor X of C the circle \(\Gamma_C\) near X is covered by its two exterior letters. Indeed an open exterior-free gap contains an exact central pair interval as in [dual entry, §1](two-shared-dual-entry.md), and locally at X only the shared pair is available among central letters. Use also [active entry](two-shared-active-entry.md) giving at least one activation at every high-edge endpoint under (T), [private pairs](two-shared-private-pairs.md), and the [mixed pinning test](mixed-activation-pinning.md).

## 1. No mixed vertex

Take an equilateral high triangle C,X,Y. Put \(C=0,\ X=e_0,\ Y=e_{60}\) with angles in degrees. By (T) the lists are
\[
                S(C)=ijcd,\qquad S(X)=ijhg,\qquad S(Y)=cdhg .
\]
Suppose C activates a mixed pair, say ic. Write \(X_s=e_s,\ Y_s=e_{60+s}\). Near zero h,g cover both slots. For all sufficiently small \(s\ne0\) the slots cannot both carry hg.

Indeed two low doubles are impossible by the first comparison of [dual entry, §2](two-shared-dual-entry.md), which needs no center activation. For a high \(X_s\) and a double \(Y_s\), the circle of \(Y_s\) is ij-covered near \(X_s\): for high \(Y_s\) by (R), and for a low one by the pair or triple obstruction to an hg-only gap. But \(\Gamma_Y\) is also ij-covered near X. Project the same exact ij continua tending to C from the ic activation to these two covering circles as in mixed pinning §2. Each continuum must lie on circles with both resulting centers, so they agree. Their limits X and \(X_s\) cannot be distinct. The other choice of high slot is symmetric, using the exact cd continua near C and \(\Gamma_X,\Gamma_{X_s}\).

Thus on each short punctured parameter side the two exterior choices are constant and opposite. In fact if just one slot had both, the other slot's only exterior would be through against it. The choices change at zero, since both slots at zero carry both letters. So at X and at Y there are actual opposite h and g arms.

Now X cannot activate hg. Otherwise the two true arms give opposite strict signs for the full limiting secants of h,g relative to any interior activation radius, by the collar argument of dual entry §1 (this comparison on a single pair uses only the two true components). In particular near X no punctured site carries both. But projection of the exact ij continua near C to \(\Gamma_Y\) gives nearby four-sites with the same list as X by mixed pinning §2, so all their centers must equal X. This gives exact ij subarcs on \(\Gamma_X\) arbitrarily near C, violating (R). Similarly Y cannot activate hg. Nor can X or Y be mixed: for example C and X both mixed on their edge are excluded by the ij-cover of \(\Gamma_Y\) near X and mixed pinning §2. Consequently X must activate ij and Y must activate cd. The ij activation at X is private relative to Y and must translate there to an activation meeting hg, impossible.

## 2. Synchronized angular gaps

Thus on **any** high triangle every activation is one of the two group pairs at that vertex. At our triangle, on any interval of exact cd at C, private translation to X forces ij there on a dense open subset, and translating this private pair to Y forces hg there on a dense open subset. The same argument cycles from any of these three choices. The other cycle is C:ij, Y:cd, X:hg. Each angle in the closure of exact-pair intervals for one choice is therefore in the corresponding closures for its entire cycle.

None of the six directions \(60j\) can lie in these closures. In each direction one of the three rows reaches another vertex of the triangle, where either (R) or absence of a pair member forbids the corresponding closure. Hence about all six slots on each of the three circles there is exterior coverage on a neighborhood, by the central-pair test. This holds at every high triangle, independently of orientation.

## 3. A short rotation and three comparisons

As on the binary hexagon in the [active-entry proof](two-shared-active-entry.md), the two closed alternating h,g assignments on the six slots of \(\Gamma_C\) cover a small open parameter interval about zero, by adjacent transversality at generic angles. Their exclusive open parts are dense in union. Neither assignment can hold alone throughout any neighborhood of zero, since X and Y both carry hg, precluding a through-letter against the other. Thus there is a parameter arbitrarily close to zero where both hold and with one assignment through on an interval immediately below (choose a right end of an exclusive component between points of the two different open parts).

Rotate to that parameter and let \(k_j=e_{60j}\). Each site is high: projection to the two adjacent exterior-covered slots precludes robustness of hg, and exact pairs or triples containing it are impossible by connectedness or the two adjacent witnesses. Thus the lists alternate ijhg and cdhg by (T); name h so it is through on even slots below this parameter, and i,j so they occur on even sites. Each triangle \(C,k_j,k_{j+1}\) is high. Therefore by §2 around \(k_0\) all six slots of the triangle orientation have c,d coverage on an interval. At \(k_0+e_{120+s}\) for small negative s, h is absent by the h arm of direction 30 at \(k_2\): the slot moves outside the disk of \(k_2\), whereas the arm points toward \(k_1\). Its list lies in cdg. The c,d alternating assignments around \(k_0\) cannot both hold at that offset, since that would force the slot high by the same argument. Hence on the connected short negative interval a single assignment holds. At \(k_0+e_{180+s}\) this gives c or d through in direction 90 at C.

The same argument at the two other even sites gives c or d through toward 210 and 330 at C. Two of the three arms have the same hue, which strictly straddles against an odd site (for 90 and 210 use \(k_1\), then rotate). This contradiction proves the theorem.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
