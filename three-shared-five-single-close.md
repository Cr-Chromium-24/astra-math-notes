# The final low end: two projections and a tangent comparison

Working mathematical manuscript. Hand proof, not peer reviewed.

Work under the assumptions of [the opposite-site proof](three-shared-five-single-opposite.md) and [the second-high-end exclusion](three-shared-five-single-half.md), in one ordinary terminal sample with (T3),(R4). Thus, in degrees,
\[
 Y=0,\quad C=e_0,\quad X=e_{60},\quad E=e_{300},\quad F=e_{120},\quad B=-C,
 \qquad T_k=e_{60k+s},\qquad A_k=C+T_k .
\]
In list notation
\[
 Y=icdhg,\quad C=ijcd,\quad X=ijhg,\quad E=jhg,\quad F=ijc,
 \qquad B=jcdh\ \text{or}\ jchg .
\]
At \(C,X\) the only activations are \(cd,ij\) respectively. At \(Y\), \(hg\) activates, \(id\) does not. We prove this last configuration impossible. The displaced-double lemma is not needed.

## 1. The endpoints of gaps of \(g\)

Near zero the positions \(A_2,A_3,A_4\) on \(\Gamma_C\) near \(X,Y,E\) have \(h,g\) coverage. Take the open set of offsets with \(g\) absent at \(A_3\). At an endpoint \(s_0\ne0\) of one of its components, interior to our parameter neighborhood, write
\[
          x'=A_2(s_0),\quad y=A_3(s_0),\quad e'=A_4(s_0),\quad B'=T_3(s_0).
\]
The site \(y\) has \(hg\) by closedness. Thus \(x',e'\) do too: a sole one would pass on \(\Gamma_C\) against \(y\), a transverse witness. Moreover \(y\) is high by persistence of the activation \(hg\) at \(Y\), using [the local rules](three-shared-active-entry.md).

This endpoint belongs to the common closure of states \(L,R\) of opposite-site §1. On the gap itself generic offsets have state \(R\), since \(L\) requires \(g\). For the other closure, \(e'\) is low because it is near \(E=jhg\). It has at most the extra letter \(j\), which cannot pass through \(e'\) on \(\Gamma_y\) against the transverse witness \(C\). Hence there are exact \(hg\) intervals on \(\Gamma_y\) approaching \(e'\), by the singleton test. Since \(e'-y=e_{300+s_0}\), translating these intervals by \(C-y\) excludes \(h,g\) at radii approaching \(300+s_0\) on \(\Gamma_C\). We avoid parallel positions. The sole activation \(cd\) occurs on exact subintervals there. By [synchronization](three-shared-five-single-tips.md) we obtain exact \(hg\) intervals at \(T_5\) for offsets approaching \(s_0\). These give state \(L\) at generic offsets since \(R\) requires \(j\) there for low \(E\).

Consequently \(B'\) is high with the same list as \(B\) by opposite-site §2. We will need one further detail when this is \(jcdh\): **\(y\) has \(i\)**. Otherwise it has exactly \(cdhg\), since it is high near \(Y\). The edge \(B'y\) shares three letters, so (R4) and the central-only test force \(g\) through \(y\) on \(\Gamma_{B'}\). This is impossible against \(x'\) or \(e'\) (their directions from \(y\) are \(60+s_0,300+s_0\), both transverse to \(B'-y=-C\) for small offsets).

## 2. The endpoint set cannot accumulate at zero

Suppose such endpoints approach zero. Take two distinct ones, giving two distinct centers \(B',B''\) on \(\Gamma_Y\), neither equal to \(B\). On each of \(\Gamma_{B'},\Gamma_{B''}\) near \(Y\), the two labels of \(Y\) missing at these centers cover, by (R4) and the central-only test. Indeed both centers are order four and their edges to \(Y\) share three.

* If \(B=jchg\), the covering pair is \(id\). Exact \(id\) continua approach \(C\) by [exact contacts, §1](mixed-activation-pinning.md), since \(cd\) activates there. Both covered circles cross \(\Gamma_C\) transversely at \(Y\), because both offsets are nonzero and small. Thus the continua sufficiently near \(C\) lie on \(\Gamma_Y\), giving exact \(id\) intervals, contrary to the [graph restriction](three-shared-five-single-graph.md).
* If \(B=jcdh\), the covering pair is \(ig\). Use exact \(ig\) continua approaching \(X\) since \(ij\) activates there. Both crossings at \(Y\) with \(\Gamma_X\) are transverse, so the same argument gives \(ig\) active at \(Y\).

For clarity, in either bullet apply [the half-cover pin, §1](three-shared-five-single-half.md) to each transverse covering arc, viewed as its two half-arcs from \(Y\). A given sufficiently close common continuum lies on one unit circle with center near \(Y\) on the first covering arc, and likewise on the second. These centers are identical since the continuum is nondegenerate, and the only common point of the two covering arcs sufficiently near \(Y\) is \(Y\) itself. Shrink to obtain exact intervals from the nondegenerate exact continua.

In the second bullet the two \(ig\) covers now split at \(Y\) by [two-cover splitting](three-shared-split-projection.md). On opposite sides of either arc the two letters are different: through occurrence of just one would contradict a transverse witness from the activation. Hence \(i,g\) have actual arms of opposite tangent directions. Against an interior \(ig\) radius not perpendicular to these directions, the [one-arm test](three-shared-five-private-tip.md) applied both ways gives opposite strict signs on the two sets of full limiting directions. No sufficiently close punctured point has both letters. But all the corresponding \(y\)'s tending to \(Y\) have both by §1. This rules out accumulation in both cases.

## 3. The tangent comparison

After shrinking, each punctured side at \(Y\) on \(\Gamma_C\) either carries \(g\) throughout or lacks it throughout and thus carries \(h\): there are no interior endpoints of the open gaps of \(g\). Both sides cannot carry the same letter against \(X\). Thus **each of \(h,g\) has an actual arm there**.

The circle \(\Gamma_C\) is externally tangent to \(\Gamma_B\) at \(Y\). Both arms are strictly outside the disk of \(B\) off \(Y\). Hence both closed hues near \(B\) are confined to the closed exterior of the disk of \(Y\). Indeed a sufficiently near point inside that disk would strictly straddle unit distance to its hue's arm between \(Y\) and a fixed noncentral arm point.

On \(\Gamma_F\) at \(B=F+e_{240}\), the increasing arm toward \(330\) enters the disk of \(Y\), so \(h,g\) are absent. The [complementary coverage](prepared-triple-rule.md) of \(F=ijc\) forces \(d\) throughout. At the adjacent positions \(F+e_{300+s}\) for all small positive \(s\), \(d\) is therefore absent by the transverse unit chord. Yet [the tangent restriction, §1](three-shared-five-single-tangent.md) gives \(d\) at precisely such positions for arbitrarily small positive \(s\), since \(E\) is low. This is the final contradiction.

This argument excludes the specified single-tip residual under (T3),(R4). It requires neither a finite set of changes nor a prohibition on emission from the five-site.
