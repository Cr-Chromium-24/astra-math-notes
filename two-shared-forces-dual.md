# Two shared labels force a dual high-edge endpoint

Working mathematical manuscript. Hand proof, not peer reviewed.

Take one dense-open sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Thus six disjoint open hues in the plane have dense union and each avoids unit distance. Lists refer to closed supports; a high site has at least four labels, and the high graph joins high sites at unit distance. A pair is active at a center when both labels occur there and an open arc of its unit circle has that constant exact pair. A dual site has four labels and two active pairs.

**Theorem.** Suppose this high graph has an edge. Then either some high edge shares at least three labels, or some high edge has a dual endpoint.

Equivalently, if (T) holds, namely every high edge shares just two labels, then a dual site occurs on a high edge. The dual site need not be an endpoint of an originally specified edge. We do not assume the absence of approaching shared-pair arcs or of high triangles.

Assume (T) and that **no high edge has a dual endpoint**. We give explicit replacements in [the finite-wall chain, steps 3–6](two-shared-double-entry.md); they supersede any stronger assumptions of those steps. We use [the edge classification](two-shared-edge-types.md) under (T). Each high-edge endpoint has four labels and a unique activation. Either both ends activate mixed pairs, or one activates the shared pair and the other its private pair. Direct such an edge from shared to private. A high triangle has three directed edges in cyclic order. At a **low** common unit neighbor of an edge the list checks of [the unmixed proof, §§1,3](two-shared-unmixed-edges.md) apply directly: the mixed–mixed case gives the union of the two active pairs using the same shared letter, and in the directed case the private activation is retained, with at most one extra from the other private pair, and exact intervals of that private activation approach on its own row. These list checks use only low order of the tested common site and the stated edge types.

## 1. Allowing real primaries and high common neighbors in the lift

Use [the finite wall](two-shared-single-wall.md) at any high-edge endpoint O with list ijcd and sole activation ij. Write P for the closure on its circle of exact ij, and H,G for the closures of the exterior h,g traces from outside P. The outgoing set U consists of the high neighbors with list ijhg and activation hg. Indeed these are exactly the high neighbors sharing ij by the edge classification; all high P points belong to U. Such a P point may now meet either or both exterior states. Its two shifts by 60 cannot be P: for a low tip use the hg list above; a high tip is an incoming site with list cdhg by the cyclic triangle. In particular U is disjoint from its own shifts.

Repeated H,G intersections at spacing 60 always involve U. Two low doubles are impossible by [the low comparison](equal-four-2-entry.md). With one high and one low, the mixed and incoming list tests exclude both other possible edge types at the high position. With both high, the triangle is cyclic and one is outgoing. Repeated P,H or P,G intersections at spacing 60 are still impossible: the low test is unchanged, and a high P point has no P at either shift.

In §1 of the finite wall choose the same neighborhood of U, requiring only its two shifts, **not the neighborhood itself**, to miss P. Compactness of U and local exclusion of other exterior doubles follow by the same activation persistence argument. Keep its synchronized detour via P for an H-to-G or G-to-H step starting in this neighborhood. Ordinary changes using a real P need no modification. Only one of two shifted steps can use a detour, and neither original endpoint of the other step uses P. Thus the no-swap lift applies: any ordinary swap persisting on arbitrarily fine grids would limit to a repeated intersection; a repeated H,G intersection would have required a detour. This proves the same lift and the winding construction of §2.

At a point of the limiting wall let x,y be the two angular sources, with the interpolating substeps jointly supplying P,H,G. If they coincide at x then either a detour occurs or x meets all three actual states; in either event x belongs to U and has an actual exterior trace from outside P. Therefore \(2x\) (taking \(O=0\)) carries c or d. Otherwise the neighborhood of \(2x\) on \(\Gamma_x\) would be central-only, so hg would go through there by unique activation. [Private translation](two-shared-private-pairs.md) would give ij on O's corresponding slots, exact densely, throughout a neighborhood of x, impossible for the exterior trace. In particular a radius-two wall point still has its half outside \(F_c\cup F_d\).

For distinct sources the shadow proof needs only one additional case: an ordinary P,H change at x (or P,G) can have a **high** limit. Then \(x\in U\), and y actually supplies G (respectively H). In the absence of c,d at \(x+y\), hg would pass through there on \(\Gamma_x\), impossible against y. Ordinary H,G changes still cannot limit to U since they would be detours. This proves the same shadow and radius comparisons.

In the low-double exclusion of §3 a high P switch in U cannot supply the c,d required at the source, just as a detour cannot. An incoming cdhg site there still activates cd. All remaining parts of §§3–4 use no change. In particular the wall doubles form a nonempty finite set D, all high with cd nonrobust, bipartite between cd-active shared vertices and extra-pair-active private vertices. Every vertex has a neighbor on each open side of its radial line.

## 2. Actual arms, eligible sites and sources

