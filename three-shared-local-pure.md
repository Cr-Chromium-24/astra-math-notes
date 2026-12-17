# Local edge tests with two shared letters and no approaching pairs

Working mathematical manuscript. Hand proof, not peer reviewed.

This is a localization of [private translation](two-shared-private-pairs.md), [the unmixed rule](two-shared-unmixed-edges.md) and [the dual-pair test](two-shared-dual-pair.md). No restriction on the label overlap of other edges is imposed.

Use the six-hue sample terminal for [ordinary preparation, §2](nonfull-edge-preparation.md), lists \(S\) of closed supports, and unit circles \(\Gamma\). High sites have at least four labels; low sites have at most three. An active pair is drawn from the center list and appears as an exact list on some open arc of the center's circle.

Suppose
\[
                 |C-X|=1,\qquad S(C)=ijcd,\qquad S(X)=ijhg.
\]
Use only the following additional data:

1. Each center has at least one activation.
2. Both common unit neighbors of \(C,X\) are low.
3. At either center the closure of the union of its open exact active-pair intervals contains only low points.

Call an endpoint pure if all its activations are among the shared and private pairs (\(ij,cd\) at \(C\), \(ij,hg\) at \(X\)); otherwise it is mixed. The four-site matching rule makes all activations at a mixed end mixed. A dual endpoint has two activations.

**Claim.** The two ends are either both pure or both mixed. In the pure case one center activates its private pair and the other activates **only** the shared pair. Both common neighbors carry that private pair and have at most one extra letter from the opposite private pair. Exact arcs of the retained private pair approach each common neighbor on the corresponding center's circle. In particular a pure dual end activates both pairs and the other end only the shared pair. In the mixed case neither common neighbor can contain either private pair.

## 1. Transfer and tips

Use [the four-site and contact tests, §1](three-shared-active-entry.md) and [mixed activation pinning, §1](mixed-activation-pinning.md). Thus on any exterior-free interval of a four-site circle exact active pairs occur on a dense open subset; an exact triple has its unit circle covered by its complementary labels. A through-arc precludes any transverse same-hue witness.

For unit directions \(u\), write \(s=C+u,\ t=X+u\). There is no open interval carrying both \(cd\) at \(s\) and \(hg\) at \(t\) throughout. Otherwise take a component of the interior of the simultaneous closed condition. It has length at most 60 degrees by transverse unit chords. Choose an endpoint \(u_0\) not parallel to \(X-C\), possible since the endpoints are distinct and nonantipodal. In the component off the parallels, \(s,t\) cannot have any of their own respective exterior letters by transversality at the other point. The two pairs are therefore exact on dense open subintervals by the four-site test.

In particular both limiting sites \(s_0,t_0\) are low by 3. If \(s_0\) lacks both \(h,g\), then \(cd\) persists through it on its row: in the exterior-free neighborhood only that exact pair can occur arbitrarily near, by matching and low order. This in turn bars \(cd\) at \(t\) throughout a neighborhood of the parameter. Thus \(hg\) also persists by the same reasoning, impossible at the endpoint. The reversed argument shows that \(s_0\) has \(cd\) plus one of \(h,g\) and \(t_0\) has \(hg\) plus one of \(c,d\). Complementary coverage on \(\Gamma_{s_0}\) now forces the remaining one of \(h,g\) through \(t_0\), against \(X\). This proves the assertion. Consequently, when \(X\) is pure, each exact \(cd\) interval at \(C\) translates to \(ij\) at \(X\), exact there on a dense open subset: off the parallels the translated site misses \(cd\), and only \(ij\) is possible as an exact central pair. Use closure at a parallel. The reciprocal statement also holds.

At a low common neighbor \(Y\), if at most one of \(h,g\) occurs, then some active pair of \(C\) occurs there via cofinal exact intervals. Indeed the only possible exterior cannot persist through \(Y\) against \(X\). Similarly for the other center.

## 2. Mixed ends

Suppose \(X\) mixed. Neither common neighbor can carry \(hg\). A bare \(hg\) would activate it. An extra \(i\) or \(j\) would force the other shared letter through at \(X\) on this triple's circle against \(C\). An extra \(c\) or \(d\) would have to be through on \(\Gamma_X\) at that common neighbor (else \(hg\) activates), against \(C\).

Suppose \(C\) pure, and name a mixed activation at \(X\) as \(ih\).

* If \(C\) activates only \(ij\), both common neighbors have \(ij\) by §1, with one exterior letter since otherwise \(ij\) passes through against \(X\). A list \(ijg\) forces \(h\) through at \(X\), impossible by its activation witnesses. Thus both lists are \(ijh\); each of the two circles forces \(g\) through at \(X\), impossible since \(g\) has a unit witness and the two axes differ.
* If \(C\) activates only \(cd\), both common neighbors have \(cd\). Their circles near \(C\) are covered by \(ij\): otherwise a gap would force an exact \(cd\) arc against the common neighbor, giving a robust edge arbitrarily near \(C\) contrary to nonrobustness at \(C\). Take exact \(ij\) continua tending to \(X\) from the mixed activation. Project each sufficiently close continuum to each of those two circles at their transverse crossings near \(C\) with the unit circles of its points. Each projection is constant, since an intermediate value would straddle against the continuum in both labels. The two constants agree because a nondegenerate continuum cannot lie on two distinct unit circles. They must equal \(C\), the unique nearby intersection of the two covering circles. This gives exact \(ij\) arcs on \(\Gamma_C\) approaching \(X\), impossible by 3.
* If \(C\) activates both pairs, take a nonparallel interior \(cd\) activation radius, meaning not parallel to \(X-C\). Opposite tangent sectors there at the center \(C\) miss \(cd\), and have opposite single labels \(i,j\) by [the dual-site test, §1](two-shared-dual-entry.md), before the overlap assumption in that test. Their comparisons toward \(X\) are strict and opposite. Thus near \(X\) the two labels are confined to opposite closed sides of \(\Gamma_C\). The same exact \(ij\) continua must lie on that circle, again impossible by 3.

This excludes a pure–mixed edge. It also proves the mixed tip claim by interchanging centers.

## 3. Pure ends

Suppose both ends pure. Each common neighbor \(Y\) must have \(cd\) or \(hg\). Otherwise §1 at both centers supplies \(ij\); there must also be an exterior from each center because in its absence \(ij\) would pass through against the other. This exceeds low order. If \(Y\) has \(cd\), it cannot retain \(i\) or \(j\) as well, since the other would be forced through at \(C\) against \(X\) by complementary coverage. Thus it has at most one of \(h,g\), and there are cofinal exact \(cd\) arcs by §1. Interchange the ends for \(hg\).

It remains to check that the two private activations cannot both occur. Choose a common neighbor \(Y\); interchange the ends if necessary so it retains \(hg\). Suppose \(cd\) activates at \(C\). Take an interior radius \(b\) of such an interval avoiding parallels to both \(Y-C\) and \(Y-X\). At \(C+b\) both \(c,d\) are through and at \(X+b\) both \(i,j\) are through by §1. Hence \(Y+b\) lacks all four by transversality, as does a neighborhood. Choose an interior point \(Y'\) of an exact \(hg\) arc on \(\Gamma_X\) sufficiently close to \(Y\). Then \(Y'+b\) is in that neighborhood and misses \(h,g\) by the transverse comparison at \(Y'\), an impossibility. This proves the claim.
