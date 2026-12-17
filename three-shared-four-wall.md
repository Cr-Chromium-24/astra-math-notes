# A four-site wall without requiring two shared letters globally

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the ordinary terminal sample and (T3),(R) of [radial reflection](three-shared-radial-reflection.md): no high edge shares more than three labels, and no high site has open intervals of an exact active pair arbitrarily near a high neighbor. Lists record closed supports; high means order at least four.

**Claim.** Let \(O\) have order four. Suppose every high neighbor of \(O\) retaining both its exterior labels has order four. Then a [sourced wall](three-shared-eligible-sites.md) exists about \(O\). In particular this holds at any eligible \(O\), and also at any four-site at all if the sample has no five-sites. We specify the source information because a later argument uses it before any finiteness conclusion.

Set \(O=0,\ S(O)=ijcd\) with \(ij\) the unique active pair by [single activation](three-shared-no-dual.md), and exterior labels \(h,g\). Here the wall labels are \(c,d\). Below we use [the four-site local tools](three-shared-active-entry.md) and [absence of high triangles](three-shared-five-triangle.md). In particular any edge of two high sites has both its common unit neighbors low.

## 1. The required local classification

At a high \(X\) on \(\Gamma_O\) retaining \(hg\), exactly two labels are shared with \(O\) by hypothesis. Both ends have unique activations; their exact pair intervals have only low points in their closures by (R). By [the local two-shared test](three-shared-local-pure.md), one of the following holds:

* **Outgoing**: \(S(X)=ijhg\), activating \(hg\). Both common neighbors retain \(hg\), with at most one of \(c,d\) besides.
* **Incoming**: \(S(X)=cdhg\), activating \(cd\). Both common neighbors retain \(ij\), with at most one of \(h,g\) besides.
* **Mixed**: \(X\) has one of \(i,j\), one of \(c,d\), and \(hg\). Its activation is mixed on this edge. Neither common neighbor retains \(hg\).

The first two alternatives include the exact interval approaches and private translations of the local test. In particular a private activation interval at one end translates to the shared pair on the circle of the other, occurring exactly on dense open subintervals. No such classification is used at rim sites lacking \(h\) or \(g\).

Take closed states \(P\) the closure of exact \(ij\) on \(\Gamma_O\), and \(H,G\) the closures of the respective exterior traces outside \(P\). They cover by the four-site test. Every \(P\) point is low by (R), since each exact central pair persists on an interval. Thus there is no threefold state intersection. A repeated \(P,H\) intersection 60 degrees apart is impossible by complementary coverage at the identical triples \(ijh\), likewise for \(P,G\). Two low sites 60 apart cannot both carry \(hg\), by [the low exterior comparison, §2](equal-four-2-entry.md), which only needs the two sites low. Indeed if \(hg\) were nonrobust at one or robust at the other, near the former on the latter's circle an exact \(hg\) is impossible by local nonrobustness or the two-label ball test. Neither singleton works. The only possible third label is then through, against \(O\); reversing the roles gives a contradiction. Two high sites 60 apart would form a high triangle. So a repeated \(H,G\) intersection must have one outgoing site and one low site by the above list.

## 2. Carrying the repaired lift over

Apply [the repaired lift, §§1–2](two-shared-single-wall.md) with the following inputs, not the older global overlap assumption.

1. The outgoing locus \(U\) is compact. At a limit point all four letters \(ijhg\) persist; order four holds by our hypothesis. Its activation persists nearby at points with that list by the exact-pair ball and singleton tests, so can only be \(hg\). Also every sufficiently close \(hg\) double on the rim belongs to \(U\), since activation at such a limit forces every nearby point retaining \(hg\) to be high, hence to have exactly that list. Compactness makes this uniform. The set \(U\) and its two 60-degree shifts miss \(P\) by §1 and the outgoing lists. It misses its own shifts by the triangle exclusion.
2. Choose a small open neighborhood of \(U\) with the same disjointness properties on its closure, containing no exterior double off \(U\) even in that closure. On fine cyclic \(6N\)-grids with generic offset, choose states at the vertices. They differ at spacing 60 by transversality. At a step starting in that neighborhood with endpoints \(H,G\) in either order, detour via \(P\) in the first and last thirds; ordinary changes occur in the middle third. The neighboring shifted steps of a detour have no \(P\) and cannot be detours. Thus shifted states still differ at all subdivision vertices, and shifted changes cannot swap in a single substep. For ordinary changes a sequence of swaps would limit to repeated intersections, one of them necessarily in \(U\) with the corresponding change a detour.
3. Consequently cyclic state lifts with increments \(0,\pm1\) on the subdivided grids have positive 60-degree differences after orientation. The interpolated \(3/2\) level, for endpoint angles \(s,s+u\) with \(s\) modulo 360 and \(0\le u\le120\), has a loop of nonzero winding by the triangulation and parity argument in [binary entry, §4](equal-four-2-entry.md). As there, the sums \(e_s+e_{s+u}\) on such loops have a subsequential Hausdorff limit \(B\), a continuum in \(1\le |z|\le2\) crossing between opposite rays in each closed half-plane.
4. Every \(z\in B\) has two limiting sources \(x,y\in\Gamma_O\), with \(z=x+y\), supplying jointly \(P,H,G\) via the endpoints of the two interpolating **substeps**. Indeed interpolation restricted to a common unit edge modulo three cannot give difference \(3/2\). Ordinary contributions are actual closed memberships. A detour source is in \(U\) by its two original endpoints, so carries \(ijhg\); it can supply \(P\) artificially but cannot supply \(H,G\) together in one substep. A source supplying \(P\) therefore always carries \(ij\), and analogously the two exterior states always give their respective letters. In particular all extra labels outside \(c,d\) at a double have source witnesses.