Whenever a pair ab is nonrobust at v and a unit neighbor w retains ab, a label other than a,b is compulsory on \(\Gamma_w\) near v. Indeed an ab-only list could not be a singleton against w, nor the pair by local absence of the robust edge and connectedness of the robust graph. This replaces all no-approach uses on these circles.

For a private vertex w in D first apply [private arms §2](two-shared-wall-arms.md). The band argument uses only finiteness and wall crossings. Thus the new [high-tip lemma](two-shared-high-tips.md) applies with the wall type, the indicated neighbors being all the neighbors of w in D. It replaces the angular part of private arms §1 through the strict projective span. The remaining annular inequality in §1 still gives the common lift sign on each open radial side. In §3 use the high-tip lemma's coherent activation radius a, instead of seeking an activation near a particular tip. The i,j cover required there follows from cd nonrobustness by the elementary observation above, naming the private pair i,j locally. This proves the original true-arm and regularity conclusions.

For [outer drift §1](two-shared-outer-drift.md) restrict the eligible **pairs of directions** to the following two kinds:
* two neighbors of a private vertex in any such D;
* two incoming neighbors of a site isolated among doubles of its nonrobust remaining pair.

In the second kind, the elementary observation gives the cover by the activated pair on both incoming circles. Every sufficiently near double in the activated pair is high by activation persistence and the prepared triple rule, so also carries the remaining pair. Isolation therefore makes the activated pair split into opposite true arms on the two punctured sides of each incoming circle: a constant through hue would have nonparallel activation witnesses. Apply the high-tip lemma with the isolated type. Thus both kinds give the strict projective separation, true arms and regularity needed there. In particular the open shorter projective interval between the two directions forbids even a single witness of either activated letter: use the coherent radius of the high-tip lemma and the two true arms of each label exactly as in outer drift §1. Take the supremum A only over these eligible pairs and choose O with separation greater than \(A-1\).

In [the source alternatives §1](two-shared-wall-sources.md) the i,j cover at a double v with extra ij follows from the elementary observation. A **low** actual P source is impossible by the same transverse intersection argument: one can select a noncollinear neighbor since a low source is not a double neighbor, and coincidence of the sources would force a high source. Thus such a v has a detour source or a high actual P source x. Either is outgoing from O and activates hg, so v is private and x outgoing also from v by the edge types. In this use replace “detour source” in the pure alternative by “outgoing source.” With O regular, the same two radial restrictions at x pin nearby ij doubles to both circles centered at O,v. Thus x is of the isolated type with O,v incoming. The strict angle bound of the high-tip lemma proves \(0<u<60\) for the source angle, as there, and \(u\le A\). Section 2 of the source alternatives still excludes all high common neighbors by its individual edge tests, so the mixed-source pattern is unchanged.

## 3. The four transferred bearings

Here is the only further change to [outer drift §2](two-shared-outer-drift.md). In a pure component write \(w=x+y\) with x outgoing from O,w and \(0<u<60\) the angle between the unit vectors x,y. Thus O,w have list ijcd, x has ijhg. For any unit b whose bearing is one of
\[
                  \arg x\pm120,\qquad \arg y\pm60,
\]
the point \(p=x+b\) is a common tip of x with O or with w, respectively. We need the following, rather than transferred active intervals in all cases.

* For either \(V=O,w\), \(V+b\) has **at least one** of i,j.
* When p is the common tip of x with V, \(V+b\) has **both**.

If p is low, the cofinal exact hg intervals on \(\Gamma_x\) translate to ij at both centers, proving both assertions. If p is high, the cyclic triangle makes it cdhg with sole activation cd. If \(V+b\) lacked both i,j, the relative neighborhood of this point on \(\Gamma_p\) would be central-only. This forces cd through there against V by transversality: b is not parallel to \(x-V\), by the displayed bearings and \(0<u<60\). This proves the first assertion. For the second, p is adjacent to V and \(p\to V\) by cyclic orientation. The point \(V+b\) is the other common unit neighbor of p,V besides x. If low it carries the private activation ij of V; if high it carries ij by the triangle lists. This proves the second assertion.

Thus all four bearings avoid the open forbidden intervals at O and w. In the local coordinates of outer drift with \(x=e_0,\ y=e_u\), the exclusion of equality at 120 uses a witness of **either** i or j at w, since the actual incoming neighbor lacks both. The antipodal exclusion at \(60+u\) requires **both**, and has them by the second assertion for \(V=w\). The strict turns, bound \(A\ge20\), step interval \((28.5,30)\), forbidden bearing interval and six-step contradiction of outer drift §§2–3 follow without further changes. Therefore all components at the chosen O are mixed.

Finally, in [the mixed-component cut §2](two-shared-wall-closure.md), the j,g cover on the circle of w at its shared neighbor z follows from cd nonrobustness at z. The connected rectangle and finite-overlap contradiction of §§1–3 are unchanged. This proves the theorem.

The conclusion is a necessary configuration in this fixed sample, not a prohibition of the resulting dual edges.

*Independently checked AI-assisted working proof; not peer reviewed.*
