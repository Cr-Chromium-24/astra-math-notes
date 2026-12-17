# A high equilateral triangle of four-sites forces pair entry

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md), and the definitions of [four-site activation](three-shared-active-entry.md). Assume

* (T3) Every high edge shares at most three labels.

A four-site has **entry** to a high neighbor if arbitrarily near that neighbor on the four-site's unit circle there are open arcs carrying an exact active pair of that four-site. The pair must be retained at that neighbor, though it need not exhaust the overlap.

**Theorem.** At every unit equilateral triangle whose three vertices are four-sites, at least one directed edge has entry, or there is another entry from a four-site to a high site in this same sample.

We use the elementary tools of [four-site activation, §1](three-shared-active-entry.md), in particular the four-site matching and central-only dense pair tests. For clarity the proof assumes (R): nowhere in the sample is there entry from a four-site to any high site. Thus near every high neighbor the two exterior letters cover the four-site's circle.

## 1. Lists and a translation

If any edge shares three labels, say \(S(A)=1234,S(B)=1235\), then 4 passes through \(A\) on \(\Gamma_B\) and 5 through \(B\) on \(\Gamma_A\), by (R). The third vertex consequently has neither letter by transversality, so has \(1236\). This would force 4 through \(A\) also on the third vertex's circle. These are two transverse passages, impossible since every high label is witnessed. In particular, without a third high vertex, whenever both passages hold all unit witnesses of 4 at \(A\) reduce to \(2A-B\) and those of 5 at \(B\) to \(2B-A\).

Thus all three edges share two labels; after renaming, the lists are
\[
      S(A)=abcd,\qquad S(X)=cdhg,\qquad S(Y)=abhg .
\]
Indeed the two omitted labels at each vertex are disjoint from those omitted at either other. Call the three groups \(ab,cd,hg\).

We use [private-pair translation](two-shared-private-pairs.md) for any two of these vertices. Here is the adjustment to its overlap hypotheses. At \(A,X\), simultaneous \(ab\) on \(\Gamma_A\) and \(hg\) on \(\Gamma_X\) on an open interval of identical directions is impossible. As there, take the locus of both pair inclusions, then any component of its interior. Its length is at most 60 degrees; choose an endpoint direction \(u\) nonparallel to \(X-A\). Away from the two parallel directions exactness holds densely by transversality, the dense active pair test and matching. Thus at the two limiting slots \(A+u,X+u\) the lists are low by (R). Each has an exterior letter of its center: if one did not, the indicated pair would continue through that slot by the central-only test and matching (the other pair cannot approach a low slot); its translation excludes both exteriors at the opposite slot, so both pairs would continue. Hence these are triples of types \(ab+h/g\) and \(hg+a/b\). On the first one's circle near the second, complementary coverage forces the other of \(h,g\) through against \(X\), impossible.

Consequently any exact private interval at one vertex must translate to active pairs meeting the shared group at the opposite vertex, on a dense open subset. Indeed its two letters are barred on translation away from the two parallel bearings; use the central-only test and the prohibition just proved.

## 2. No mixed vertex

Suppose \(A\) activates a mixed pair joining the two groups, say \(ac\). By the matching rule neither group pair activates there. Take \(A=0,\ X=e_0,\ Y=e_{60}\), using a reflection if needed.

On \(\Gamma_A\) near \(X,Y\) we have \(h,g\) coverage. On a sufficiently short punctured interval of simultaneous angular shifts \(X_s=e_s,\ Y_s=e_{60+s}\) the two slots cannot both carry \(hg\). Indeed, if both are high, (R) gives \(cd\) coverage on \(\Gamma_{Y_s}\) near \(X_s\), and \(ab\) coverage on \(\Gamma_{X_s}\) near \(Y_s\). If \(Y_s\) is low the first cover still holds. A gap could only have \(hg\) on that open interval, since \(X_s\) admits only \(cdhg\) and neither \(h\) nor \(g\) can be alone against \(Y_s\). This violates robustness of an exact pair or complementary coverage of an exact triple at \(Y_s\). Similarly if \(X_s\) is low the second cover holds.

Thus in all cases one of the two covers is available, and both are available at zero by (R). In the \(cd\) case project the same arbitrarily near common \(cd\) continua at \(A\), supplied by the [mixed activation lemma, §1](mixed-activation-pinning.md), to \(\Gamma_Y\) at \(X\) and to \(\Gamma_{Y_s}\) at \(X_s\). The two distinct crossings contradict robustness of \(cd\) at \(A\); use \(ab\) in the other case. This proves the assertion.

Therefore on each punctured side of this short interval the two exterior choices are single, constant and opposite: if just one slot were double, a through choice at the other would contradict it. The assignments reverse at zero, since a through choice across zero is impossible against the other slot. Thus \(h,g\) have actual opposite arms at \(X\) on \(\Gamma_A\), and likewise at \(Y\).

Neither \(X\) nor \(Y\) can activate a mixed pair, by [mixed activation pinning, §2](mixed-activation-pinning.md) with the \(cd\) cover on \(\Gamma_Y\) near \(X\) or the \(ab\) cover on \(\Gamma_X\) near \(Y\). Nor can \(X\) activate \(hg\). Indeed the two actual opposite arms of \(h,g\) at \(X\) then imply strict opposite full signs on any interior activation radius not perpendicular to those arms. In a ball about that radius on \(\Gamma_X\) only \(h,g\) occur, on opposite radial sides by nonstraddling against the arms. A wrong-sign displacement translated by the radius would land on its own singleton side; tangent limiting directions are excluded by two bracketing arc points. Thus no punctured-near site at \(X\) retains both letters. But projecting exact \(cd\) continua near \(A\) to the \(cd\) cover on \(\Gamma_Y\) gives four-sites of the same list as \(X\) tending to \(X\), by the cited §2. The projection centers must all equal \(X\) eventually. This gives open exact \(cd\) arcs on \(\Gamma_X\) arbitrarily near \(A\), contrary to (R).

The same proves \(hg\) inactive at \(Y\). By [four-site activation](three-shared-active-entry.md), \(X,Y\) must activate \(cd,ab\) respectively and nothing else. But \(cd\) is private relative to \(Y\), so its translation must give an activation meeting \(hg\) there by §1. This is impossible.

## 3. Pure vertices

All activations at the three sites are group pairs. By §1 an activation propagates in a cycle: \(A:ab\) translates to \(X:cd\), which translates to \(Y:hg\) and then back to \(A:ab\); or \(A:cd\) translates to \(Y:ab\), then \(X:hg\), then back. For any one cyclic assignment the closures of the three exact direction sets therefore coincide.

None of the six bearings \(60j\) can lie in any such closure. In each of those directions one of the three rows reaches another triangle vertex, forbidden by (R). Hence neighborhoods of all six slots on \(\Gamma_A\) are exterior-covered, by the dense pair test. But \(X,Y\) both have \(h,g\), contrary to the [local hexagon theorem](three-shared-local-hexagon.md). This proves the claim.