## 3. Checking the shadow

If \(x=y\), a detour is necessary and \(x\in U\). If \(c,d\) were absent at \(2x\), the circle of \(x\) near \(2x\) would have only central labels, giving exact \(hg\) intervals arbitrarily near \(2x\). Their translation by \(-x\) yields exact \(ij\) intervals approaching \(x\) on \(\Gamma_O\), contrary to (R). Thus \(2x\) carries \(c\) or \(d\) whereas its half does not.

For distinct sources the radii are nonparallel. If \(x\) comes from a detour, \(y\) supplies at least one exterior, so in the absence of \(c,d\) at \(z\), the same central-only test at \(x\) would force \(hg\) through near \(z\) on \(\Gamma_x\), impossible against \(y\). If both are ordinary and \(x\) supplies \(P,H\) while \(y\) supplies \(G\), complementary coverage at \(ijh\) gives the same contradiction in \(g\); exchange the exterior letters if needed.

It remains that \(x\) supplies \(H,G\) in an ordinary step, so is not in \(U\); \(y\) supplies \(P\). Were \(c,d\) absent near \(z\), take \(y'\) sufficiently close to \(y\) interior to an exact \(ij\) interval. Transversality at \(y'\) leaves only \(h,g\) at \(x+y'\), both compulsory against \(x\). If \(x\) is high this activates \(hg\) there, impossible by §1. Otherwise the robust \(hg\) at \(x+y'\) requires a central letter of \(O\) through at \(x\) on \(\Gamma_{x+y'}\): there is room for at most one and neither a singleton of \(hg\) nor their exact pair works. This contradicts the transverse witness \(O\). Therefore \(B\subset F_c\cup F_d\).

## 4. Doubles

As in [the five-site wall, §2](three-shared-five-wall.md), the crossings have the required strict end comparisons and no unit comparison on the bounding line, since radius-two points have their halves outside \(F_c\cup F_d\). Thus no site of \(B\) has robust \(cd\); the double set \(D\) is nonempty and every double has double neighbors on both open radial sides. This uses only the crossing tests in that section, not a five-site.

A low double \(z\) would have exact triple \(cdk\) by robust connectedness. Choose a source \(x\) supplying the state of \(k\) (\(P\) for \(i\) or \(j\)). On each double neighbor's circle near \(z\), \(k\) is compulsory by local nonrobustness and the singleton test. Thus the two neighbors lie on the line \(zx\); one must be \(x\) itself, so \(x\) carries \(cd\). It cannot be a detour, ruling out coincident sources too. Nor can it be an actual single-state point: the assigned hue \(k\) would be through on \(\Gamma_O\), impossible against \(z\). A \(P\) intersection is low with \(ij\) and a low \(H,G\) intersection also lacks room for \(cd\). Hence \(x\) is a high \(H,G\) intersection with list \(cdhg\), incoming by §1. Then \(k\in\{h,g\}\); on its circle at \(z\) only central letters of \(x\) are available, forcing \(cd\) through by its unique activation. This contradicts nonrobustness at \(z\).

All doubles are therefore high. This proves the sourced-wall claim; it does **not** imply finiteness of \(D\).

## 5. Existence of an eligible origin

In the present sample assume there is a high edge. If there is any five-site, the five-site wall gives an eligible origin. Otherwise a high-edge endpoint is a four-site by (T3), and the present construction applies there. In either case [the eligible-site lemma](three-shared-eligible-sites.md) yields an eligible origin, not necessarily a prescribed one. Its own high neighbors are four-sites by that lemma, so we can also start this same construction at **any** eligible origin in the same sample.