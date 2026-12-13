# A clopen two-sided cut for large-component endpoint charges

Use the finite dense-open setting, notation, and oriented mesh conventions of [large-component literal endpoint charge](large-component-literal-endpoint-charge.md). This note removes its nontrivial **center** component premise. It also records exactly what remains available when the large-component bound is only on the single-edge cycle locus.

Let \(p\in F_i\cap F_j\) have an open arc of exact support \(ij\) on its unit circle. For every \(\delta>0\) suppose
\[
 \{z\in Z_{ij}:\operatorname{diam} C_i(z)\ge\delta\}
                  \quad\text{is locally finite},
\]
where \(C_i(z)\) is the component of the closed hue \(F_i\) through \(z\). Write \(K_i,K_j\) for the two closed hue components containing the given arc. By [the large-component cone lemma](large-component-pair-cones.md), all limiting center secants of \(i,j\) have opposite strict signs on interior radii of the arc. The [radial confinement argument](one-component-literal-pair.md) therefore places \(K_i,K_j\) on opposite weak sides of the unit circle, and the full common component \(L\) containing the arc is itself a closed arc of length at most \(60^\circ\). Suppose no subinterval of \(L\) carries a third label throughout. Its ends lie in \(Z_{ij}\) by [two-sided literal endpoints](two-sided-literal-endpoints.md).

**Theorem.** At either end \(q\) of \(L\), the total signed \(ij\) coefficient of the fine mesh in a small endpoint rectangle with the \(K_i\)-block flag is \(+1\) or \(-1\). The endpoint rectangles may be taken simultaneously, with a common relatively clopen block of \(F_i\) about \(K_i\). The precise setup is given below. When the full large-component bound holds for \(Z_i\) in place of \(Z_{ij}\), **all** conclusions of [the cited endpoint charge theorem](large-component-literal-endpoint-charge.md) follow, including the signed partners and local transfers. In the single-edge version, no such conclusion about other edges is implicit.

## 1. A transverse side cut in two parts

Translate \(p\) to zero and choose \(s(z)=\pm(|z|-1)\) with \(s\ge0\) on \(K_i\), \(s\le0\) on \(K_j\). Take the same polar rectangle around \(q\) as in [the cited endpoint argument, §1](large-component-literal-endpoint-charge.md). One radial side \(\gamma\) crosses the seam at an exact interior point \(x\), and is short enough that only \(i,j\) occur in its neighborhood. Its complementary three sides \(\beta\) miss \(K_i\cap K_j\): take a ray just beyond the end of \(L\) missing this intersection, available since the intersection lies on the circle and \(L\) is one of its components. Use nonzero cap margins at the two radial endpoints of \(\gamma\).

The side \(\gamma\) can have genuine \(j\) and \(i\) endpoints with \(s<0\) and \(s>0\), respectively. Indeed intersect its ray with the unit circles of genuine points of the other hue near the center, as in [the two-sided proof, §2](two-sided-literal-endpoints.md). The radial excess at such a point is \(x\cdot y+O(|y|^2)\) for the displaced center \(y\), giving the required signs by the uniform strict cone inequalities. Orient \(\gamma\) from negative to positive. Denote its **closed** halves by \(\gamma_-,\gamma_+\).

## 2. The two clopen flags

In a sufficiently large closed disk take a relatively clopen neighborhood \(B_i^0\) of \(K_i\) in \(F_i\). We can insist it be arbitrarily small relative to \(K_i\); in particular require \(\beta\cap B_i^0\cap K_j=\varnothing\). When treating both ends impose every condition for both rectangles. We choose the site cuts of §3 before this clopen selection. Next take a relatively clopen neighborhood \(B_j\) of \(K_j\) in \(F_j\) sufficiently small that
\[
        \beta\cap B_i^0\cap B_j=\varnothing,\qquad
        \gamma_+\cap F_i\cap B_j\subset B_i^0 .
\]
This is possible by compactness and equality of components and quasicomponents: on the positive half the only possible point of \(K_j\) is \(x\in K_i\).

