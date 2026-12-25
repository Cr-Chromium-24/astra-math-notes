# Pair-support nonstraddling, triple-continuum propagation, and separated mixed anchors

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This combines two related advances over the independently passed mixed-anchor theorem: a local geometric cone lemma that removes unit-circle-arc exceptions without assuming map regularity, and a separated-boundary-anchor theorem in the resulting nonstraddling branch. It does not prove global six-color impossibility.

## 1. Setup

Let \(V_1,\ldots,V_6\) be disjoint open unit-independent sets with dense union, \(H_i=\overline{V_i}\). By the previous closure-respecting transfer these can be realized as the exact closed essential supports of a weak measurable coloring if an arbitrary proper six-coloring exists. As before no point of \(V_i\) is unit distance from any point of \(H_i\), by approximating the latter and translating the former. Each connected subset of \(H_i\) has diameter at most one, by the intermediate value of distances and the preceding exclusion.

For a pair of labels \(b,c\), write \(P=H_b\cap H_c\) and let \(Z=L_3=\{x:x\text{ belongs to at least three }H_i\}\). The set \(Z\) is closed. If there is no nondegenerate common triple-support continuum, then \(Z\) is totally disconnected and zero-dimensional, by the same finite closed-union/continuum Baire argument used for \(L_4\) in closed-support-continua-obstructions.md. We will also use a localized version on one compact connected subset of \(P\), not require global zero-dimensionality.

Recall the compact continuum boundary-bumping fact: every nonempty relatively open subset of a nondegenerate compact continuum contains a nondegenerate subcontinuum. A short proof using components equal to quasi-components in a compact Hausdorff space was provided in Section 3 of the cited closed-support manuscript. Consequently a finite closed union of sets containing no nondegenerate subcontinua cannot contain a nondegenerate compact connected subset: relative Baire gives a piece with nonempty interior and boundary-bumping gives a contradiction.

## 2. Exact pair at one endpoint forces a forbidden direction cone at the other

**Local cone lemma.** Suppose \(p\in P\), \(|p-q|=1\), and the exact closed support palette at \(q\) is \(\{b,c\}\). Then in a sufficiently small neighborhood of \(p\), the common-pair set \(P\) is contained in \(Z\).

In fact set \(u=q-p\), \(|u|=1\), and \(v=Ju\) (quarter-turn). Choose a radius \(\eta>0\) so \(B(q,\eta)\) is disjoint from all other closed supports; it is covered by \(H_b\cup H_c\). There are \(\epsilon>0\) and an open double cone of directions about \(v,-v\) such that distinct \(x\in H_b\cap B(p,\epsilon)\), \(y\in H_c\cap B(p,\epsilon)\) can never have difference direction in this cone. To see this, the two unit circles centered at distinct \(x,y\) close to \(p\) intersect at
\[
\frac{x+y}{2}\ \pm\sqrt{1-|x-y|^2/4}\ J\frac{x-y}{|x-y|}.
\]
Choose \(\epsilon\) and the cone aperture sufficiently small that \(0<|x-y|<2\) and one sign gives a point of \(B(q,\eta)\), by the midpoint, length and direction bounds. Approximate \(x,y\) by \(x_n\in V_b,y_n\in V_c\). Since the original pair is distinct, the appropriate transverse circle intersection \(z_n\) converges to that intersection and lies in \(B(q,\eta)\) for all sufficiently large \(n\). The point \(z_n\) is unit distance from the two actual open-hue points \(x_n,y_n\). Open-to-closure exclusion gives \(z_n\notin H_b\cup H_c\), contradicting the coverage of \(B(q,\eta)\). This proves the uniform forbidden double direction cone; it is not inferred from closure/closure incompatibility alone.

For \(z\in P\cap B(p,\epsilon)\), take every sufficiently small nonzero displacement \(tv\) staying inside \(B(p,\epsilon)\). If \(z+tv\in H_b\), use \(z\in H_c\) in the forbidden-cone statement; if it is in \(H_c\), use \(z\in H_b\). Both are impossible. Therefore these displaced points belong to the union of the other closed supports. Taking \(t\to0\), that finite union is closed, so \(z\in Z\).

