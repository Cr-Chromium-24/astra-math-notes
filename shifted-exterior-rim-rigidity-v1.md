# A rigid three-hue pattern cannot stop across fifteen shifted rims

In a fixed proper dense-open sample, take \(Y=0,\ P=e_0\), and a finite family of different centers \(p_t=e_t\), where \(e_t=(\cos t,\sin t)\); all shifts are sufficiently close. Suppose the unit circle \(\Gamma_{p_t}\) of every selected center is covered by the same three closed hue supports \(f,g,h\). No condition on other labels or on the rest of the plane is needed beyond the proper sample's [closed-hue nonstraddling](equal-four-1-contacts.md): a connected subset of a closed hue cannot contain points both strictly nearer and strictly farther than one from a closed point of that hue. In particular an actual short through-arc precludes a transverse same-hue unit witness.

Use the six regularly spaced phases \(z_{t,k}(u)\) below. A prescribed rigid pattern is a six-tuple of period three with all three hues distinct in each period. Suppose there is one common nonempty open phase interval on which the prescribed hue is present at every vertex on every selected rim. Further suppose there is a common barrier phase to its left where the pattern fails on every rim, and that the closed span from barrier to seed is contained in a compact subinterval of \((-\pi/3,0)\). Then at most fourteen sufficiently close selected rims can obey these assumptions. The right-barrier version on a compact subinterval of \((0,\pi/3)\) holds as well. The following argument allows arbitrary additional exterior memberships at boundary phases, and requires neither actual continuous variation of the chosen center set nor presence of an entire interval of exact triple centers.

## 1. Uniform phase maps and true-arc exclusion

Put \(S=\pi/3\). Write the six vertices at phase \(u\) of the circle centered at \(p_t\) as
\[
 z_{t,k}(u)=e_t\bigl(P+e_{kS+u}\bigr),\qquad k\in\mathbb Z/6 .
\]
Here multiplication by \(e_t\) denotes planar rotation. Consecutive vertices on one rim have distance one. Write \(\sigma\in\{+1,-1\}\). For any two nearby shifts \(t,s\), and any \(u\) in a fixed compact phase interval containing the intervals used below, there is a unique nearby phase
\[
 v=\Phi^\sigma_k(u,s-t)
 \quad\hbox{with}\quad
 |z_{t,k}(u)-z_{s,k+\sigma}(v)|=1,\qquad
 \Phi^\sigma_k(u,0)=u .
\]
Indeed rotate by \(-t\) and use the implicit function theorem on the squared-distance equation. If \(\theta=kS+u\) and \(d=s-t=0,\ v=u\), the difference of the two endpoints in that equation is \(e_{\theta+\sigma S}-e_\theta=e_{\theta+2\sigma S}\). The derivative in \(v\) is \(2\sin(\sigma S)=\sigma\sqrt3\), uniformly nonzero. Compactness and the finite index set give a uniform neighborhood, with \(\Phi\) smooth and strictly increasing in \(u\) (its \(u\)-derivative starts at 1). Reversing the two endpoints gives the inverse map, \(\Phi^{-\sigma}_{k+\sigma}(\,\cdot\,,-d)\), on the corresponding local ranges. Also, with uniform constants,
\[
 |\Phi^\sigma_k(u,d)-u|\le K|d|,
 \qquad
 \Phi^\sigma_k(u,d)=u+dD^\sigma_k(u)+O(d^2),
 \qquad
 D^\sigma_k(u)=-1-\frac{\sin(kS+u+2\sigma S)}{\sin(\sigma S)} .
\]
For the formula, the derivative in \(d\) of the squared difference at the base point is \(2e_{\theta+2\sigma S}\cdot J(P+e_{\theta+\sigma S})\), where \(J\) denotes positive right-angle rotation. Division by the \(v\)-derivative with negative sign gives \(D^\sigma_k\). The \(O(d^2)\) is uniform by compact \(C^2\) bounds, not merely a separate expansion at each phase. The functions \(D^\sigma_k\) are uniformly Lipschitz, and
\[
             \max_k D^\sigma_k(u)-\min_k D^\sigma_k(u)\ \ge 2 .
\]
Indeed a set of six angles spaced by \(S\) has a sine at least \(\cos(S/2)=\sqrt3/2\) and a sine at most its negative.

The nonzero distance derivative also says that a closed witness at one endpoint is transverse to the other endpoint's rim. If a hue holds on a true through-arc at that other endpoint, it cannot hold at the witness: the two sides of the through-arc give opposite strict signs and contradict nonstraddling. This is the geometric exclusion below. A pointwise closed unit edge **without** the through-arc is not forbidden.

## 2. The phase-endpoint argument

Use only the exterior palette \(f,g,h\), which covers each selected full rim by the \(cde\) exact-triple rule. Let \(\tau=(\tau_0,\ldots,\tau_5)\) be a pattern of period three which uses the three different exterior hues in every three consecutive positions. A rigid phase interval means that \(\tau_k\) holds at \(z_{t,k}(u)\) for each \(k\) and every phase in that interval. On an open rigid interval these exterior memberships are actually unique: the two different other hues there are forbidden by the true arcs at the neighboring vertices on the same circle.

Suppose each of at least fifteen distinct sufficiently close shifts has the same nonempty open rigid seed interval. Suppose we seek its left endpoint, and a fixed barrier phase \(L\) below the seed rules out this rigid pattern on every selected rim. Assume the closed interval from \(L\) to the seed lies in a compact subinterval of \((-S,0)\). The right-end version with interval compactly in \((0,S)\) is given below.