Finally shrink \(B_i^0\) to a relatively clopen neighborhood \(B_i\) containing \(K_i\) and every \(\gamma_+\cap B_i^0\), with
\[
        \gamma_-\cap B_i\cap F_j\subset B_j.
\]
To justify the last cut, its prohibited compact sets are the \(\gamma_-\cap F_i\cap(F_j\setminus B_j)\). They lie entirely in \(s<0\), so miss \(K_i\). No \(F_i\) component can meet both one of them and one of the required positive-half sets: all required points except the \(x\)'s have strictly positive sign, and no component can strictly straddle against \(0\in F_i\). Thus the required and prohibited compact sets are separated component by component, giving a clopen separation. The previous positive-half inclusion still holds with \(B_i\), by the retained sets.

Triangulate with \(x\) a vertex labeled \(j\), each side a chain, and use shrinking robust charts and opposite orientations of the same edge words as in the endpoint theorem. For \(ij\)-carrying triangles, flag membership of the chart center in \(B_i,B_j\); each flag is constant on each connected group of closed carrying triangles when the mesh and chart radii are sufficiently small, by clopen separation. Along \(\gamma\) use the simple two-label paths. At each actual crossing the flags agree with the corresponding labeled vertex memberships. On the negative half the double flag is equivalent to the \(B_i\) flag; on the positive half it is equivalent to the \(B_j\) flag. Indeed a failing sequence of crossings would limit to a violation of the two inclusions by compactness and clopen separation.

Sum \(j\to i\) steps with both flags. The negative half gives zero, by counting changes of the indicator of label \(i\) in \(B_i\) from the initial endpoint to \(x\), both labeled \(j\). The positive half gives one, using the loss of the indicator of label \(j\) in \(B_j\) from \(x\) to the final \(i\) endpoint. Consecutive identical labels cannot change flags, again by clopen separation. There is no such step on \(\beta\), by the first inclusion there. The signed triangle coefficient over double-flagged triangles in the rectangle is thus \(+1\) or \(-1\) according to orientation.

## 3. Removing the auxiliary flag

For precision, use the site cuts of [the endpoint argument, §2](large-component-literal-endpoint-charge.md) with the finite set \(P=K_i\cap Z_{ij}\), or \(K_i\cap Z_i\) if its stronger hypothesis holds. Take disjoint small closed neighborhoods of the sites with each site in its interior, using the indicated rectangles at the two ends; take every graph there contained in its site's graph. Choose \(\eta>0\) below half the distances from the sites to the boundaries of their neighborhoods. Within each take a much smaller closed disk about the site, the only \(Z_{ij}\) point there on **any** \(F_i\) component of diameter at least \(\eta\). Use \(Z_i\) here too under the stronger hypothesis. Choose \(B_i^0\) so all such cycle sites of its block, of any component diameter, lie in the interiors of those disks. The same holds for \(B_i\).

If the \(B_i\)-only signed count differed from the double-flagged one for arbitrarily fine meshes, one connected group of carrying triangles flagged \(B_i\) but not \(B_j\) within the rectangle would have nonzero subtotal. It would reach the rectangle boundary by internal cancellation, and have a triangle with nonzero \(ij\) coefficient and hence chart center in the small site disk in \(Z_{ij}\). Its subsequential Hausdorff limit would be a common continuum of diameter at least \(\eta\) containing the limiting cycle site, which must be \(q\). Thus this continuum lies in \(K_j\), impossible with the missing \(B_j\) flag. This proves the stated count. The choices of initial clopen sets can incorporate all other upper bounds on their sizes in the cited endpoint proof. Its §3 now gives all the claimed continuations under the full hypothesis.

In particular for the relabeled list [229119](229119-projected-start.md), the full version applies to **every active hub-pair seam**, regardless of either center component. It also applies in the single-edge version to \(34\) once the large-component bound is checked for \(Z_{34}\).

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