As an ancillary consequence, the common-pair locus there has no two distinct points with a difference in the forbidden double cone; projection on the \(u\)-coordinate is injective with a Lipschitz inverse. We do not need this regularity beyond the above containment in \(Z\).

**Continuum propagation.** If \(p\) belongs to a nondegenerate compact connected subset \(C\subset P\) and \(q\) is an exact-pair point at unit distance, then \(C\) contains a nondegenerate common triple-support subcontinuum arbitrarily near \(p\). Indeed by boundary-bumping there is a nondegenerate compact subcontinuum of \(C\) in each sufficiently small neighborhood of \(p\). The local cone lemma puts it in the finite union \(\bigcup_{i\notin\{b,c\}}(H_i\cap P)\). Relative Baire and boundary-bumping then find a nondegenerate subcontinuum within one fixed third support \(H_i\). In particular, if \(C\cap Z\) contains no nondegenerate subcontinuum, then no point of \(C\) has a unit partner anywhere with exact pair \(\{b,c\}\).

This also eliminates a potential unit-circle-arc exception: if a nondegenerate common-pair continuum \(C\) contains \(p\) and a different common-pair continuum contains an arc on the unit circle centered at \(p\), then either that arc contains a nondegenerate common triple-support subcontinuum, or it has an exact-pair point \(q\). In the latter case the preceding propagation applies to \(C\). In particular both scenarios are impossible in the branch where neither nondegenerate continuum contains any common triple-support subcontinuum. No Jordan-arc or forbidden-unit-arc assumption on the original coloring is used.

## 3. Local metric nonstraddling

**Theorem.** Let \(C,D\subset P\) be nondegenerate compact connected sets, neither of which contains a nondegenerate subcontinuum lying in any third support. Then their pairwise distance range does not strictly straddle one:
\[
\max_{x\in C,y\in D}|x-y|\le1
\quad\text{or}\quad
\min_{x\in C,y\in D}|x-y|\ge1.
\]