Fix \(b\) in the interior of the common seed, leaving a positive seed margin on both sides. Let \(a_t\) be the infimum of all \(a\in[L,b]\) for which all six prescribed memberships hold throughout \([a,b]\). The set is nonempty. The defining condition persists at the infimum by closedness of membership and an increasing union of intervals toward it, so \([a_t,b]\) is rigid. Since the full pattern fails at \(L\), necessarily \(a_t>L\). All endpoints stay uniformly away from \(b\) by the seed margin. The fixed compact phase bounds keep every \(a_t\) away from multiples of \(S\).

The endpoints are uniformly Lipschitz on the selected shifts. To see this, any phase \(u>a_t+K|s-t|\) through \(b\) on rim \(s\) has both unit neighbors on rim \(t\) at phases within \(K|s-t|\) of \(u\), at indices \(k-1,k+1\). For \(s,t\) sufficiently close these phases are strictly after \(a_t\) and before the end of the seed extension above \(b\). The two true arcs forbid the two hues other than \(\tau_k\) at \(z_{s,k}(u)\), so the full exterior cover forces \(\tau_k\). This applies to each \(k\); closedness at the lower endpoint gives \(a_s\le a_t+K|s-t|\). Reverse source and receiver to get \(|a_s-a_t|\le K|s-t|\). All bounds are uniform over the finite family; no phase endpoint for intervening nontriple centers is assumed.

For a **fixed** rim, there are phases arbitrarily close to \(a_t\) from the left with at least one prescribed membership missing, otherwise the left endpoint was not minimal. Missing membership is an open phase condition. Delete the relative boundaries of the finitely many closed exterior memberships, for all six vertices; their complement is dense and relatively open. Thus one can choose generic phases increasing to \(a_t\) with some prescribed membership missing. On such a phase all memberships used are locally constant, so a choice of one exterior hue at each vertex is an ordinary proper coloring of that six-cycle: a shared chosen hue at neighbors would contradict the through-arc exclusion. By a finite subsequence choose one fixed coloring \(\chi_t\ne\tau\) along phases tending to the endpoint. At \(a_t\) its memberships all hold by closedness, **possibly together with the old memberships**. There is no assumption of a constant nonrigid interval up to the cut, or of singleton endpoint lists.

In this proper coloring \(\chi_t\), every changed vertex \(k\) takes exactly one of \(\tau_{k+1},\tau_{k-1}\). Point from \(k\) to that neighbor. It must also be changed or the new same-hue edge would violate properness. Following arrows in the finite changed set gives either a mutual swap on an adjacent pair \(k,k+1\), or a directed six-cycle with sign \(\sigma\), in which \(\chi_t(k)=\tau_{k+\sigma}\) for every \(k\). Assign the rim one such event type. There are six swap types and two synchronous-rotation types.

A boundary witness gives the key inequality. If \(\chi_t(k)=\tau_{k+\sigma}\), then for every other selected shift \(s\),
\[
                        \Phi^\sigma_k(a_t,s-t)\le a_s .                 \tag{*}
\]
Otherwise the unit image is strictly inside the rigid part of rim \(s\) at index \(k+\sigma\), where that hue holds through. The image is below \(b\) by the uniform seed margin and smallness of the shifts. Its closed witness \(z_{t,k}(a_t)\) then contradicts transversality. Equality in (*) is allowed as a pointwise closed edge. This is why no assumption about through behavior at the cut itself was needed.

**Swap capacity two.** If \(t,s\) have the same adjacent swap \(k,k+1\), use (*) from \(t,k\) to \(s,k+1\), and from \(s,k+1\) to \(t,k\). The inverse increasing maps make the two inequalities equality:
\[
        |z_{t,k}(a_t)-z_{s,k+1}(a_s)|=1.
\]
For three shifts of this type, all three \(k\)-sites would be unit from all three \(k+1\)-sites, including the within-rim pairs. The sites within each family are distinct: distinct center rims meet only at \(Y=0\) and \(p_t+p_s\); the compact phase bounds keep every switch vertex uniformly away from \(Y\) and its own \(2p_t\), and \(p_t+p_s\) tends to \(2p_t\) as the shifts approach. But two distinct unit circles have at most two intersections. A swap type therefore has at most two occurrences.

**Rotation capacity one.** Suppose \(t<s\) have the same synchronous sign \(\sigma\), and write \(d=s-t>0\). By (*) for all six indices, then the uniform expansion, 
\[
 \frac{a_s-a_t}{d}\ \ge\ \max_k D^\sigma_k(a_t)-C d .
\]
Using (*) in the reverse direction for the same sign gives
\[
 \frac{a_s-a_t}{d}\ \le\ \min_k D^\sigma_k(a_s)+C d .
\]
The endpoint Lipschitz bound and uniform Lipschitz bound of the \(D_k^\sigma\) show that the right upper bound differs from \(\min_kD^\sigma_k(a_t)\) by at most a fixed multiple of \(d\). It conflicts with the spread at least 2 for all sufficiently close shifts. A rotation type therefore occurs at most once.

Thus at most \(6\cdot2+2=14\) sufficiently close distinct exact center rims can have the seed and barrier. Fifteen are impossible. The right-end version follows by replacing phase \(u\) by \(-u\): the branch functions become \(-\Phi^\sigma_k(-u,d)\), still increasing and mutually inverse on reversed pairs; their first-order functions change sign at the corresponding argument, so retain the uniform spread. The same proof applies and does not compare events across the phase \(0\).

AI-assisted research note, independently checked and not peer reviewed. Part of the [planar unit-distance six-color problem](https://www.erdosproblems.com/508).
