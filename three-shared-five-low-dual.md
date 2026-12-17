# The low opposite tip: the private end cannot be dual

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the [ordinary terminal sample](nonfull-edge-preparation.md) and (T3),(R4) as in [the opposite-corner proof](three-shared-five-four-tip.md): no unit edge between high sites shares more than three letters, and on each three-shared high edge no four-site has open intervals with an exact pair of its central letters on its circle arbitrarily near the other end. High means at least four labels by closed support. Write \(e_t\) for a direction in degrees.

## 1. Normal form

For any triangle with a five-site \(Y\) and two adjacent order-four neighbors \(C,X\), the preceding results give up to naming and reflection
\[
 Y=0,\quad C=e_0,\quad X=e_{60},\quad D=C+X,\quad E=C-X,\quad F=X-C,
\]
\[
 S(Y)=icdhg,\quad S(C)=ijcd,\quad S(X)=ijhg.
\]
The two ends \(C,X\) are pure relative to their shared pair \(ij\), by [mixed–mixed](three-shared-five-mixed-neighbors.md) and [pure–mixed](three-shared-five-pure-mixed.md). The opposite tip \(D\) cannot be a five-site by [the two-tip proof](three-shared-five-both-tips.md) and [the private case](three-shared-five-private-tip.md), nor a four-site by [the opposite-corner proof](three-shared-five-four-tip.md). It is low.

It contains \(cd\) or \(hg\). Otherwise each of \(C,X\) sees at most one exterior at \(D\), which cannot pass against the other center. Thus exact active-pair intervals approach \(D\) from each center by [the central-only test](three-shared-active-entry.md). Both must be \(ij\). This requires an exterior from each center also present at \(D\), since neither shared letter can pass against the opposite center. That is impossible at low order.

Choose \(cd\) at \(D\), interchanging ends if needed. An extra \(i\) or \(j\) would force the other through at \(C\) on \(\Gamma_D\) against \(X\) by [triple coverage](prepared-triple-rule.md). Thus \(S(D)=cd\) or \(cd\) with one of \(h,g\). The latter cannot pass through \(D\) on \(\Gamma_C\) against \(X\), so exact \(cd\) intervals approach \(D\) from \(C\). Translating by \(X-C\) gives exact \(ij\) intervals on the \(X\) row by the local translation of opposite-corner §1. Hence \(X\) activates \(ij\) and nothing else: an \(hg\) activation would translate to \(ij\) at \(C\), and using such simultaneous \(hg,ij\) arcs would exclude the \(cd\) approach at \(D\) by the fixed-radius test of opposite-corner §2. Further, the translated intervals \(C+u:cd,\ X+u:ij\) give \(Y+u:hg\) exactly by transversality against both rows and the singleton test. These open intervals approach \(X\) on \(\Gamma_Y\).

## 2. Assuming a dual \(C\)

Assume \(C\) activates \(ij\) as well as \(cd\). On \(\Gamma_Y\) and \(\Gamma_D\) near \(C\), the letters \(i,j\) cover: a gap would force both \(c,d\) against the center, impossible by local nonrobustness. On \(\Gamma_X\) near \(C\), \(c,d\) cover since \(ij\) cannot hold throughout an interval there. By [local duality, §1](two-shared-dual-entry.md), no punctured-near point has both letters of either activation. All three covers therefore give actual opposite arms, against \(X\) or \(Y\) as applicable. Name \(c\) the companion of \(i\) on \(\Gamma_Y\), required by the singleton test. The possibilities at \(C\) are
\[
\begin{array}{c|cc|cc|cc}
 &\Gamma_Y:i&\Gamma_Y:j&\Gamma_D:i&\Gamma_D:j&\Gamma_X:c&\Gamma_X:d\\ \hline
 +&90&270&150&330&30&210\\
 -&270&90&330&150&210&30 .
\end{array}
\]
Indeed the \(i\) arms must agree in strict sign toward \(X\), likewise \(j\); the two \(c\) arms must agree toward \(D\). Near \(Y\), \(i,d\) are confined inside the closed disk of \(C\) and \(c\) to its closed exterior for positive sign, with roles reversed for negative. Thus by (R4) the \(c,d\) cover on \(\Gamma_X\) at \(Y\) has true \(c,d\) arms respectively toward \(150,330\) for positive, \(330,150\) for negative.