First, \(C\cap Z\) and \(D\cap Z\) are compact totally disconnected sets by the finite closed-union fact in Section 1. Their complements in \(C,D\) are dense by boundary-bumping. By the propagation result, a unit pair between these continua cannot have either endpoint in \(P\setminus Z\) (apply it with the nondegenerate continuum on the other side). If some fixed \(x\in C\) has distances to two points of \(D\) strictly straddling one, those two signs persist on a relative neighborhood of \(x\) in \(C\). Choose \(x'\in C\setminus Z\) there; connectedness of \(D\) produces a unit partner, contradiction.

If no such fiber straddles, every \(x\in C\) has either all distances to \(D\) at most one or all at least one. These two conditions define closed subsets of \(C\). If global cross distances include both a value strictly below and one strictly above one, both subsets are nonempty. Connectedness gives a point in their intersection, so all of \(D\) lies on the unit circle about it. Choose any \(y\in D\setminus Z\), again a forbidden exact-pair unit partner. This proves the theorem, including the possible endpoint equalities. It also proves the global alternative: either a nondegenerate common triple continuum exists, or all pairs of nondegenerate compact common-pair continua have the stated metric nonstraddling property. This local proof does not need product-continuum separator theory.

The property is weaker than elimination of short relays: three small separate continua with adjacent cross distances all below one and outer cross distances all above one are not ruled out by its abstract metric statement. It also does not imply local finiteness of common-pair components.

## 4. Application context: the mixed-anchor disk and alternative branch

Let \(C_0\subset\bigcap_{i\in A_0}H_i\) be a nondegenerate connected common triple continuum not contained in a unit circle, with \(|A_0|=3\). Choose \(p\in C_0\) outside \(L_4\), possible since \(L_4\) is totally disconnected by the independently checked closed-support manuscript. Then \(p\)'s exact support palette is \(A_0\). Let \(B=[6]\setminus A_0\) and \(D=\mathbb R^2\setminus\bigcup_{i\in A_0}H_i\), the maximal open three-hue complementary domain.

Use the previous independently passed annular degree and mixed-anchor results (annular-degree-component-anchoring.md and annular-mixed-anchor-visible-excision.md). They supply a smooth radial loop \(\gamma(t)=p+R(t)e^{it}\subset W(C_0)\subset D\), arbitrarily C¹-close to the unit circle, its bounded closed radial disk \(Q\), forward unit successor \(T\) with lift satisfying
\[
T^6(t)<t+2\pi
\]
uniformly, and thus mean step \(\rho<1/6\) for any invariant probability. Choose closeness sufficiently strong that the small invisible core about \(p\) misses every complementary pair support and that \(Q\) lies within distance strictly less than two of \(p\). Further choose uniform step bounds
\[
0<a_-<T(t)-t<a_+<2\pi/3,\qquad a_+<2a_-,
\]
possible with both bounds close to \(\pi/3\).

For a pair \(b,c\in B\), put \(K=P\cap Q\), \(U\) the visible portion of \(D\), \(A'=K\setminus U\). The invisible-core guard ensures every point of \(A'\) actually belongs to a source support \(H_i,\ i\in A_0\). The mixed-anchor theorem gives at least three distinct nondegenerate components of \(K\) meeting \(\gamma\) and \(A'\), without an a priori separated-boundary assertion.

If any nondegenerate compact connected subset of \(K\) belongs to a third support, that third hue cannot be the remaining complementary hue: a common triple continuum of palette \(B\) within \(Q\) would be at distance less than two from \(p\in C_0\), contradicting the previously checked complementary common-triple continuum separation theorem. It must therefore be a source hue, yielding a genuinely mixed nondegenerate common triple continuum \(H_b\cap H_c\cap H_i\) in the disk. This is one alternative.

In the other alternative, no nondegenerate common mixed triple continuum occurs in \(K\); all its nondegenerate components satisfy the hypotheses of Section 3, and any two of them are metrically nonstraddling. We prove a stronger separated-anchor result in this branch.

## 5. Compact angular span set and unit-step disjointness

Let
\[
E=\{t\in\mathbb R/(2\pi\mathbb Z):bc\in\Gamma_{\gamma(t)}\}
\]
for the three-hue domain \(D\). It is compact, its points belong to \(K\) under \(\gamma\), and \(E\cap T(E)=\varnothing\) by the local same-edge unit theorem. All limit points of the sequence of edge-midpoint preimages of the refined continuous projections \(f_n\) are in \(E\). These facts are from the earlier projection proof, not a generic angular approximation.

For every connected component \(C\) of \(K\) with nonempty \(E_C=\{t\in E:\gamma(t)\in C\}\), take its closed short angular hull \(I_C\), a singleton if \(E_C\) has one point. It is well-defined with length at most \(a_+<2\pi/3\). Indeed all pair distances in \(C\) are at most one, so all shorter angular pair distances in \(E_C\) are at most \(a_+\) by the forward/backward threshold description. Any subset of the angular circle with pairwise shorter angular distances at most \(a_+<2\pi/3\) lies in a closed arc of length at most \(a_+\): pick one point as zero, lift all the others to \([-a_+,a_+]\); if the extrema have difference larger than \(a_+\), the pairwise property would force difference at least \(2\pi-a_+>2a_+\), impossible. Thus the short lift has width at most \(a_+\), and the minimal such arc (extrema of the compact angular points) is unique for nonempty sets of width strictly less than \(\pi\). Its endpoints lie in \(E_C\). If it is nondegenerate, let its endpoints be \(t_1<t_2\) in a short lift, then \(t_2<T(t_1)\) by the same-edge unit theorem at the endpoints.

Let \(L=\bigcup_C I_C\) over all the components with nonempty \(E_C\). This union is compact despite possible infinitely many components. To see this, for a sequence of points in such arcs, select the two endpoints of each arc and use compactness of \(E\) and the bounded short lift lengths to pass to convergent subsequences of endpoint pairs and intermediate points in compatible lifts. Pass also to a Hausdorff convergent subsequence of the corresponding compact continua \(C\), possible in the hyperspace of nonempty compact subsets of \(K\). Its limit is connected (disconnected compact limit with separated pieces would disconnect all sufficiently close approximants), and lies in \(K\). The limiting endpoints thus belong to the same component of \(K\); the limiting intermediate angle lies in its short arc, including the case of a collapsed singleton. So \(L\) is closed and hence compact.

**Disjointness:** \(T(L)\cap L=\varnothing\).

First suppose \(t\) is strictly interior to a nondegenerate \(I_C=[t_1,t_2]\). The shifted open interval \((T(t_1),T(t_2))\) lies in \(W(C)\) under \(\gamma\), by the strict distance straddling computation in Section 5 of the preceding anchoring manuscript: distances to the endpoint at \(t_1\) are greater than one and to that at \(t_2\) less than one. Hence no actual point of \(P\) is on this open shifted interval. If \(T(t)\) were an endpoint of any \(I_F\), it would be in \(E\subset P\), impossible. If it were strictly interior to another angular hull \(I_F\) (possibly \(F=C\)), that hull's endpoints \(s_1<s_2\) in consistent short lifts must bracket the entire shifted interval:
\[
s_1\le T(t_1)<T(t_2)\le s_2.
\]
Indeed neither endpoint, an actual \(P\) point, lies in the open shifted interval, and the two short arcs overlap there. Compatible lifts are available since their lengths are \(<\pi\), with the overlap point fixing copies. We then have strict cross-distance straddling between \(C,F\). For the far pair, \(s_2\ge T(t_2)>T(t_1)\) and \(s_2\le s_1+a_+\le T(t_1)+a_+<t_1+2a_+<T^{-1}(t_1)+2\pi\), so distance from \(\gamma(s_2)\) to \(\gamma(t_1)\) is greater than one. For the near pair, \(s_1\le T(t_1)<T(t_2)\), while \(s_1\ge s_2-a_+\ge T(t_2)-a_+>t_2+a_- -a_+>t_2-a_-\ge T^{-1}(t_2)\), using \(a_+<2a_-\). Thus distance from \(\gamma(s_1)\) to \(\gamma(t_2)\) is strictly less than one. Both \(C,F\) are nondegenerate since their endpoint arcs have positive lengths. If they are the same component the far pair already violates diameter; otherwise Section 3 excludes straddling. This disposes of shifted interior points.

If \(t\) is an endpoint of an \(I_C\) or its singleton, then \(t\in E\). Its shift cannot be another endpoint or singleton by \(E\cap T(E)=\varnothing\). If \(T(t)\) lies strictly inside a nondegenerate \(I_F=[s_1,s_2]\), then \(t\in(T^{-1}(s_1),T^{-1}(s_2))\). This backward-shifted open arc also lies in \(W(F)\): \(s_2<T(s_1)\) implies \(T^{-1}(s_2)<s_1\), and for any \(u\) in the backward interval we have \(T^{-1}(s_1)<u<s_1\) with \(s_1<T(u)\), so distance to \(\gamma(s_1)\) is less than one; also \(u<T^{-1}(s_2)\) puts \(s_2>T(u)\), with angular difference less than \(2a_+<2\pi-a_+\), so distance to \(\gamma(s_2)\) is greater than one. Thus \(t\) would not belong to \(P\), impossible. This proves disjointness including singleton and exceptional endpoint cases.

Since \(L,T(L)\) are disjoint compact sets, choose a finite union \(J\) of pairwise disjoint closed angular arcs with \(L\subset\operatorname{int}J\) and \(T(J)\cap J=\varnothing\). For example take the closure of a sufficiently small fixed-radius angular neighborhood of \(L\); in the compact circle this has finitely many components (only finitely many complementary gaps can exceed twice the radius), and uniform continuity and the positive disjointness margin suffice. Then also \(T^{-1}(J)\cap J=\varnothing\). Every \(I_C\) lies in one arc component \(J_\nu\). For all large \(n\), all midpoint preimages of \(f_n\) lie in \(\operatorname{int}J\), since their limit points lie in \(E\subset L\). The loop can have arbitrary other angular transitions; we have not assumed finitely many of those.

## 6. A charged arc has midpoint preimages approaching actual mixed-anchor components

We use the filled projections \(G_n\) on the compact visible-domain exhaustion, and \(f_n\) the same loop maps, as in the independently passed visible excision companion. Orient each target so \(d_n>0\) and if needed pass to a fixed-orientation subsequence. Let \(m\) be the coordinate of the edge midpoint \(bc\). At angular non-midpoints write
\[
\ell_n(t)=\left\lfloor\frac{F_n(t)-m}{3}\right\rfloor .
\]
The exact forward unit-pair separation implies
\[
\ell_n(T(t))-\ell_n(t)\in\{j_n,j_n+1\}
\tag{1}
\]
whenever both points are non-midpoints, where \(j_n\ge0\) is the integer interval from the earlier lift difference. The integer-valued step count is well-defined on lifts, with shift \(+d_n\) per full period. We do not assume it has finitely many jumps; it is locally constant away from midpoint preimages and bounded on a compact angular lift interval.

If \(J_\nu=[a,b]\) is one lifted arc component of \(J\), its endpoints avoid all midpoint preimages for large \(n\), and \(\ell_n\) is constant on \(T(J_\nu)\) since that interval is disjoint from \(J\). Its **signed charge** (net midpoint crossing index summed over real levels) is
\[
q_{\nu,n}=\ell_n(b)-\ell_n(a)\in\{-1,0,1\},
\]
by comparing the two endpoints in (1) to the same constant forward value. The charges sum to \(d_n\ge3\) over the full circle since there are no midpoint preimages outside \(J\).

Define \(E_{\rm anch}\subset E\) to consist of those \(t\) for which the component of \(K\) containing \(\gamma(t)\) also meets \(A'\). This is compact: along a converging sequence of such points, pass to a convergent sequence of anchors in the compact \(A'\) and a Hausdorff limit of the connecting compact components of \(K\); its connected limit contains both points. We claim that for any fixed small \(\delta>0\), for all sufficiently large \(n\), every charged \(J_\nu\) has a midpoint preimage within angular distance \(\delta\) of \(E_{\rm anch}\cap J_\nu\). (If the latter is empty, that arc cannot be charged eventually.)

Here are the compactness and excision details. Suppose first a particular \(E_\nu=E\cap J_\nu\) has no point in an anchor component. Its compact plane image is in the compact \(K\) and its components miss the compact \(A'\). By the component/quasi-component property, each such point has a clopen neighborhood in \(K\) disjoint from \(A'\). Also no component meets both \(E_\nu\) and \(E\setminus E_\nu\), because its angular span lies in one \(J\); thus we can require the clopen neighborhood to miss the compact \(E\setminus E_\nu\) (transported to the plane). Take a finite union covering \(E_\nu\). This compact clopen block lies in \(U\), avoids other \(E\) points, and its ambient neighborhood near \(E_\nu\) may be chosen to avoid the other arc components' actual \(E\)-points with positive margin. As in visible excision choose a finite grid neighborhood \(N\) of this block contained compactly in \(U\), with \(\partial N\cap Q\) disjoint from \(K\) and disjoint from other \(E\)-points. For large \(n\), all midpoint preimages in \(J_\nu\) occur in \(N\cap\gamma\), and none from other arcs occur there, by the boundary midpoint limit property and compactness. The continuous filled extension over \(N\cap Q\) has zero total oriented midpoint index on its boundary, with its internal outline avoiding the midpoint by absence preservation. Hence the charge in \(J_\nu\) is zero.

For the general assertion, if a sequence of charged arcs (pass to a fixed \(\nu\), since finite) had all midpoint preimages at angular distance at least \(\delta\) from \(E_{\rm anch}\cap J_\nu\), their subsequential limit points would lie in the compact set
\[
E^*=\{t\in E_\nu:\operatorname{dist}(t,E_{\rm anch}\cap J_\nu)\ge\delta\}.
\]
It contains no point of an anchor component. Make the same compact clopen neighborhood covering \(E^*\), disjoint from \(A'\) and other-arc \(E\)-points. Along this sequence it contains all midpoint preimages of the charged arc for large indices, by compactness. The identical excision gives zero charge, a contradiction. This proves the claim. No regular individual crossing or sign at a chosen midpoint point is required; the exact net index is the lift endpoint difference.

By a slow diagonal choice \(\delta_n\downarrow0\), we may, for each charged arc and each sufficiently large \(n\), select one midpoint preimage \(\tau_{\nu,n}\in\operatorname{int}J_\nu\) tending in distance to \(E_{\rm anch}\cap J_\nu\). Indeed for each fixed tolerance the assertion holds for all large \(n\), and there are only finitely many arcs. Every subsequential limit of these selected points belongs to an actual anchor component. The artificial signed jump to be placed there below has the SIGN OF THE ARC'S NET CHARGE; we do not need the selected actual midpoint to be a transverse crossing of that sign.

## 7. Exact step replacement and separated charged hits

Construct a right-continuous integer step function \(\widehat\ell_n\) on the universal angular cover as follows. Outside \(J\) use the original locally constant \(\ell_n\). On each lifted arc \([a,b]=J_\nu\) with zero charge use the constant endpoint value. On each arc of nonzero charge \(q_{\nu,n}=\pm1\), use the left value \(\ell_n(a)\) until the selected midpoint parameter \(\tau_{\nu,n}\), then the right value \(\ell_n(b)\); the sole jump is \(q_{\nu,n}\). Repeat with shift \(+d_n\) per period. This is a genuine step function with finitely many jumps per period.

The exact integer window bound is preserved:
\[
j_n\le \widehat\ell_n(T(t))-\widehat\ell_n(t)\le j_n+1
\quad\text{for every }t.
\tag{2}
\]
Indeed if both \(t,T(t)\) are outside \(J\), the original bound applies. If \(t\in J_\nu\), then \(T(t)\) lies on \(T(J_\nu)\) outside \(J\), where the original count is a single constant. Both endpoint values of \(J_\nu\) obey (1) with that constant, so either choice inside the replacement does too. If instead \(T(t)\in J_\nu\), then \(t\) lies on \(T^{-1}(J_\nu)\) outside \(J\) where the original count is similarly constant; compare the two original endpoint values at those predecessor endpoints. Both-in-\(J\) is impossible. The same argument covers the jump points with the right-continuous convention, since each step value is one of the two endpoint values, which are non-midpoint values. There is no modification of the geometric loop or of its exact successor.

If \(j_n=0\), let \(M_n(t)=\sup_{s\le t}\widehat\ell_n(s)\). This is finite since \(d_n>0\), nondecreasing and right-continuous, with period increment \(d_n\). Its positive jumps have size one and occur at positive jumps of \(\widehat\ell_n\): the latter has only unit jumps, and taking the running maximum cannot produce a new change elsewhere or a larger jump. Moreover since \(T\) is an increasing bijection lift, (2) implies
\[
M_n(t)\le M_n(T(t))=\sup_{s\le t}\widehat\ell_n(T(s))\le M_n(t)+1.
\]
If two consecutive upward jump times \(t_1<t_2\) of \(M_n\) had \(t_2<T(t_1)\), take \(s<t_1\) sufficiently close to \(t_1\) so \(T(s)>t_2\) (and \(M_n(s)\) is its preceding constant value). The last inequality would fail because two jumps intervene. Hence \(t_2\ge T(t_1)\). Equality is excluded: both jump times are selected midpoint preimages of \(f_n\), and a unit pair cannot both map into this edge interior. Thus every consecutive cyclic gap is strictly beyond the forward unit successor. There are \(d_n\ge3\) upward jumps per period, each from a distinct charged arc \(J_\nu\). Any three of them are pairwise at physical distances greater than one: in both circular orders, each later chosen point is at or beyond a consecutive successor beyond the earlier one, so lies strictly between the earlier forward and backward unit thresholds. This uses the exact sign description in the near-unit-loop geometry, not angular spacings as a proxy.

If \(j_n\ge1\), (2) means every interval \((t,T(t)]\) has a positive jump of \(\widehat\ell_n\). Choose one positive jump respectively in
\[
(t,T(t)],\qquad (T^2(t),T^3(t)],\qquad
(T^4(t),T^5(t)].
\]
In their cyclic order the second is strictly after the forward successor of the first, and the third strictly after that of the second, by monotonicity of \(T\). For the wrap gap, the first plus one full period is strictly beyond \(t+2\pi>T^6(t)\), which is at least the forward successor of the third. This uses the strict six-step drift of our source-loop construction. All three pairwise distances are therefore strictly greater than one. They again come from three distinct charged arcs, since each arc has at most one jump.

In either case select the three resulting midpoint preimages for each sufficiently large \(n\). There are finitely many arcs, so pass to a subsequence on which their three distinct arc indices are fixed, and their three plane points converge on \(\gamma\). Each limit lies in \(E_{\rm anch}\) by Section 6. The pair distances have limits at least one, and cannot equal one because all limiting points belong to the actual \(bc\)-transition locus, which has no unit pair. Thus the limit pair distances remain strictly greater than one. Alternatively component diameter already forbids any common component for such pairs even before using the span separation. Their anchor components in \(K\) are distinct also because the span of any one component is contained in a single \(J_\nu\).

**Separated mixed-anchor theorem (alternative branch).** In the setting of Section 4, for each complementary pair \(b,c\), either \(K=H_b\cap H_c\cap Q\) contains a nondegenerate genuinely mixed common triple-support continuum with third hue in \(A_0\), or there are three distinct nondegenerate connected components of \(K\), each meeting an actual mixed source-support point strictly inside \(Q\), and each meeting \(\gamma\) at a \(bc\)-transition point, with the three specified boundary points pairwise at distances strictly greater than one. The latter components are pairwise metrically separated by at least one: they have a cross-distance \(>1\) from their boundary points, so Section 3's nonstraddling property implies ALL their cross-distances are at least one. In particular their three interior anchor points (arbitrary choices of a source-support point in each component) are pairwise at distances at least one. This last interior separation is stronger than separated boundary hits alone. The anchor points lie strictly within the near-unit radial disk, so their pair distances are below \(2+o(1)\), but equality at one or distances just above two have not been excluded by this argument.

## 8. What is and is not closed by the alternatives

The localized nonstraddling theorem is a new constraint on arbitrary common-pair continua, and the winding replacement upgrades the earlier nine pair-component incidences to an either/or alternative for each pair: an actual mixed common triple continuum, or three pair-components of mutual gap at least one with corresponding interior source anchors. It therefore does address the geometric separation of interior anchors in the nonstraddling branch, not just boundary sample geometry.

However pair components in the separated branch may have their three anchors in the same source hue, may have anchors exactly unit-separated, and may carry additional support hues at those anchors. We have not proved these are genuine three-edge interface stars, nor that they form forbidden same-triple noncircular continua. The mixed-continuum alternative propagates actual continua of palette \(A_0\) to mixed palettes consisting of two \(B\) hues and one \(A_0\) hue, but it does not yet force multiple source choices or the complementary palette needed for the earlier distance-two obstruction. Moreover the original existence of a noncircular actual common triple continuum remains conditional. No whole-plane six-vs-seven result is claimed.

The underlying prior regular-map transition-spread problem appears in Sokolov–Voronov, arXiv:2502.01958, Section 7 and Appendix Propositions 18–19. Here the steps rely instead on the independently passed transition-edge separation, continuous projection, compact visible-domain excision and one-sided negative-six-step-drift results. We do not assume their locally finite map hypotheses, finite angular transition count, or a ban on unit-circle boundary arcs. The finite compact-clopen and exact signed-level arguments are explicit above.
