# Splitting two covers through an activated point

Working mathematical manuscript. Hand proof, not peer reviewed.

Use six open hues in the plane, disjoint with dense union, each avoiding distance one. Lists are by closed support. A pair \(h,g\) at \(Y\) is active if there is an open interval on the unit circle \(\Gamma_Y\) with exact list \(hg\). No terminality is needed here.

## 1. The projection test on two germs

Suppose two smooth arcs through \(Y\) have distinct tangent lines and are both covered near \(Y\) by \(h,g\): at least one of these letters is present, possibly with other labels. Suppose \(hg\) is active at \(Y\). Then on each of the four sufficiently short punctured sides, exactly one of \(h,g\) occurs, and that choice is constant.

Indeed take an interior radius \(n\) of the activation interval not perpendicular to either tangent. Near \(Y\), a point \(x\) of the closed \(h\) support and a point \(z\) of the closed \(g\) support with \(x\cdot n=z\cdot n\) must coincide, by [projection comparison, §2](five-cusp-projections.md). To recall the argument, for distinct such points their unit circles intersect transversely at
\[
                 (x+z)/2+n\sqrt{1-|x-z|^2/4}.
\]
This lies near \(Y+n\) in a ball allowing only \(h,g\). On the arc of \(\Gamma_x\) here \(g\) is compulsory against \(x\), as a singleton \(h\) is impossible at distance one from its closed support. This through-arc contradicts the transverse \(g\) witness \(z\), by [nonstraddling](equal-four-1-contacts.md).

Each arc projects locally homeomorphically to an interval through \(Y\cdot n\). Match their points at a common sufficiently close noncentral projection. These points are distinct, so by the projection comparison their choices must be exclusive and identical. Closedness and connectedness prove the assertion, without assuming any prior isolation or regularity of the changes of letter.

## 2. The common-corner obstruction

In degrees set
\[
 Y=0,\qquad X=e_{60},\qquad C=e_0,\qquad F=X-C=e_{120}.
\]
Suppose \(hg\) is active at \(Y\) and both letters occur at \(X\). If \(\Gamma_C,\Gamma_F\) both have \(h,g\) coverage near \(Y\), then after naming, \(h\) holds on the arms from \(Y\) toward 90 and 30, \(g\) toward 270 and 210. In fact the opposite arms on either circle need opposite letters by the transverse witness \(X\); the choices pointing toward \(X\) must agree for the same reason.

In particular **neither \(E=C-X\) nor \(B=-C\) can have \(g\)**. At \(E\), the 270 arm points strictly toward \(E\), but the 210 arm lies on \(\Gamma_F\), which is externally tangent to \(\Gamma_E\) at \(Y\) and strictly exterior off \(Y\). The two comparisons strictly straddle. For \(B\) use the 210 arm toward it and the 270 arm on \(\Gamma_C\). This calculation is why two opposite corner covers are stronger than a single radial comparison.