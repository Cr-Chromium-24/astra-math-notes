# True tangent comparisons even with high common tips

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the [two-shared edge classification](two-shared-edge-types.md) in a fixed simultaneously prepared sample. Assume (T), every high edge shares two labels, and **no high edge has a dual endpoint**. High equilateral triangles are allowed. In particular on a pure edge with one activation shared and the other private we direct the edge from the shared end to the private one. Every high triangle consists of three such edges in cyclic order.

Fix a private site w with list cdij and activation ij, with **cd nonrobust** at w. Let
\[
             z_r=w+n_r,\qquad |n_r|=1,
\]
be a finite collection of at least two distinct incoming neighbors (list cdhg, activation cd). The labels h,g are the two outside the list of w. Require either of the following additional properties.

* **Isolated type:** w is isolated among points carrying both c,d.
* **Wall type:** a line through w has the following property on each of its two open sides. Among the indicated neighbors on that side, at least one forces all nearby points carrying c,d to be on or inside its unit circle; at least one forces them on or outside its unit circle. The two neighbors used on a side may coincide.

The second condition is exactly the output of [private arms §2](two-shared-wall-arms.md), independent of §1 there. Angles are in degrees. Write R for the positive quarter-turn and \(R_\theta\) for rotation through \(\theta\).

**Claim.** The \(n_r\) are projectively distinct and their bearings modulo 180 lie in an interval of length strictly below 60. On lifting as \(n_r=\epsilon_r e_{\phi_r}\) within that interval, every interior exact ij activation radius a not parallel to any of the \(n_r\) has
\[
                           a\cdot R e_{\phi_r}
\]
of a single strict sign for all r.

## 1. At least one tangent arm

At w the opposite tangent sectors perpendicular to any interior ij activation radius are pure c and d, in some order: the pair cd is nonrobust, so use [active-pair deletion](active-pair-deletion.md). Fix one such radius avoiding the finitely many parallels to the \(n_r\). The two sectors give fixed opposite strict comparisons toward every \(z_r\). Thus the pattern of nonzero projections of any true c direction toward the \(n_r\) must agree with that of the c sector, by nonstraddling on the c component through w. True d directions must give the opposite pattern. We call a limiting direction true when it comes from the closed component through w.

For each of the two tips
\[
                          y=w+R_{\pm60}n_r
\]
we get a true c or d direction perpendicular to \(y-w\), up to choice of sign. A low tip has cofinal exact ij arcs on \(\Gamma_w\) by the directed common-tip test, so take limits of the tangent sectors just used. These directions are true because each open sector extends to w, and one can use arbitrarily short displacements in the same component.

A high tip has list ijhg and sole activation hg by the cyclic triangle. On \(\Gamma_y\) near w at least one of c,d is compulsory: an open gap with only i,j would activate ij at y. In the isolated case each punctured side thus has one fixed c or d. In the wall case, if neither side has such a through-arm then cd doubles accumulate from both sides, since absence of doubles along a short punctured interval gives one constant label by connectedness. Take the inward-restricting neighbors on the two open sides of the line. The two opposite limiting directions of the doubles must project nonnegatively toward each of these neighbors, hence perpendicularly. Both neighbors must then lie on the line through w,y. Neither can be y, whose list differs. There is only one remaining position on that line, impossible for neighbors on opposite sides. This proves the assertion at a high tip as well.

Consequently the two directions \(R_{30}n_r,R_{-30}n_r\), up to signs, each give one of the fixed sign patterns, restricted to nonzero projections. Their projections on \(n_r\) itself are both positive in the displayed orientations. Hence they give the **same** pattern there and wherever both are nonzero. This rules out any separation strictly between 60 and 120.

## 2. Equalities

Ordinary separation 60 is impossible because the two incoming sites would be unit neighbors with identical lists. At separation 180 take one tip on each side's list of tips, choosing a pair of tips 60 apart. Both cannot be high, since high tips all have list ijhg. From the low one we have cofinal exact ij arcs at w. [Private translation](two-shared-private-pairs.md) to the other incoming center gives cd at a tip of that other edge: explicitly, for \(n_2=-n_1\) and \(b=R_{\pm60}n_1\) the location is \(w+n_2+b\), with \(n_2+b=R_{\mp60}n_2\). But that tip already carries ij, impossible whether low or high.

For separation 120 put \(w=0,n_1=e_0,n_2=e_{120}\). The tips \(y_2=-n_2=e_{300}\) and \(y_3=-n_1=e_{180}\) must be high. Otherwise their cofinal ij arcs translate to cd arcs approaching w on the opposite incoming circle, contradicting nonrobustness of cd at w. The tip at 60 supplies the true-direction comparison of §1, with tangent line of bearing −30. Thus the signs of the c sector toward the two incoming sites are opposite. Name c positive toward \(n_1\) and negative toward \(n_2\); d is the reverse.

On \(\Gamma_{y_2}\) near w, c,d cover. On the side toward 210 neither hue can have a through-arm. Such a c arm would project negatively toward \(n_1\). Such a d arm would lie strictly outside the unit disk of \(n_2\) off w, by external tangency, yet d has a strict inward comparison toward \(n_2\). Therefore cd doubles approach w with limiting direction 210. Likewise on \(\Gamma_{y_3}\) toward 270 a d arm would project negatively toward \(n_2\), and a c arm would be strictly outside the unit disk of \(n_1\). Thus cd doubles approach also toward 270.

This already contradicts isolation. In the wall case every inward-restricting neighbor must have bearing in \([180,300]\) by these two limiting directions. The endpoints are the two high tips themselves. The open portions \((180,240)\) and \((240,300)\) are ruled out by separation strictly between 60 and 120 from \(n_2\) and \(n_1\), respectively. Only 240 is left, impossible for the two open sides. This finishes the equality tests.

## 3. Coherent lifts

All separations modulo 180 are now nonzero and below 60. Lift within 60 on either side of one chosen bearing; any span at least 60 but below 120 would contradict the pairwise bound. On such a lift the directions at ±30 from \(e_{\phi_1}\) project positively on all \(e_{\phi_r}\), by the strict width bound. By §1 at least one of those directions, up to sign, is true for c or d. Consequently the two opposite pure tangent sectors for any interior activation a avoiding the finitely many parallels give a fixed strict projection sign across the whole lift, one sign for c and the opposite for d. Since these are the sectors of \(\pm Ra\), this is exactly the final assertion.

*Independently checked AI-assisted working proof; not peer reviewed.*