At \(E\) we lack \(j\) for positive sign and \(i\) for negative: at \(C\) the corresponding arm on \(\Gamma_Y\) toward 270 enters the disk of \(E\), whereas the arm on \(\Gamma_D\) is strictly exterior to it off \(C\) by tangency. Hence \(E\) retains **both \(h,g\)** by [one-way saturation, §3](three-shared-dual-saturation.md) at \(C,Y\), where the alternative requires both \(i,j\).

The letters \(h,g\) cover near \(Y\) on \(\Gamma_C\) by (R4). They cannot also cover the short arm of \(\Gamma_F\) at \(Y\) toward 210. Indeed match this arm with the arm on \(\Gamma_C\) toward 270 by equal projection on an interior \(hg\) activation radius sufficiently near \(X\), supplied in §1. Both projections are strictly negative off \(Y\) sufficiently near it. The [two-cover splitting proof](three-shared-split-projection.md) on these two half-arcs gives the same single fixed letter on both, impossible against \(E\) by that proof's tangent comparison. In particular \(F\) cannot be high: if high it has order four, and the mixed exclusions with \(X,Y\) force \(X\)'s \(ij\) to be pure on \(X,F\). They share two including \(j\), so \(F=ijcd\); then (R4) gives the prohibited cover.

## 3. The remaining \(F\) lists

At \(F\) at least one of \(c,d\) is required, since otherwise \(ij\) would pass on \(\Gamma_X\) against \(Y\). With just one \(r\), its failure to pass against \(Y\) forces \(F=ijr\) since the only activation of \(X\) is \(ij\).

We spell out all needed covers near \(Y\) on \(\Gamma_F\).
* If \(F\) retains \(cd\), the letters \(i,h,g\) cover. Indeed exact \(cd\) intervals approach \(F\) on \(\Gamma_Y\): any sole extra letter at \(F\) belongs to \(X\) and cannot pass against it. Thus \(cd\) activates at \(Y\), so a \(cd\)-only gap on \(\Gamma_F\) near \(Y\) is impossible.
* If \(F=ijr\), then \(\bar r,h,g\) cover by complementary coverage, where bars exchange \(c,d\).

In each case the first letter of this cover lies near \(Y\) on one closed side relative to \(C\). It cannot be the inner side, for then \(h,g\) would cover toward 210. Thus \(h,g\) cover toward 30. Match this arm to the 90 arm on \(\Gamma_C\) as before, with both projections positive. Name their actual common through-letter on the two short half-arcs \(h\). No \(hg\) intervals on \(\Gamma_Y\) can approach \(E\) on its increasing side: against radii of bearing \(300+\epsilon\), small \(\epsilon>0\), the true \(h\) directions 30 and 90 have strictly opposite projections.

For negative sign this is already impossible. Indeed \(E\) cannot retain \(c\): it has \(hg\), lacks \(i\) and if it had \(c\) it would lack \(d\) by (T3) against \(Y\). Its exact \(chg\) or \(jchg\) list would force \(i,d\) coverage near \(Y\) on \(\Gamma_E\) by triple coverage or (R4), impossible toward 30 since \(i,d\) are exterior relative to \(C\). On \(\Gamma_Y\) increasing at \(E\), \(j,d\) are also absent by the actual 90 and 30 arms at \(C\) pointing away from \(E\), whereas this side enters the disk of \(C\). This forces the barred \(hg\) interval.

For positive sign \(i,d\) are inner relative to \(C\). The cover check therefore leaves only \(F=ijd\), giving exact \(id\) intervals approaching it on \(\Gamma_Y\): \(j\) cannot pass against \(X\). Together with \(ic\) at \(C\), this saturates \(i\) at \(Y\): its only possible robust neighbors are \(h,g\), so \(ig\) is robust.

But \(E\) lacks \(j\), hence is low by (T3) against \(Y\). Its \(hg\) pair gives exact \(hg\) intervals approaching \(E\) on \(\Gamma_Y\), since its only possible extra letter belongs to \(C\) and cannot pass against \(C\). Use the one-arm sign comparison as in [private tip, §2](three-shared-five-private-tip.md). At \(Y\) the true \(h\) direction 90 points toward \(X\) and away from \(E\). Applying the comparison on the two sequences of interior \(hg\) radii approaching these positions puts **all** \(g\) directions in \([210,330]\), by weak inequalities in the limit. On the \(id\) radii approaching \(F\), the true \(d\) direction 330 points strictly away, so every \(i\) direction has nonnegative projection toward \(F\). With the inner restriction relative to \(C\), this gives \([30,90]\). The two arcs are disjoint, impossible for the common limiting direction required by robust \(ig\).

This excludes duality at \(C\), leaving just one active pair at each of \(C,X\).