# Opposite half-covers rule out the second high end

Working mathematical manuscript. Hand proof, not peer reviewed.

Work in the same [opposite-site setting](three-shared-five-single-opposite.md), including ordinary terminality, (T3),(R4). With angles in degrees let
\[
 Y=0,\ C=e_0,\ X=e_{60},\ E=e_{300},\ F=e_{120},\ G=e_{240},
 \qquad T_k=e_{60k+s},\quad A_k=C+T_k,\quad Z_k=X+T_k.
\]
In list notation \(Y=icdhg,\ C=ijcd,\ X=ijhg,\ F=ijc\), and \(E=jhg\) or \(ijhg\).

**Claim.** The second high alternative \(E=ijhg\) is impossible.

## 1. A half-cover pin

Let a pair \(i,d\) be robust at \(C\): nondegenerate compact connected sets in their common closed supports occur arbitrarily near \(C\). There is **at most one** point \(y\in\Gamma_C\) admitting two smooth regular half-arcs starting at \(y\) such that

* at every sufficiently near punctured point on either half-arc \(i\) or \(d\) occurs;
* the outgoing tangents have strictly opposite projection signs toward \(C\).

Indeed write the half-arcs as \(p_r(t)\) for \(t\ge0,\ p_r(0)=y\), shrinking so the squared-distance derivatives relative to all points near \(C\) are strictly of opposite signs, bounded off zero. For any common continuum \(K\) sufficiently near \(C\), if \(|v-y|\equiv1\) on \(K\) it lies on \(\Gamma_y\). Otherwise take \(v\in K\) with a strict comparison and choose the half-arc on which the distance from \(v\) crosses one at some small \(t>0\). Such a crossing exists by the uniform derivative bound (first fix a short positive length, then take \(K\) sufficiently near \(C\)). Its location tends uniformly to the initial point as the neighborhood of \(C\) shrinks.

At that crossing all \(w\in K\) have distance one too. Any strict inequality at \(w\) would persist upon a small change of the positive parameter giving the opposite strict inequality at \(v\). This excludes both \(i,d\) there by [nonstraddling](equal-four-1-contacts.md), impossible. Thus \(K\) again lies on a unit circle with center tending to \(y\). A nondegenerate continuum determines its unit-circle center uniquely. Applying the same continua at two proposed points and passing to the limit proves uniqueness.

## 2. The two synchronized returns

Assume \(E=ijhg\), so \(G=ijc\) by [the graph restriction](three-shared-five-single-graph.md). Use the naming and the two states of the opposite-site proof. For generic small nonzero \(s\), in state \(L\) we have \(g\) at \(A_3\); in state \(R\) we have \(c\) at **both**
\[
                         X+T_3,\qquad E+T_3 .
\]
The second row is by reflection, since \(j\) at \(T_3\) determines the state. The positions \(A_2,A_3,A_4\) on \(\Gamma_C\) have \(h,g\) coverage near \(X,Y,E\).

Consider any sufficiently small \(s_0\), possibly zero, at which \(y=A_3(s_0)\) has both \(h,g\), and with a whole one-sided interval from \(s_0\) on which \(A_3\) lacks \(g\). Then \(x'=A_2(s_0)\), \(e'=A_4(s_0)\) both have \(h,g\) by the cover, since a sole one would pass against the transverse witness \(y\). On that interval the two displayed rows have \(c\) by generic density and closedness. Write \(z=X+T_3(s_0),\ w=E+T_3(s_0)\). Their unit displacements from \(y\) are **fixed**:
\[
                         z-y=e_{120},\qquad w-y=e_{240}.
\]

If the interval lies above \(s_0\), the actual \(c\) arms at \(z,w\) point at \(270+s_0\), strictly toward \(y\) at \(z\) and away at \(w\). Thus near \(y\) the full \(c\) support is inside the closed disk of \(z\) and outside the open disk of \(w\). In particular \(c\) is absent on the two short half-arcs from \(y\)
\[
 \Gamma_{x'}:\ 330+s_0,\qquad \Gamma_{e'}:\ 210+s_0
\]
where the indicated numbers are tangent bearings. Indeed \(x'-y=e_{60+s_0},\ e'-y=e_{300+s_0}\); the first tangent points away from \(z\), the second toward \(w\). For an interval below \(s_0\), add \(180\) to all arm bearings and reverse both radial restrictions; the absence persists on the reversed half-arcs.

On each of these half-arcs \(i,d\) cover. For sufficiently near \(Y\), \(j\) is absent, and a list confined to \(hg\) would be impossible: a singleton faces the center of the half-arc, and an exact \(hg\) list needs a robust edge despite local nonrobustness by the activation at \(Y\). The two outgoing directions have strictly opposite projections toward \(C\), of bearing \(s_0\) from \(y\). The pair \(id\) is robust at \(C\) since \(cd\) activates and \(d\) has robust degree at least two. Therefore §1 allows at most one such \(y\).

## 3. No escape by accumulation

At \(s_0=0\) the same half-arcs are on \(\Gamma_X,\Gamma_E\), where \(c,d\) cover near \(Y\) by (R4) and the central-only test. Both would then carry \(d\) throughout, impossible by the opposite projections toward \(C\), a witness of \(d\).

However \(A_3\) lacks \(g\) on open intervals arbitrarily near zero: otherwise it would pass through \(Y\) against \(X\). Take the open set of such offsets in a small interval about zero. It omits zero, and every interior endpoint of a component has both \(h,g\), by closedness and coverage. No component can have endpoint zero by the preceding paragraph. Therefore there are infinitely many distinct nonzero endpoints tending to zero, contrary to §§1–2. This excludes the second high end and gives \(E=jhg\).

The two half-arcs in §1 need not be parts of a single curve. We did not infer an actual arm from cofinal windows, nor require the changes to be isolated.
