# The two-hue frontier in profile 245691

Research note, 10 December 2026.

In any dense-open weak plane coloring with the allowed triangle list below, the closure of the genuinely open sixth phase has frontier contained in the closures of phases 3 and 4. In the common unit shadow of those two phases the sixth closure is relatively clopen, and two actual open 3/4 sites at distance \(\sqrt3\) have neither common unit center in that closure. At least one filled sixth component has a frontier meeting both phases 3 and 4, including a point common to both closures.

## Setting

A weak coloring is a measurable partition with different hues at almost every unit pose \((x,t)\). The allowed equilateral triangle palettes, up to permutation of the triangle vertices, are
\[
123,\ 124,\ 126,\ 134,\ 135,\ 145,\ 146,\ 156,\ 234,\ 235,\ 236,\ 245,\ 256,\ 345,\ 346.
\]
The triangle restriction holds at almost every equilateral pose. Write \(O_i\) for the maximal open set that is genuinely hue \(i\) almost everywhere, \(F_i=\overline{O_i}\), and \(U_i=O_i+S^1\), where \(S^1\) is the unit circle. Assume \(\bigcup_i O_i\) is topologically dense; no conullness is required. The conclusions below are conditional on this dense-open sample.

All exact edges and triangles whose vertices are in genuine pure open sets obey the weak laws, because a violation would persist on an open set of poses. Consequently \(O_i\) has no exact unit pair with \(F_i\). Indeed, approximate the closure endpoint by points of \(O_i\) and translate both endpoints by the same small vector, preserving the first endpoint's open membership.

For a hue \(g\), its rooted link \(L_g\) has edge \(ab\) when \(gab\) is an allowed triangle palette. We use the [local wide-arc veto](five-pair-242687-wide-arc-veto.md#1-wide-arc-veto): if \(L_g\setminus\{i\}\) is bipartite, a unit arc of width strictly between \(120^\circ\) and \(180^\circ\) about an \(O_g\) center cannot lie in an open set disjoint from \(O_i\).

## 1. A general closure consequence of a bipartite pruning

If \(L_g\setminus\{i\}\) is bipartite and \(C\subset F_i\) is compact and connected, then
\[
\mathcal H^1(C\cap F_g)=0.
\]
In fact, for \(y\in O_g\) the closed contact set \(\{u\in S^1:y+u\in F_i\}\) meets every angular interval of width greater than \(120^\circ\). Otherwise a compact subarc of width strictly between \(120^\circ\) and \(180^\circ\) would lie a positive distance from \(F_i\), giving the open collar prohibited by the veto. Take one contact direction \(u\) and then another contact direction \(v\) at an oriented angle between \(20^\circ\) and \(160^\circ\) from \(u\).

Now fix \(x\in C\cap F_g\). At \(y_n\in O_g\) tending to \(x\), choose these two contacts and approximate their positions by genuine \(O_i\) points \(p_n,q_n\) with error at most \(1/n\). Pass to a subsequence with limits \(p=x+u\), \(q=x+v\), where \(u,v\) are nonparallel unit vectors. For each \(n\), neither \(p_n\) nor \(q_n\) can be unit distance from any point of \(C\). Connectedness puts \(C\) on one strict side of each unit circle. On a subsequence the two signs are fixed, so in the limit \(C\) lies on a specified closed side of each limiting circle. Both circles contain \(x\). Expanding \(|x+d-p|^2\) and \(|x+d-q|^2\) shows that all limiting unit directions of \(C\) at \(x\) lie in the intersection of two signed halfplanes with nonparallel normals \(u,v\). This wedge contains no opposite pair of unit vectors.

Here are details for the length conclusion. At each \(x\in C\cap F_g\) choose two narrow opposite axial cones whose closures avoid the wedge. No sufficiently short nonzero displacement from \(x\) to \(C\) lies in either cone. Use a countable dense set of axes, rational apertures and rational length thresholds to cover \(C\cap F_g\) by the corresponding no-conflict sets, then cut each set by closed squares of diameter smaller than its threshold. These pieces are compact: the existence of a displacement to a fixed point of \(C\) satisfying the strict cone and length tests is open in \(x\). On each piece, projection perpendicular to the chosen axis is bi-Lipschitz. If a piece had positive length, its projection would have positive Lebesgue measure. Extend its graph function to a Lipschitz function on the line. At a density point of the projection where this function is differentiable, the graph has opposite limiting directions along the piece, contradicting the wedge. Countable subadditivity proves the claim.

It follows that
\[
\partial F_g\subset
\bigcup_{\substack{i\ne g\\L_g\setminus\{i\}\ \mathrm{nonbipartite}}}F_i. \tag{1}
\]
Indeed \(\partial F_g\subset\bigcup_{i\ne g}F_i\) by pure-open density on the exterior side. If a boundary point were outside the union in (1), choose a ball there missing that closed union. A thin rectangle in the ball joining interior and exterior open patches of \(F_g\) has a nondegenerate compact connected separator \(K\) in \(\partial F_g\). This is the planar rectangle crossing alternative for closed obstacles: cover the obstacle by mesh squares, take lateral crossings of the covers in the absence of an end crossing, and take a Hausdorff limit. The finitely many remaining \(F_i\) cover \(K\), so one has nonempty relative interior in \(K\). Such a patch contains a nondegenerate subcontinuum: intersect \(K\) with a sufficiently small closed ball centered in the patch, and use the component through the center. If that component missed the sphere, the compact-space component–quasicomponent theorem would give a relatively clopen neighborhood of it within the intersection that avoids the sphere. This would be clopen in \(K\), a contradiction since the ball does not contain all of \(K\). The length claim prohibits the resulting subcontinuum: its orthogonal projection along any nonzero secant contains an interval of positive length.

## 2. The frontier and common shadow for profile 245691

Here \(L_6=\{12,14,15,23,25,34\}\). Deleting 1 or 2 leaves respectively the paths \(5\!-\!2\!-\!3\!-\!4\) and \(5\!-\!1\!-\!4\!-\!3\); deleting 5 leaves the cycle \(1\!-\!2\!-\!3\!-\!4\!-\!1\). Thus
\[
\partial F_6\subset F_3\cup F_4 .
\]
Since each \(U_i\) misses \(F_i\), the set \(F_6\cap U_3\cap U_4\) is relatively open and closed in \(U_3\cap U_4\).

Let \(a\in O_3\), \(b\in O_4\) have distance \(\sqrt3\). Neither of their two common unit centers lies in \(F_6\). At either common center \(y\), the rays to \(a,b\) form a \(120^\circ\) angle. The intermediate unit point on the shorter arc is unit from all three sites \(y,a,b\). If \(y\in F_6\), translate this rigid configuration slightly so that \(y\) moves into \(O_6\) and \(a,b\) stay in \(O_3,O_4\). The equilateral tips of an open 63 base can only be hues \(2,4\); those of an open 64 base can only be hues \(1,3\). Translate once more by a sufficiently small common vector to put the shared tip in the dense pure-open union, retaining the three other open hues. The shared tip must then belong to both disjoint lists, a contradiction.

Consequently along any continuous path of pairs \((a,b)\in O_3\times O_4\) with \(0<|a-b|\le2\), either continuous branch of common unit centers stays wholly in \(F_6\) or wholly outside it. A branch in \(F_6\) cannot cross distance \(\sqrt3\). This conclusion does not supply a path crossing that distance.

## 3. A genuinely mixed filled frontier

By the [ordinary lower bound](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026) and compactness there is a finite planar unit graph that is not five-colorable. Translate it into the dense union of pure open sets using a finite intersection of open dense sets of translation vectors. In its inherited coloring, some vertex \(y\) of hue 6 sees all five other hues: otherwise recolor every hue-6 vertex to an individually missing hue, possible jointly because those vertices are independent.

Let \(C\) be the connected component of \(F_6\) containing \(y\). It has diameter at most one. Otherwise a true open6 point near one endpoint of a longer pair in \(C\) has distances both less and greater than one to \(C\), contrary to connectedness and open-to-closure noncontact. Thus \(C\) is compact. Fill its bounded complementary components to form \(C^*\subset\operatorname{conv} C\); its connected outer frontier lies in \(\partial C\subset\partial F_6\). For connectedness of that frontier, in the sphere the filled continuum and the closure of its connected exterior are closed connected sets covering the sphere; their intersection is connected by unicoherence. The inclusion \(\partial C\subset\partial F_6\) follows because any point of \(C\) interior to \(F_6\) has a connected open ball wholly in \(C\).

The unit circle about the genuine open3 neighbor of \(y\) misses \(F_3\), meets \(\operatorname{int} C^*\) at \(y\), and cannot be contained in \(C^*\) by its diameter. It meets the frontier at a point of \(F_4\setminus F_3\). The genuine open4 neighbor gives a frontier point of \(F_3\setminus F_4\). The two closed sets cover the connected frontier, so they also have a point in common on it. This forces a mixed frontier, but not a continuum in its common-support part. There is no exclusion of profile 245691 here.
